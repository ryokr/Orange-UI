import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { Button, FluentIcon, FluentToggle, PATHS, PillSlider, SegmentedPillChooser } from '@ryokr/ui'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COLOR_THEMES, useTheme } from './theme'
import { Copy } from './Copy'
import './exhibits.css'
gsap.registerPlugin(ScrollTrigger)

const keys = [
   'sparkle',
   'musicNote',
   'heartRegular',
   'compass',
   'rocket',
   'folderOpen',
   'layerDiagonal',
   'brightness',
   'settings',
   'diamond',
   'play',
   'bookmark',
] as const
const curves = [
   { id: 'sine', name: 'Wave' },
   { id: 'pulse', name: 'Pulse' },
   { id: 'ribbon', name: 'Ribbon' },
] as const
type Shape = (typeof curves)[number]['id']
const lines = Array.from({ length: 33 }, (_, i) => i)
function profile(shape: Shape, i: number) {
   const t = (i - 16) / 16
   if (shape === 'pulse')
      return { scaleY: 0.08 + 0.88 * Math.exp(-t * t * 5) * (0.26 + 0.74 * Math.cos(12 * t) ** 2), yPercent: 0, rotation: 0 }
   if (shape === 'ribbon') return { scaleY: 0.56 + 0.19 * Math.cos(4 * t), yPercent: 26 * Math.sin(4 * t), rotation: 21 * Math.cos(4 * t) }
   return { scaleY: 0.15 + 0.55 * Math.cos(t * 4) ** 2, yPercent: 24 * Math.sin(5 * t), rotation: -9 }
}
function MotionStudy() {
   const [shape, choose] = useState<Shape>('sine')
   const [replay, again] = useState(0)
   const stage = useRef<HTMLDivElement>(null)
   const initial = useRef(true)
   useLayoutEffect(() => {
      const node = stage.current
      if (!node) return
      const bars = Array.from(node.children)
      const first = initial.current
      initial.current = false
      const mm = gsap.matchMedia()
      mm.add({ reduce: '(prefers-reduced-motion: reduce)', motion: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
         const targets = lines.map((i) => profile(shape, i))
         const final = {
            scaleY: (i: number) => targets[i].scaleY,
            yPercent: (i: number) => targets[i].yPercent,
            rotation: (i: number) => targets[i].rotation,
         }
         if (ctx.conditions?.reduce) {
            gsap.set(bars, final)
            return
         }
         gsap
            .timeline({
               scrollTrigger: first
                  ? { trigger: node, start: 'top 92%', end: 'bottom 8%', toggleActions: 'restart complete restart complete' }
                  : undefined,
            })
            .fromTo(
               bars,
               { scaleY: 0.08, yPercent: 0, rotation: 0 },
               { ...final, duration: 0.76, stagger: { each: 0.018, from: shape === 'pulse' ? 'center' : 'start' }, ease: 'back.out(1.45)' },
            )
      })
      return () => mm.revert()
   }, [shape, replay])
   return (
      <section className="chapter rhythm">
         <div className="study-title">
            <div>
               <p className="eyebrow">01 / MOTION</p>
               <h2>Find your rhythm.</h2>
            </div>
            <p>Switch shapes to see the same 33 bars move in sequence.</p>
         </div>
         <div className="stage">
            <span className="dot-grid" aria-hidden="true" />
            <div className="score" aria-hidden="true" ref={stage}>
               {lines.map((i) => (
                  <i key={i} />
               ))}
            </div>
            <div className="transport">
               <SegmentedPillChooser<Shape> ariaLabel="Motion shape" options={[...curves]} value={shape} onChange={choose} />
               <Button ariaLabel="Replay motion" shape="circle-lg" onClick={() => again((n) => n + 1)}>
                  <FluentIcon path={PATHS.refresh} width={20} height={20} />
               </Button>
            </div>
         </div>
      </section>
   )
}
function PaletteStudy() {
   const { palette, setPalette } = useTheme()
   return (
      <section className="chapter tint">
         <div className="study-title">
            <div>
               <p className="eyebrow">02 / PALETTES</p>
               <h2>Four ways to glow.</h2>
            </div>
            <p>Select a finish to recolor the whole page. Your choice stays with you between visits.</p>
         </div>
         <div className="finishes">
            {COLOR_THEMES.map((option, i) => (
               <button key={option.id} type="button" aria-pressed={option.id === palette.value} onClick={() => setPalette(option.id)}>
                  <span className="sheet" style={{ '--finish': option.swatch }} aria-hidden="true">
                     <span className="fold">
                        {[0, 1, 2, 3, 4].map((k) => (
                           <i key={k} style={{ '--n': k }} />
                        ))}
                     </span>
                  </span>
                  <span className="finish-label">
                     <small>0{i + 1}</small>
                     {option.name}
                     {option.id === palette.value && <FluentIcon path={PATHS.checkmark} width={20} height={20} />}
                  </span>
               </button>
            ))}
         </div>
         <div className="token-line">
            <code>{'<html data-color-theme="' + palette.value + '">'}</code>
            <Copy label="Copy theme attribute" text={'data-color-theme="' + palette.value + '"'} />
         </div>
      </section>
   )
}
function IconStudy() {
   const [glyph, pick] = useState<(typeof keys)[number]>('sparkle')
   const [filled, fill] = useState(false)
   const [size, resize] = useState(96)
   const snippet = '<FluentIcon path={PATHS.' + glyph + '} width={' + size + '} height={' + size + '}' + (filled ? ' active' : '') + ' />'
   return (
      <section className="chapter marks">
         <div className="study-title">
            <div>
               <p className="eyebrow">04 / FLUENT ICONS</p>
               <h2>Down to the glyph.</h2>
            </div>
            <a href="#icons">Browse all icons ↗</a>
         </div>
         <div className="glyph-lab">
            <div className="glyph-preview">
               <span className="dot-grid" aria-hidden="true" />
               <div key={glyph}>
                  <FluentIcon path={PATHS[glyph]} width={size} height={size} active={filled} />
               </div>
            </div>
            <div className="glyph-tools">
               <div className="pick-grid">
                  {keys.map((name) => (
                     <button
                        type="button"
                        key={name}
                        aria-label={'Preview ' + name}
                        aria-pressed={glyph === name}
                        onClick={() => pick(name)}
                     >
                        <FluentIcon path={PATHS[name]} width={24} height={24} />
                     </button>
                  ))}
               </div>
               <div className="row">
                  <b>Filled style</b>
                  <FluentToggle ariaLabel="Use filled icon" checked={filled} onToggle={() => fill((v) => !v)} />
               </div>
               <PillSlider
                  ariaLabel="Icon size"
                  leftContent="Size"
                  rightContent={size + ' px'}
                  value={size}
                  min={24}
                  max={168}
                  step={4}
                  onInput={resize}
                  onChange={resize}
               />
            </div>
         </div>
         <div className="token-line">
            <code>{snippet}</code>
            <Copy label="Copy icon JSX" text={snippet} />
         </div>
      </section>
   )
}
export { MotionStudy, PaletteStudy, IconStudy }
