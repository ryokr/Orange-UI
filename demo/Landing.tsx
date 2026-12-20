import { version } from '@ryokr/ui/package.json'
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks'
import { Button, FluentIcon, PATHS, PillSlider, SegmentedPillChooser, FluentToggle, type ButtonVariant } from '@ryokr/ui'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COLOR_THEMES, THEME_MODES, useTheme, showToast } from './theme'
import './landing.css'
gsap.registerPlugin(ScrollTrigger)

const install = 'pnpm add @ryokr/ui'
export function Copy({ text, label = 'Copy code' }: { text: string; label?: string }) {
   const [done, set] = useState(false)
   useEffect(() => {
      if (!done) return
      const timer = setTimeout(() => set(false), 1800)
      return () => clearTimeout(timer)
   }, [done])
   return (
      <button
         type="button"
         className="copy"
         aria-label={label}
         onClick={async () => {
            try {
               await navigator.clipboard.writeText(text)
               set(true)
               showToast('Copied to clipboard')
            } catch {
               window.prompt('Copy this text', text)
            }
         }}
      >
         {done ? '✓' : <FluentIcon path={PATHS.copy} width={18} height={18} />}
      </button>
   )
}

const blades = Array.from({ length: 24 }, (_, i) => i)
function Sculpture({ amount, spin }: { amount: number; spin: boolean }) {
   const rotor = useRef<HTMLDivElement>(null)
   useLayoutEffect(() => {
      if (!spin) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
         gsap.to(rotor.current, { rotation: 360, duration: 24, ease: 'none', repeat: -1 })
      })
      return () => mm.revert()
   }, [spin])
   return (
      <div className="art" aria-hidden="true">
         <div ref={rotor} className="orb">
            {blades.map((i) => (
               <div key={i} style={{ transform: 'rotate(' + i * 15 + 'deg) translateY(-' + amount * 0.23 + '%)' }}>
                  <i />
               </div>
            ))}
         </div>
      </div>
   )
}
const variants: ButtonVariant[] = ['default', 'primary', 'highlight', 'danger']
export function Landing() {
   const { mode, palette, setPalette, setMode } = useTheme()
   const [amount, adjust] = useState(46),
      [spin, toggle] = useState(false),
      [variant, choose] = useState<ButtonVariant>('primary'),
      [disabled, disable] = useState(false)
   const [reduce, reduceMotion] = useState(matchMedia('(prefers-reduced-motion: reduce)').matches)
   useEffect(() => {
      const media = matchMedia('(prefers-reduced-motion: reduce)')
      const update = () => {
         reduceMotion(media.matches)
         if (media.matches) toggle(false)
      }
      media.addEventListener('change', update)
      return () => media.removeEventListener('change', update)
   }, [])
   const root = useRef<HTMLDivElement>(null)
   useLayoutEffect(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
         const q = gsap.utils.selector(root.current)
         gsap
            .timeline({ defaults: { duration: 0.72, ease: 'power3.out' } })
            .from(q('.intro > *'), { opacity: 0, y: 18, stagger: 0.065 })
            .from(q('.orb i'), { opacity: 0, scale: 0.2, y: 24, stagger: 0.018, transformOrigin: '50% 95%' }, '<')
            .from(q('.console'), { opacity: 0, y: 16 }, '-.55')
         for (const section of q('.chapter'))
            gsap.from(section, {
               scrollTrigger: { trigger: section, start: 'top 95%', once: true },
               y: 26,
               opacity: 0.15,
               duration: 0.55,
               ease: 'power2.out',
               clearProps: 'transform,opacity',
            })
      })
      return () => mm.revert()
   }, [])
   const snippet = `import { Button } from '@ryokr/ui'

export function Example() {
  return (
    <Button variant="${variant}"${disabled ? ' disabled' : ''}>
      Save changes
    </Button>
  )
}`
   return (
      <div className="landing" ref={root}>
         <section className="hero">
            <div className="intro">
               <p className="eyebrow">
                  <span /> PREACT 11 · v{version} PREVIEW
               </p>
               <h1>
                  Orange<span> UI</span>
               </h1>
               <p className="lead">Tactile controls for Preact. Build with fluid sliders, layered surfaces and animated Fluent icons.</p>
               <div className="actions">
                  <a href="#components">
                     Explore components <span>↗</span>
                  </a>
                  <a href="#api">API reference →</a>
               </div>
               <div className="command">
                  <code>
                     <span>$ </span>
                     {install}
                  </code>
                  <Copy text={install} label="Copy install command" />
               </div>
            </div>
            <div className="studio">
               <Sculpture amount={amount} spin={spin} />
               <div className="console">
                  <div className="row">
                     <b>Bloom</b>
                     <div className="row">
                        {COLOR_THEMES.map((p) => (
                           <button
                              type="button"
                              key={p.id}
                              aria-label={p.name + ' palette'}
                              aria-pressed={p.id === palette.value}
                              className="paint"
                              style={{ background: p.swatch }}
                              onClick={() => setPalette(p.id)}
                           />
                        ))}
                     </div>
                  </div>
                  <div className="row">
                     <PillSlider
                        min={0}
                        max={100}
                        step={1}
                        value={amount}
                        ariaLabel="Bloom spread"
                        leftContent="Spread"
                        rightContent={amount + '%'}
                        onInput={adjust}
                        onChange={adjust}
                     />
                     <Button
                        disabled={reduce}
                        title={reduce ? 'Rotation off for reduced motion' : undefined}
                        shape="circle-lg"
                        ariaLabel={spin ? 'Pause rotation' : 'Rotate bloom'}
                        ariaPressed={spin}
                        onClick={() => toggle(!spin)}
                     >
                        <FluentIcon path={spin ? PATHS.pause : PATHS.play} />
                     </Button>
                  </div>
               </div>
            </div>
         </section>
         <section className="chapter">
            <p className="eyebrow">01 / PLAYGROUND</p>
            <h2>Make it yours.</h2>
            <div className="workbench">
               <div className="settings-panel">
                  <div className="sample">
                     <Button variant={variant} disabled={disabled} onClick={() => showToast('Changes saved')}>
                        Save changes
                     </Button>
                  </div>
                  <b>Appearance</b>
                  <SegmentedPillChooser ariaLabel="Appearance" options={THEME_MODES} value={mode.value} onChange={setMode} />
                  <b>Variant</b>
                  <SegmentedPillChooser
                     ariaLabel="Button variant"
                     options={variants.map((id) => ({ id, name: id }))}
                     value={variant}
                     onChange={choose}
                  />
                  <div className="row">
                     Disabled
                     <FluentToggle checked={disabled} onToggle={() => disable(!disabled)} ariaLabel="Disabled" />
                  </div>
               </div>
               <div className="source">
                  <div className="row">
                     Example.tsx
                     <Copy text={snippet} />
                  </div>
                  <pre>
                     <code>{snippet}</code>
                  </pre>
               </div>
            </div>
         </section>
         <section className="chapter">
            <p className="eyebrow">02 / LIBRARY</p>
            <h2>Explore the collection.</h2>
            <div className="portals">
               {[
                  ['components', 'Controls', 'Try sliders, forms, dialogs and playback.'],
                  ['patterns', 'Patterns', 'Sort a table and configure a workspace.'],
                  ['icons', 'Fluent icons', 'Search glyphs and copy their JSX.'],
               ].map(([route, label, desc], i) => (
                  <a key={route} href={'#' + route}>
                     <FluentIcon path={[PATHS.settings, PATHS.folderOpen, PATHS.sparkle][i]} width={32} height={32} />
                     <b>{label} ↗</b>
                     {desc}
                  </a>
               ))}
            </div>
         </section>
         <footer className="row">
            <a href="https://github.com/ryokr/Orange-UI">GitHub ↗</a>
            <a href="https://www.npmjs.com/package/@ryokr/ui">npm ↗</a>
            <a href="#api">API reference →</a>
         </footer>
      </div>
   )
}
