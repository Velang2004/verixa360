import React from 'react'

/**
 * BackgroundMotion provides cinematic, minimalist ambient motion
 * for Verixa landing page sections.
 * 
 * @param {'light' | 'dark'} variant - Color palette scheme
 * @param {'radar' | 'beam' | 'constellation' | 'ambient' | 'waves'} centerFeature - Featured center motion
 */
export default function BackgroundMotion({ variant = 'light', centerFeature = 'ambient' }) {
  return (
    <div className={`bg-motion bg-motion--${variant}`} aria-hidden="true">
      {/* 1. Subtle architectural verification grid */}
      <div className="bg-motion__grid" />

      {/* 2. Floating ambient gradient orbs */}
      <div className="bg-motion__orb bg-motion__orb--1" />
      <div className="bg-motion__orb bg-motion__orb--2" />

      {/* 3. Center featured motion */}
      {centerFeature === 'radar' && (
        <div className="bg-motion__center-radar">
          <div className="bg-motion__radar-ring bg-motion__radar-ring--1" />
          <div className="bg-motion__radar-ring bg-motion__radar-ring--2" />
          <div className="bg-motion__radar-ring bg-motion__radar-ring--3" />
          <div className="bg-motion__radar-crosshair" />
          <div className="bg-motion__radar-sweep" />
          <div className="bg-motion__radar-node bg-motion__radar-node--1" />
          <div className="bg-motion__radar-node bg-motion__radar-node--2" />
          <div className="bg-motion__radar-node bg-motion__radar-node--3" />
        </div>
      )}

      {centerFeature === 'beam' && (
        <div className="bg-motion__center-beam">
          <div className="bg-motion__beam-line bg-motion__beam-line--top" />
          <div className="bg-motion__beam-line bg-motion__beam-line--center" />
          <div className="bg-motion__beam-line bg-motion__beam-line--bottom" />
          <div className="bg-motion__beam-pulse bg-motion__beam-pulse--1" />
          <div className="bg-motion__beam-pulse bg-motion__beam-pulse--2" />
          <div className="bg-motion__beam-glow" />
        </div>
      )}

      {centerFeature === 'constellation' && (
        <div className="bg-motion__center-constellation">
          <svg className="bg-motion__constellation-svg" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <line x1="120" y1="180" x2="340" y2="280" className="bg-motion__constellation-line" />
            <line x1="340" y1="280" x2="520" y2="160" className="bg-motion__constellation-line" />
            <line x1="520" y1="160" x2="720" y2="340" className="bg-motion__constellation-line" />
            <line x1="720" y1="340" x2="880" y2="220" className="bg-motion__constellation-line" />
            <line x1="340" y1="280" x2="680" y2="440" className="bg-motion__constellation-line" />
          </svg>
          <div className="bg-motion__const-dot" style={{ top: '30%', left: '12%' }} />
          <div className="bg-motion__const-dot" style={{ top: '46%', left: '34%' }} />
          <div className="bg-motion__const-dot" style={{ top: '26%', left: '52%' }} />
          <div className="bg-motion__const-dot" style={{ top: '56%', left: '72%' }} />
          <div className="bg-motion__const-dot" style={{ top: '36%', left: '88%' }} />
          <div className="bg-motion__const-dot" style={{ top: '73%', left: '68%' }} />
        </div>
      )}

      {centerFeature === 'waves' && (
        <div className="bg-motion__center-waves">
          <div className="bg-motion__wave bg-motion__wave--1" />
          <div className="bg-motion__wave bg-motion__wave--2" />
        </div>
      )}
    </div>
  )
}
