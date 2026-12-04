import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'

/* ───────────── Paper: a sheet turned by one corner ───────────── */

function tether(p, c, r) {
  const dx = p.x - c.x
  const dy = p.y - c.y
  const d = Math.hypot(dx, dy)
  return d > r ? { x: c.x + (dx / d) * r, y: c.y + (dy / d) * r } : p
}

function cut(poly, f) {
  const out = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]
    const b = poly[(i + 1) % poly.length]
    const fa = f(a)
    const fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb)
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    }
  }
  return out
}

export function fold(W, H, cy, pull) {
  const C = { x: W, y: cy }
  const M = tether(
    tether(pull, { x: 0, y: cy }, W),
    { x: 0, y: H - cy },
    Math.hypot(W, H),
  )

  const len = Math.hypot(M.x - C.x, M.y - C.y)
  const n = len < 1e-6 ? { x: -1, y: 0 } : { x: (M.x - C.x) / len, y: (M.y - C.y) / len }
  const m = { x: (M.x + C.x) / 2, y: (M.y + C.y) / 2 }
  const side = (p) => (p.x - m.x) * n.x + (p.y - m.y) * n.y

  const page = [
    { x: 0, y: 0 },
    { x: W, y: 0 },
    { x: W, y: H },
    { x: 0, y: H },
  ]

  return {
    M,
    n,
    m,
    flat: cut(page, side),
    flap: cut(page, (p) => -side(p)),
    reflect: (p) => {
      const s = 2 * side(p)
      return { x: p.x - s * n.x, y: p.y - s * n.y }
    },
    progress: Math.min(1, Math.max(0, (W - M.x) / (2 * W))),
  }
}

export const polygon = (pts) =>
  pts.length < 3
    ? 'polygon(0 0, 0 0, 0 0)'
    : `polygon(${pts.map((p) => `${p.x}px ${p.y}px`).join(', ')})`

export function ramp(g, p0, W, H, stops) {
  const angle = (Math.atan2(g.x, -g.y) * 180) / Math.PI
  const length = Math.abs(W * g.x) + Math.abs(H * g.y)
  const t0 = (p0.x - W / 2) * g.x + (p0.y - H / 2) * g.y + length / 2
  return `linear-gradient(${angle}deg, ${stops
    .map(([c, s]) => `${c} ${t0 + s}px`)
    .join(', ')})`
}

/* ───────────── Book: covers on a hinge, leaves that fold ───────────── */

const GAP = 72
const WIDE = '(min-width: 768px)'

const LEAF_K = 170
const GRAVITY = (3 * 9.81) / (2 * 0.15)
const HINGE_FRICTION = 1.5
const RESTITUTION = 0.2
const HAND_K = 190
const SHIFT_K = 60
const damp = (k) => 2 * Math.sqrt(k)
const EYE = 3600
const THICKNESS = 8

const spineLight = (dir, cloth) =>
  `linear-gradient(${dir}, rgb(0 0 0/.35), rgb(255 255 255/.1) 3%, rgb(0 0 0/0) 7%), ${cloth}`

const BLANK = -3

const subscribe = (onChange) => {
  const query = matchMedia(WIDE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function Frame({ side, head, folio, contentRef, children }) {
  return (
    <div
      className={`solutions-book__paper ${
        side === 'left'
          ? 'solutions-book__paper--left'
          : 'solutions-book__paper--right'
      }`}
    >
      <p
        className={`solutions-book__running-head ${
          side === 'left' ? 'is-left' : 'is-right'
        }`}
      >
        {head}
      </p>
      <div ref={contentRef} className="solutions-book__page-body">
        {children}
      </div>
      <p className="solutions-book__folio">{folio}</p>
    </div>
  )
}

export function Book({
  cloth,
  foil,
  title,
  author,
  series,
  blurb,
  runningHead,
  front,
  back,
  onClose,
  children,
}) {
  const wide = useSyncExternalStore(
    subscribe,
    () => matchMedia(WIDE).matches,
    () => true,
  )
  const measure = useRef(null)
  const boardEl = useRef(null)
  const leftHalf = useRef(null)
  const rightHalf = useRef(null)
  const rightPage = useRef(null)
  const [box, setBox] = useState({ width: 0, pages: 1 })
  const [at, setAt] = useState(0)
  const [turn, setTurn] = useState(null)
  const [open, setOpen] = useState(false)

  const frontBoard = useRef(null)
  const frontOuterShade = useRef(null)
  const frontInnerShade = useRef(null)
  const frontEdgeShade = useRef(null)
  const frontCast = useRef(null)
  const backBoard = useRef(null)
  const backOuterShade = useRef(null)
  const backInnerShade = useRef(null)
  const backEdgeShade = useRef(null)
  const backCast = useRef(null)

  const frontEl = useRef(null)
  const frontShade = useRef(null)
  const castEl = useRef(null)
  const backEl = useRef(null)
  const backShade = useRef(null)

  const leaf = useRef({ M: { x: 0, y: 0 }, v: { x: 0, y: 0 } })
  const boards = useRef({ front: { θ: 0, ω: 0 }, back: { θ: 0, ω: 0 } })
  const desk = useRef({ shift: -25, v: 0 })
  const leafFrame = useRef(0)
  const boardFrame = useRef(0)
  const moveFrame = useRef(0)
  const pending = useRef(null)
  const afterLayout = useRef(null)
  const grab = useRef(null)
  const afterRest = useRef(null)
  const cursor = useRef('')

  useEffect(() => {
    const el = measure.current
    if (!el) return
    const observer = new ResizeObserver(() => {
      const flow = el.firstElementChild
      if (!flow) return
      const width = el.clientWidth
      const pages = Math.max(1, Math.round((flow.scrollWidth + GAP) / (width + GAP)))
      setBox((b) => (b.width === width && b.pages === pages ? b : { width, pages }))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const endpaper = `linear-gradient(rgb(243 236 221/.84), rgb(243 236 221/.84)), ${cloth}`

  const total = box.pages + 2
  const last = wide ? Math.floor(total / 2) : total - 1
  const pos = Math.min(at, last)
  const leftOf = (s) => (s === 0 ? -1 : 2 * s - 1)
  const rightOf = (s) => 2 * s

  const shown = useRef({ front: '', back: '', left: '', right: '' })
  const setOnce = (key, el, prop, v) => {
    if (!el || shown.current[key] === v) return
    shown.current[key] = v
    el.style[prop] = v
  }

  const deskTarget = () => {
    const { front, back } = boards.current
    if (!wide) return 0
    return front.θ < Math.PI / 2 ? -25 : back.θ > Math.PI / 2 ? 25 : 0
  }

  const paintBoards = () => {
    const board = boardEl.current
    if (!board) return
    const { front, back } = boards.current
    board.style.translate = `${wide ? desk.current.shift : 0}% 0`

    const fc = Math.cos(front.θ)
    frontBoard.current.style.transform = `rotateY(${-front.θ}rad)`
    frontOuterShade.current.style.opacity = `${0.32 * (1 - Math.max(0, fc))}`
    frontInnerShade.current.style.opacity = `${0.32 * (1 - Math.max(0, -fc))}`
    frontEdgeShade.current.style.opacity = `${0.45 * (1 - Math.sin(front.θ))}`
    frontCast.current.style.opacity = `${Math.max(0, fc)}`
    frontCast.current.style.width = `${Math.max(0, fc) * 100}%`

    if (backBoard.current) {
      const bc = Math.cos(back.θ)
      backBoard.current.style.transform = `rotateY(${-back.θ}rad)`
      backInnerShade.current.style.opacity = `${0.32 * (1 - Math.max(0, bc))}`
      backOuterShade.current.style.opacity = `${0.32 * (1 - Math.max(0, -bc))}`
      backEdgeShade.current.style.opacity = `${0.45 * (1 - Math.sin(back.θ))}`
      backCast.current.style.opacity = `${Math.max(0, -bc)}`
      backCast.current.style.width = `${Math.max(0, -bc) * 100}%`
    }

    const frontFlat = front.θ > Math.PI - 1e-3
    const backFlat = back.θ < 1e-3
    setOnce('front', frontBoard.current, 'opacity', frontFlat ? '0' : '1')
    setOnce('left', leftHalf.current, 'visibility', frontFlat ? 'visible' : 'hidden')
    setOnce('back', backBoard.current, 'opacity', backFlat ? '0' : '1')
    setOnce('right', rightHalf.current, 'visibility', backFlat ? 'visible' : 'hidden')
  }

  const swing = (which, hand) => {
    cancelAnimationFrame(boardFrame.current)
    const b0 = boards.current[which]
    const lift = hand === 'over' ? Math.PI / 2 + 0.4 : Math.PI / 2 - 0.4
    let holding =
      hand === 'over'
        ? b0.θ < Math.PI / 2
        : hand === 'home'
        ? b0.θ > Math.PI / 2
        : false
    if (!holding && Math.abs(b0.ω) < 0.05 && Math.abs(b0.θ - Math.PI / 2) < 0.02) {
      b0.ω = b0.θ >= Math.PI / 2 ? 0.1 : -0.1
    }
    let prev = performance.now()
    const step = (now) => {
      if (!boardEl.current) return
      const dt = Math.min(0.032, (now - prev) / 1000)
      prev = now
      const b = boards.current[which]
      const h = dt / 8
      for (let i = 0; i < 8; i++) {
        let alpha = -GRAVITY * Math.cos(b.θ) - HINGE_FRICTION * b.ω
        if (holding) {
          alpha += HAND_K * (lift - b.θ) - damp(HAND_K) * b.ω
          if (hand === 'over' ? b.θ >= Math.PI / 2 : b.θ <= Math.PI / 2) holding = false
        }
        b.ω += alpha * h
        b.θ += b.ω * h
        if (b.θ >= Math.PI) {
          b.θ = Math.PI
          b.ω = Math.abs(b.ω) * RESTITUTION < 0.4 ? 0 : -Math.abs(b.ω) * RESTITUTION
        } else if (b.θ <= 0) {
          b.θ = 0
          b.ω = Math.abs(b.ω) * RESTITUTION < 0.4 ? 0 : Math.abs(b.ω) * RESTITUTION
        }
      }
      const d = desk.current
      const target = deskTarget()
      d.v += (-SHIFT_K * (d.shift - target) - damp(SHIFT_K) * d.v) * dt
      d.shift += d.v * dt
      const down = b.ω === 0 && (b.θ === 0 || b.θ === Math.PI)
      const resting = down && Math.abs(d.shift - target) < 0.05
      if (resting) Object.assign(d, { shift: target, v: 0 })
      paintBoards()
      if (down) {
        const then = afterRest.current
        afterRest.current = null
        then?.()
      }
      if (resting) {
        const { front, back } = boards.current
        setOpen(front.θ === Math.PI && back.θ === 0)
      } else {
        boardFrame.current = requestAnimationFrame(step)
      }
    }
    boardFrame.current = requestAnimationFrame(step)
  }

  useLayoutEffect(() => {
    paintBoards()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wide])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      boards.current.front.θ = Math.PI
      desk.current.shift = 0
      paintBoards()
      setOpen(true)
      return
    }
    const id = setTimeout(() => swing('front', 'over'), 320)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(
    () => () => {
      cancelAnimationFrame(boardFrame.current)
      cancelAnimationFrame(leafFrame.current)
      cancelAnimationFrame(moveFrame.current)
    },
    [],
  )

  const plan = (dir, cy) => {
    const to = pos + (dir === 'next' ? 1 : -1)
    const rect = rightPage.current?.getBoundingClientRect()
    if (to < 0 || to > last || !rect) return null
    const base = {
      to,
      cy: cy * rect.height,
      W: rect.width,
      H: rect.height,
      reverse: false,
    }
    if (wide) {
      return dir === 'next'
        ? {
            ...base,
            geo: 'right',
            front: rightOf(pos),
            back: leftOf(to),
            under: [leftOf(pos), rightOf(to)],
          }
        : {
            ...base,
            geo: 'left',
            front: leftOf(pos),
            back: rightOf(to),
            under: [leftOf(to), rightOf(pos)],
          }
    }
    return dir === 'next'
      ? { ...base, geo: 'right', front: pos, back: BLANK, under: [-2, to] }
      : {
          ...base,
          geo: 'right',
          front: to,
          back: BLANK,
          under: [-2, pos],
          reverse: true,
        }
  }

  const draw = (t, pull) => {
    if (!frontEl.current || !backEl.current) return pull
    const { W, H } = t
    const f = fold(W, H, t.cy, pull)
    const mirror = t.geo === 'left'
    const frontLocal = (p) => (mirror ? { x: W - p.x, y: p.y } : p)
    const frontVec = (p) => (mirror ? { x: -p.x, y: p.y } : p)
    const backLocal = (p) => (mirror ? p : { x: W - p.x, y: p.y })
    const backVec = (p) => (mirror ? p : { x: -p.x, y: p.y })
    const world = (p) => (mirror ? { x: -p.x, y: p.y } : p)

    const image = (u, v) => world(f.reflect(backLocal({ x: u, y: v })))
    const o = image(0, 0)
    const ex = image(1, 0)
    const ey = image(0, 1)

    const lift = Math.sin(Math.PI * f.progress)
    const away = { x: -f.n.x, y: -f.n.y }

    frontEl.current.style.clipPath = polygon(f.flat.map(frontLocal))
    frontShade.current.style.background = ramp(frontVec(f.n), frontLocal(f.m), W, H, [
      [`rgb(0 0 0/${0.16 * lift})`, 0],
      ['rgb(0 0 0/0)', 36],
    ])
    castEl.current.style.clipPath = polygon(f.flap.map(frontLocal))
    castEl.current.style.background = ramp(frontVec(away), frontLocal(f.m), W, H, [
      [`rgb(0 0 0/${0.1 + 0.3 * lift})`, 0],
      ['rgb(0 0 0/0)', 24 + 90 * lift],
    ])
    backEl.current.style.transform = `matrix(${ex.x - o.x}, ${ex.y - o.y}, ${ey.x - o.x}, ${ey.y - o.y}, ${o.x}, ${o.y})`
    backEl.current.style.clipPath = polygon(f.flap.map(backLocal))
    backShade.current.style.background = ramp(backVec(away), backLocal(f.m), W, H, [
      [`rgb(0 0 0/${0.22 * lift})`, 0],
      [`rgb(255 255 255/${0.28 * lift})`, 10 + 10 * lift],
      ['rgb(255 255 255/0)', 30 + 40 * lift],
    ])
    return f.M
  }

  const release = (t, target, turned) => {
    cancelAnimationFrame(leafFrame.current)
    let prev = performance.now()
    const step = (now) => {
      if (!backEl.current) return
      const dt = Math.min(0.032, (now - prev) / 1000)
      prev = now
      const { M, v } = leaf.current
      v.x += (-LEAF_K * (M.x - target.x) - damp(LEAF_K) * v.x) * dt
      v.y += (-LEAF_K * (M.y - target.y) - damp(LEAF_K) * v.y) * dt
      leaf.current.M = draw(t, { x: M.x + v.x * dt, y: M.y + v.y * dt })
      if (Math.hypot(M.x - target.x, M.y - target.y) < 0.75 && Math.hypot(v.x, v.y) < 20) {
        if (turned) setAt(t.to)
        setTurn(null)
        return
      }
      leafFrame.current = requestAnimationFrame(step)
    }
    leafFrame.current = requestAnimationFrame(step)
  }

  const start = (t, then) => {
    afterLayout.current = then
    setTurn(t)
  }

  useLayoutEffect(() => {
    if (!turn) return
    leaf.current.M = draw(turn, leaf.current.M)
    afterLayout.current?.()
    afterLayout.current = null
  }, [turn])

  const putAway = () => {
    const backUp = boards.current.back.θ > Math.PI / 2
    const half = (backUp ? leftHalf.current : rightHalf.current) ?? boardEl.current
    if (half) onClose?.(half.getBoundingClientRect(), backUp)
  }

  const flip = (dir) => {
    if (turn || grab.current) return
    const { front, back } = boards.current
    if (dir === 'shelve') {
      const shut = (front.θ === 0 && front.ω === 0) || (back.θ === Math.PI && back.ω === 0)
      if (shut) return putAway()
      if (!open) return
      afterRest.current = putAway
      return flip('close')
    }
    if (front.θ < Math.PI / 2) return dir === 'next' && swing('front', 'over')
    if (back.θ > Math.PI / 2) return dir === 'prev' && swing('back', 'home')
    if (!open) return
    const backShut = wide && pos === last && (dir === 'close' || dir === 'next')
    if (backShut || dir === 'close' || (dir === 'prev' && pos === 0)) {
      setOpen(false)
      return swing(backShut ? 'back' : 'front', backShut ? 'over' : 'home')
    }
    const t = plan(dir, 1)
    if (!t) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setAt(t.to)
    const home = { x: t.W, y: t.cy }
    const away = { x: -t.W, y: t.cy }
    const from = t.reverse ? away : home
    const to = t.reverse ? home : away
    leaf.current = { M: from, v: { x: (to.x - from.x) * 2.4, y: -t.H * 0.35 } }
    start(t, () => release(t, to, true))
  }

  const spineAt = () => {
    const half = rightHalf.current.getBoundingClientRect()
    const spine = wide ? half.left : half.left + 10
    return { half, spine, W: half.right - spine }
  }

  const overBook = (clientX) => {
    const { spine, W } = spineAt()
    const x = clientX - spine
    const reach = W + 12
    if (!wide) return x >= -12 && x <= reach
    const { front, back } = boards.current
    if (front.θ < Math.PI / 2) return x >= 0 && x <= reach
    if (back.θ > Math.PI / 2) return x <= 0 && x >= -reach
    return x >= -reach && x <= reach
  }

  const flipRef = useRef(flip)
  const overBookRef = useRef(overBook)
  useEffect(() => {
    flipRef.current = flip
    overBookRef.current = overBook
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof Element && e.target.closest('input, textarea')) return
      if (e.key === 'ArrowRight') flipRef.current('next')
      if (e.key === 'ArrowLeft') flipRef.current('prev')
      if (e.key === 'Escape') flipRef.current('shelve')
    }
    const onDown = (e) => {
      if (!(e.target instanceof Element)) return
      if (boardEl.current?.contains(e.target) && overBookRef.current(e.clientX)) return
      if (e.target.closest('a, button, input, textarea, nav')) return
      flipRef.current('shelve')
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [])

  const hit = (clientX) => {
    if (!overBook(clientX)) return null
    const { spine, W } = spineAt()
    const x = clientX - spine
    const { front, back } = boards.current
    if (front.θ !== Math.PI) return { board: 'front' }
    if (back.θ !== 0) return { board: 'back' }
    if (pos === 0 && (wide ? x < -W / 2 : x < W * 0.3)) return { board: 'front' }
    if (pos > 0 && wide && x < -(W - 24)) return { board: 'front' }
    if (wide && pos === last && x > W / 2) return { board: 'back' }
    if (!open) return null
    if (x >= 0) {
      if (x > W / 2) return pos < last ? { dir: 'next' } : null
      return !wide && pos > 0 ? { dir: 'prev' } : null
    }
    return wide && -x > W / 2 && pos > 0 ? { dir: 'prev' } : null
  }

  const setCursor = (c) => {
    if (cursor.current === c || !boardEl.current) return
    cursor.current = c
    boardEl.current.style.cursor = c
  }

  const onPointerDown = (e) => {
    if (
      turn ||
      e.button !== 0 ||
      e.target.closest('a, button, input, label, form')
    )
      return
    const h = hit(e.clientX)
    if (!h) return
    afterRest.current = null
    setCursor('grabbing')
    const { half, spine } = spineAt()

    if ('board' in h) {
      cancelAnimationFrame(boardFrame.current)
      const θ = boards.current[h.board].θ
      const reach = Math.max(
        40,
        Math.abs(e.clientX - spine) / Math.max(0.25, Math.abs(Math.cos(θ))),
      )
      grab.current = {
        kind: 'cover',
        board: h.board,
        spine,
        reach,
        x: e.clientX,
        t: performance.now(),
        moved: false,
      }
      setOpen(false)
    } else {
      const top = half.top + 10
      grab.current = {
        kind: 'page',
        x: e.clientX,
        y: e.clientY,
        t: performance.now(),
        dir: h.dir,
        cy: e.clientY - top < (half.height - 20) / 2 ? 0 : 1,
        dragging: false,
      }
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const g = grab.current
    if (!g) {
      const onControl = e.target.closest('a, button, input, label, form')
      return setCursor(!turn && !onControl && hit(e.clientX) ? 'grab' : '')
    }
    pending.current = { x: e.clientX, y: e.clientY }
    if (moveFrame.current) return
    moveFrame.current = requestAnimationFrame(() => {
      moveFrame.current = 0
      if (!boardEl.current) return
      const p = pending.current
      const now = performance.now()

      if (g.kind === 'cover') {
        if (!g.moved && Math.abs(p.x - g.x) < 5) return
        g.moved = true
        const b = boards.current[g.board]
        const θ = Math.acos(Math.min(1, Math.max(-1, (p.x - g.spine) / g.reach)))
        const dt = Math.max(0.001, (now - g.t) / 1000)
        b.ω = 0.7 * ((θ - b.θ) / dt) + 0.3 * b.ω
        b.θ = θ
        g.t = now
        paintBoards()
        return
      }

      if (!g.dragging) {
        if (Math.hypot(p.x - g.x, p.y - g.y) < 6 || (!wide && g.dir === 'prev')) return
        const t = plan(g.dir, g.cy)
        if (!t) return
        g.dragging = true
        g.t = now
        leaf.current = { M: { x: t.W, y: t.cy }, v: { x: 0, y: 0 } }
        start(t, () => {})
        return
      }
      if (!turn) return
      const sign = turn.geo === 'left' ? -1 : 1
      const pull = { x: turn.W + sign * (p.x - g.x), y: turn.cy + (p.y - g.y) }
      const prevM = leaf.current.M
      const M = draw(turn, pull)
      const dt = Math.max(0.001, (now - g.t) / 1000)
      leaf.current = {
        M,
        v: {
          x: 0.7 * ((M.x - prevM.x) / dt) + 0.3 * leaf.current.v.x,
          y: 0.7 * ((M.y - prevM.y) / dt) + 0.3 * leaf.current.v.y,
        },
      }
      g.t = now
    })
  }

  const onPointerUp = () => {
    const g = grab.current
    grab.current = null
    setCursor('')
    cancelAnimationFrame(moveFrame.current)
    moveFrame.current = 0
    if (!g) return

    if (g.kind === 'cover') {
      if (g.moved) return swing(g.board, null)
      return swing(g.board, boards.current[g.board].θ < Math.PI / 2 ? 'over' : 'home')
    }
    if (!g.dragging) return flip(g.dir)
    if (!turn) return
    const { M, v } = leaf.current
    const over = turn.reverse ? M.x < 0 : M.x < 0 || v.x < -900
    release(turn, { x: over ? -turn.W : turn.W, y: turn.cy }, over)
  }

  const page = (i, side) => {
    if (i === BLANK) return <Frame side={side} />
    if (i < 0 || i >= total) {
      return (
        <div
          className={`solutions-book__endpaper ${
            side === 'left' ? 'is-left' : 'is-right'
          }`}
          style={{ background: endpaper }}
        />
      )
    }
    if (i === 0) return <Frame side={side}>{front}</Frame>
    if (i === total - 1) {
      return (
        <Frame side={side} folio={i + 1}>
          {back}
        </Frame>
      )
    }
    return (
      <Frame side={side} folio={i + 1} head={side === 'left' ? series : runningHead}>
        <div
          className="solutions-book__flow"
          style={{ columnGap: GAP, translate: `${-(i - 1) * (box.width + GAP)}px 0` }}
        >
          {children}
        </div>
      </Frame>
    )
  }

  const under = turn?.under ?? (wide ? [leftOf(pos), rightOf(pos)] : [-2, pos])

  return (
    <div className="solutions-book__stage">
      <div className="solutions-book__controls">
        <button
          type="button"
          className="solutions-book__control-btn"
          onClick={() => flip('prev')}
          disabled={!open && pos === 0}
        >
          ← Prev Page
        </button>
        <span className="solutions-book__hint">
          {wide
            ? 'Drag page corners, click dog-ears, or use ← / →'
            : 'Tap corners to turn pages'}
        </span>
        <div className="solutions-book__controls-right">
          <button
            type="button"
            className="solutions-book__control-btn"
            onClick={() => flip('next')}
          >
            Next Page →
          </button>
          <button
            type="button"
            className="solutions-book__close-btn"
            onClick={() => flip('shelve')}
          >
            Return to Shelf
          </button>
        </div>
      </div>

      <div
        ref={boardEl}
        style={{ perspective: EYE }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="solutions-book bookshelf-rise"
      >
        {wide && (
          <div
            ref={leftHalf}
            className="solutions-book__half solutions-book__half--left"
            style={{ background: cloth }}
          >
            <div className="solutions-book__half-inner">
              {page(under[0], 'left')}
              <span
                ref={backCast}
                aria-hidden="true"
                className="solutions-book__cast solutions-book__cast--back"
              />
            </div>
          </div>
        )}
        <div
          ref={rightHalf}
          className={`solutions-book__half ${
            wide ? 'solutions-book__half--right' : 'solutions-book__half--single'
          }`}
          style={{ background: cloth }}
        >
          <div ref={rightPage} className="solutions-book__half-inner">
            {page(under[1], 'right')}
            <span
              ref={frontCast}
              aria-hidden="true"
              className="solutions-book__cast solutions-book__cast--front"
            />
          </div>
        </div>

        {/* Hidden copy to measure page count */}
        <div
          aria-hidden="true"
          className={`solutions-book__measure ${wide ? 'is-wide' : 'is-narrow'}`}
        >
          <Frame side="right" contentRef={measure}>
            <div className="solutions-book__flow" style={{ columnGap: GAP }}>
              {children}
            </div>
          </Frame>
        </div>

        {/* Turning leaf */}
        {turn && (
          <div
            aria-hidden="true"
            className="solutions-book__turn-anchor"
            style={{ left: wide ? '50%' : 10 }}
          >
            <div
              ref={frontEl}
              className="solutions-book__leaf-front"
              style={{ left: turn.geo === 'left' ? -turn.W : 0, width: turn.W, height: turn.H }}
            >
              {page(turn.front, turn.geo)}
              <span ref={frontShade} className="solutions-book__leaf-shade" />
            </div>
            <span
              ref={castEl}
              className="solutions-book__leaf-cast"
              style={{ left: turn.geo === 'left' ? -turn.W : 0, width: turn.W, height: turn.H }}
            />
            <div
              ref={backEl}
              className="solutions-book__leaf-back"
              style={{ width: turn.W, height: turn.H }}
            >
              {page(turn.back, turn.geo === 'left' ? 'right' : 'left')}
              <span ref={backShade} className="solutions-book__leaf-shade" />
            </div>
          </div>
        )}

        {/* Dog-eared outer corners */}
        {open && pos < last && (
          <button
            type="button"
            aria-label="Next page"
            onClick={() => flip('next')}
            className="solutions-book__ear solutions-book__ear--right"
          >
            <span className="solutions-book__ear-fold solutions-book__ear-fold--right" />
          </button>
        )}
        {open && pos > 0 && (
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => flip('prev')}
            className="solutions-book__ear solutions-book__ear--left"
          >
            <span className="solutions-book__ear-fold solutions-book__ear-fold--left" />
          </button>
        )}

        {/* Back cover (wide only) */}
        {wide && (
          <div
            ref={backBoard}
            aria-hidden="true"
            className="solutions-book__board solutions-book__board--back"
          >
            <div className="solutions-book__board-face">
              <div
                className="solutions-book__board-pad solutions-book__board-pad--right"
                style={{ background: cloth }}
              >
                {page(rightOf(pos), 'right')}
              </div>
              <span ref={backInnerShade} className="solutions-book__board-shade is-right" />
            </div>
            <div
              className="solutions-book__board-face solutions-book__board-outside solutions-book__board-outside--back"
              style={{
                background: spineLight('270deg', cloth),
                color: foil,
                transform: `rotateY(180deg) translateZ(${THICKNESS}px)`,
              }}
            >
              <p className="solutions-book__cover-blurb">{blurb}</p>
              <span className="solutions-book__cover-rule" />
              <p className="solutions-book__cover-meta">{series}</p>
              <span ref={backOuterShade} className="solutions-book__board-shade is-left" />
            </div>
            <div
              className="solutions-book__board-edge"
              style={{
                width: THICKNESS,
                transform: 'rotateY(90deg)',
                background: `linear-gradient(90deg, rgb(0 0 0/.3), rgb(0 0 0/.12)), ${cloth}`,
              }}
            >
              <span ref={backEdgeShade} className="solutions-book__board-shade" />
            </div>
          </div>
        )}

        {/* Front cover */}
        <div
          ref={frontBoard}
          aria-hidden="true"
          className="solutions-book__board solutions-book__board--front"
        >
          <div
            className="solutions-book__board-face solutions-book__board-outside solutions-book__board-outside--front"
            style={{
              background: spineLight('90deg', cloth),
              color: foil,
              transform: `translateZ(${THICKNESS}px)`,
            }}
          >
            <span className="solutions-book__cover-rule is-wide" />
            <p className="solutions-book__cover-title">{title}</p>
            <span className="solutions-book__cover-rule is-wide" />
            <p className="solutions-book__cover-meta">{author}</p>
            <span ref={frontOuterShade} className="solutions-book__board-shade is-right" />
          </div>
          <div
            className="solutions-book__board-face"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div
              className="solutions-book__board-pad solutions-book__board-pad--left"
              style={{ background: cloth }}
            >
              {page(wide ? leftOf(pos) : -1, 'left')}
            </div>
            <span ref={frontInnerShade} className="solutions-book__board-shade is-left" />
          </div>
          <div
            className="solutions-book__board-edge"
            style={{
              width: THICKNESS,
              transform: 'rotateY(-90deg)',
              background: `linear-gradient(90deg, rgb(0 0 0/.3), rgb(0 0 0/.12)), ${cloth}`,
            }}
          >
            <span ref={frontEdgeShade} className="solutions-book__board-shade" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Shelf: spines in a row, pull one out to read it ───────────── */

const spineShade =
  'linear-gradient(90deg, rgb(0 0 0/.38), rgb(255 255 255/.14) 14%, rgb(255 255 255/0) 34%, rgb(0 0 0/0) 70%, rgb(0 0 0/.32))'
const SPINE_W = 54
const SPINE_H = 320
const foreEdge =
  'linear-gradient(90deg, rgb(0 0 0/.24), rgb(0 0 0/0) 45%, rgb(0 0 0/.14)), repeating-linear-gradient(90deg, #e3d9c2 0 1px, #f3ecdd 1px 3px)'

function fit(book, from) {
  const shrink = (book.height ?? SPINE_H) / from.height
  return { shrink, depth: (book.width ?? SPINE_W) / shrink }
}

function Bands() {
  return (
    <span className="solutions-shelf__bands">
      <span className="solutions-shelf__band" />
      <span className="solutions-shelf__band" />
    </span>
  )
}

const FLIGHT = 480

export function homeward(from, to, lift) {
  const apex = Math.min(from.y, to.y) - lift
  return `path("M ${from.x} ${from.y} C ${from.x} ${apex}, ${to.x} ${apex}, ${to.x} ${to.y}")`
}

export function Bookshelf({
  books,
  series = 'Verixa Solutions',
  externalBookId = null,
  onClearExternalBook,
}) {
  const [picked, setPicked] = useState(null)
  const [reading, setReading] = useState(null)
  const [flying, setFlying] = useState(null)
  const [shelved, setShelved] = useState(null)
  const slot = useRef(null)
  const flier = useRef(null)
  const solid = useRef(null)
  const dimFront = useRef(null)
  const dimBack = useRef(null)
  const dimSpine = useRef(null)

  useEffect(() => {
    if (!externalBookId) return
    const target = books.find((b) => b.id === externalBookId)
    if (target) {
      setShelved(null)
      setFlying(null)
      setReading(target)
      onClearExternalBook?.()
    }
  }, [externalBookId, books, onClearExternalBook])

  useLayoutEffect(() => {
    if (!flying) return
    const { from } = flying
    const { shrink } = fit(flying.book, from)
    if (!slot.current || !flier.current || !solid.current) return
    const to = slot.current.getBoundingClientRect()
    const centre = (r) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 })
    const climb = 'cubic-bezier(0.15, 0.45, 0.45, 0.8)'
    const fall = 'cubic-bezier(0.4, 0.15, 0.7, 0.85)'
    const timing = { duration: FLIGHT, fill: 'forwards' }
    const high = shrink + (1 - shrink) * 0.26
    const spin = flying.backUp ? 180 : 0
    const land = 90
    const mid = spin + (land - spin) * 0.38
    const rad = (deg) => (deg * Math.PI) / 180
    const shade = (deg, facing) =>
      `${0.5 * (1 - Math.max(0, facing * Math.cos(rad(deg))))}`
    const spineShade_ = (deg) => `${0.5 * (1 - Math.max(0, Math.sin(rad(deg))))}`

    flier.current.style.offsetPath = homeward(
      centre(from),
      centre(to),
      Math.max(210, Math.abs(to.x - from.x) * 0.5),
    )
    flier.current.animate(
      [
        { offsetDistance: '0%', easing: climb },
        { offsetDistance: '52%', easing: fall },
        { offsetDistance: '100%' },
      ],
      timing,
    )
    const run = solid.current.animate(
      [
        { transform: `scale(1) rotateY(${spin}deg)`, easing: climb },
        { transform: `scale(${high}) rotateY(${mid}deg)`, easing: fall },
        { transform: `scale(${shrink}) rotateY(${land}deg)` },
      ],
      timing,
    )
    for (const [el, lit] of [
      [dimFront.current, (deg) => shade(deg, 1)],
      [dimBack.current, (deg) => shade(deg, -1)],
      [dimSpine.current, spineShade_],
    ]) {
      el?.animate(
        [
          { opacity: lit(spin), easing: climb },
          { opacity: lit(mid), easing: fall },
          { opacity: lit(land) },
        ],
        timing,
      )
    }
    run.onfinish = () => {
      setShelved(flying.book.id)
      setFlying(null)
    }
    return () => run.cancel()
  }, [flying])

  if (reading) {
    return (
      <div className="solutions-book__desk">
        <Book
          key={reading.id}
          cloth={reading.cloth}
          foil={reading.foil}
          title={reading.title}
          author={reading.author}
          series={series}
          blurb={reading.blurb}
          runningHead={reading.title}
          onClose={(from, backUp) => {
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
              setShelved(reading.id)
            } else {
              setFlying({ book: reading, from, backUp })
            }
            setReading(null)
          }}
          front={
            <div className="solutions-book__title-page">
              <p className="solutions-book__caption">{series}</p>
              <p className="solutions-book__title-num">{reading.num}</p>
              <p className="solutions-book__title-name">{reading.title}</p>
              <span className="solutions-book__title-rule" />
              <p className="solutions-book__title-sub">{reading.author}</p>
            </div>
          }
          back={
            <div className="solutions-book__title-page">
              <p className="solutions-book__end-word">End of brief.</p>
              <p className="solutions-book__caption">
                Esc, click outside, or Return to Shelf
              </p>
              <button
                type="button"
                className="solutions-book__enquire-btn"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent('verixa-open-enquiry', {
                      detail: { requirements: `Enquiring about ${reading.title}` },
                    }),
                  )
                }
              >
                Enquire About {reading.title}
              </button>
            </div>
          }
        >
          {reading.content}
        </Book>
      </div>
    )
  }

  const depth = flying ? fit(flying.book, flying.from).depth : 0

  return (
    <div className="solutions-shelf" onPointerLeave={() => setPicked(null)}>
      <div className="solutions-shelf__row">
        {books.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-label={`Open ${b.num} ${b.title}`}
            onPointerEnter={() => setPicked(b.id)}
            onFocus={() => setPicked(b.id)}
            onBlur={() => setPicked(null)}
            onClick={() => {
              setShelved(null)
              setReading(b)
            }}
            ref={flying?.book.id === b.id ? slot : undefined}
            style={{
              width: b.width ?? SPINE_W,
              height: b.height ?? SPINE_H,
              color: b.foil,
              background: `${spineShade}, ${b.cloth}`,
              visibility: flying?.book.id === b.id ? 'hidden' : undefined,
            }}
            className={`solutions-shelf__spine ${
              b.id === picked ? 'is-picked' : ''
            } ${b.id === shelved ? 'bookshelf-settle' : ''}`}
          >
            <Bands />
            <span className="solutions-shelf__spine-title">
              {b.num} · {b.title}
            </span>
            <span className="solutions-shelf__spine-foot">
              {b.label && (
                <span className="solutions-shelf__spine-label">{b.label}</span>
              )}
              <Bands />
            </span>
          </button>
        ))}
      </div>
      <div className="solutions-shelf__plank-top" />
      <div className="solutions-shelf__plank-lip" />
      <p className="solutions-shelf__caption">
        Select any volume on the shelf to open and turn through its verification workflow
      </p>

      {flying && (
        <div
          ref={flier}
          aria-hidden="true"
          className="solutions-book__flier"
          style={{
            width: flying.from.width,
            height: flying.from.height,
            perspective: EYE / 2,
            offsetRotate: '0deg',
          }}
        >
          <div ref={solid} className="solutions-book__flier-solid">
            <div
              className="solutions-book__board-face solutions-book__board-outside solutions-book__board-outside--back"
              style={{
                transform: `translateZ(${-depth / 2}px) rotateY(180deg)`,
                background: spineLight('270deg', flying.book.cloth),
                color: flying.book.foil,
              }}
            >
              <p className="solutions-book__cover-blurb">{flying.book.blurb}</p>
              <span className="solutions-book__cover-rule" />
              <p className="solutions-book__cover-meta">{series}</p>
              <span ref={dimBack} className="solutions-book__board-shade is-left" />
            </div>
            <div
              className="solutions-book__flier-fore"
              style={{
                width: depth,
                transform: `translateZ(${-depth / 2}px) rotateY(-90deg)`,
                background: foreEdge,
              }}
            />
            <div
              className="solutions-book__flier-spine"
              style={{
                width: depth,
                transform: `translateZ(${-depth / 2}px) rotateY(-90deg)`,
                background: `${spineShade}, ${flying.book.cloth}`,
                color: flying.book.foil,
              }}
            >
              <Bands />
              <Bands />
              <span ref={dimSpine} className="solutions-book__board-shade" />
            </div>
            <div
              className="solutions-book__board-face solutions-book__board-outside solutions-book__board-outside--front solutions-book__flier-front"
              style={{
                transform: `translateZ(${depth / 2}px)`,
                background: spineLight('90deg', flying.book.cloth),
                color: flying.book.foil,
              }}
            >
              <span className="solutions-book__cover-rule is-wide" />
              <p className="solutions-book__cover-title">{flying.book.title}</p>
              <span className="solutions-book__cover-rule is-wide" />
              <p className="solutions-book__cover-meta">{flying.book.author}</p>
              <span ref={dimFront} className="solutions-book__board-shade is-right" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
