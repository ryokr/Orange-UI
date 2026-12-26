import type { RefObject } from 'preact'
import { continuousScroll } from './continuousScroll'
import { Copy } from './Copy'
import { MotionStudy, PaletteStudy, IconStudy } from './Exhibits'
import { version } from '@ryokr/orange-ui/package.json'
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks'
import { Button, FluentIcon, PATHS, PillSlider, SegmentedPillChooser, FluentToggle, type ButtonVariant } from '@ryokr/orange-ui'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COLOR_THEMES, THEME_MODES, useTheme, showToast } from './theme'
import './landing.css'
gsap.registerPlugin(ScrollTrigger)

const install = 'pnpm add @ryokr/orange-ui'
const blades = Array.from({ length: 24 }, (_, i) => i)
const initialSpread = 46
const petalTransform = (i: number, amount: number) => 'rotate(' + i * 15 + 'deg) translateY(-' + amount * 0.23 + '%)'
type Rotor = RefObject<HTMLDivElement | null>
function Sculpture({ rotor, spin }: { rotor: Rotor; spin: boolean }) {
   useEffect(() => {
      const node = rotor.current
      if (!node || !spin) return
      node.dataset.animated = 'true'
      const observer = new IntersectionObserver(([entry]) => {
         node.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused'
      })
      observer.observe(node)
      return () => {
         observer.disconnect()
         node.style.animationPlayState = 'paused'
      }
   }, [spin, rotor])
   return (
      <div className="art" aria-hidden="true">
         <div className="bloom">
            <div ref={rotor} className="orb">
               {blades.map((i) => (
                  <div key={i} style={{ transform: petalTransform(i, initialSpread) }}>
                     <i />
                  </div>
               ))}
            </div>
         </div>
      </div>
   )
}
const variants: ButtonVariant[] = ['default', 'primary', 'highlight', 'danger']
export function Landing() {
   const { mode, setMode } = useTheme()
   const [variant, choose] = useState<ButtonVariant>('primary')
   const [disabled, disable] = useState(false)
   const root = useRef<HTMLDivElement>(null)
   useLayoutEffect(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
         const q = gsap.utils.selector(root.current)
         gsap
            .timeline({ defaults: { duration: 0.38, ease: 'power2.out', clearProps: 'opacity,transform' } })
            .from(q('.intro h1, .intro .lead'), { opacity: 0, y: 10, stagger: 0.045 })
            .from(q('.art'), { rotation: -12, scale: 0.96 }, '<')
         const resetOutsideView = (trigger: ScrollTrigger) => {
            if (trigger.progress === 1) trigger.animation?.progress(0)
         }
         gsap.to(q('.bloom'), {
            force3D: true,
            rotation: 24,
            scale: 0.84,
            ease: 'none',
            scrollTrigger: {
               trigger: q('.art')[0],
               start: 'clamp(top 16%)',
               end: 'bottom top',
               scrub: true,
               onLeave: resetOutsideView,
               onRefresh: resetOutsideView,
            },
         })
         for (const section of q('.chapter')) {
            const heading = section.querySelector('h2')
            if (section.classList.contains('rhythm')) continue
            const title = gsap.timeline({
               scrollTrigger: { trigger: heading, start: 'clamp(top 96%)', end: 'clamp(top 68%)', scrub: true },
               defaults: { ease: 'power2.out' },
            })
            title.from(heading, { y: 36, opacity: 0.35, rotation: 1.5, transformOrigin: 'left bottom' })
         }
         for (const selector of ['.pick-grid button', '.portals > a', '.workbench > *']) {
            const elements = q(selector)
            gsap.from(elements, {
               scrollTrigger: {
                  trigger: elements[0],
                  start: 'top 96%',
                  end: 'bottom 4%',
                  toggleActions: 'restart complete restart complete',
               },
               duration: 0.55,
               scale: 0.94,
               y: 24,
               stagger: { amount: 0.18, from: 'start' },
               ease: 'power3.out',
               clearProps: 'transform',
            })
         }
         return continuousScroll(root.current!)
      })
      return () => mm.revert()
   }, [])
   const snippet = `import { Button } from '@ryokr/orange-ui'

export function Example() {
  return (
    <Button variant="${variant}"${disabled ? ' disabled' : ''}>
      Save changes
    </Button>
  )
}`
   return (
      <div className="landing" ref={root}>
         <div className="opening">
            <section className="hero">
               <div className="intro">
                  <p className="eyebrow">
                     <span /> PREACT 11 / v{version}
                  </p>
                  <h1>
                     Orange<span> UI</span>
                  </h1>
                  <p className="lead">A Preact toolkit for interfaces you can feel. Try the sliders, switch palettes and copy the code.</p>
                  <div className="actions">
                     <a className="explore" href="#components">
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
               <Studio />
            </section>
            <MotionStudy />
         </div>
         <PaletteStudy />
         <section className="chapter" id="lab">
            <p className="eyebrow">03 / LIVE PLAYGROUND</p>
            <h2>Make it yours.</h2>
            <div className="workbench">
               <div className="settings-panel">
                  <div className="sample">
                     <span className="dot-grid" aria-hidden="true" />
                     <div className="sample-surface">
                        <Button variant={variant} disabled={disabled} onClick={() => showToast('Changes saved')}>
                           Save changes
                        </Button>
                     </div>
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
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users scroll long lines here. */}
                  <pre tabIndex={0}>
                     <code>{snippet}</code>
                  </pre>
               </div>
            </div>
         </section>
         <IconStudy />
         <section className="chapter">
            <p className="eyebrow">05 / LIBRARY</p>
            <h2>Explore the collection.</h2>
            <div className="portals">
               {[
                  ['components', 'Controls', 'Try sliders, forms, dialogs and playback.'],
                  ['patterns', 'Patterns', 'Sort a table and configure a workspace.'],
                  ['icons', 'Fluent icons', 'Search glyphs and copy their JSX.'],
               ].map(([route, label, desc], i) => (
                  <a key={route} href={'#' + route}>
                     <div className={'poster poster-' + i} aria-hidden="true">
                        {Array.from({ length: i === 2 ? 9 : 5 }, (_, k) => (
                           <span key={k}>
                              {i === 2 && (
                                 <FluentIcon
                                    path={
                                       [
                                          PATHS.play,
                                          PATHS.sparkle,
                                          PATHS.folderOpen,
                                          PATHS.settings,
                                          PATHS.color,
                                          PATHS.copy,
                                          PATHS.undo,
                                          PATHS.shuffle,
                                          PATHS.download,
                                       ][k]
                                    }
                                    width={26}
                                    height={26}
                                 />
                              )}
                           </span>
                        ))}
                     </div>
                     <b>{label} ↗</b>
                     {desc}
                  </a>
               ))}
            </div>
         </section>
         <footer className="row">
            <a href="https://github.com/ryokr/Orange-UI">GitHub ↗</a>
            <a href="https://www.npmjs.com/package/@ryokr/orange-ui">npm ↗</a>
            <Button
               onClick={() => {
                  window.scrollTo(0, 0)
                  document.querySelector<HTMLElement>('.brand')?.focus()
               }}
            >
               Back to top ↑
            </Button>
         </footer>
      </div>
   )
}

// Keep pointer updates local to the slider. Update only petal transforms, without diffing the studio.
function SpreadControl({ rotor }: { rotor: Rotor }) {
   const [amount, setAmount] = useState(initialSpread)
   useLayoutEffect(() => {
      const petals = rotor.current?.children
      if (!petals) return
      for (let i = 0; i < petals.length; i++) (petals[i] as HTMLElement).style.transform = petalTransform(i, amount)
   }, [amount, rotor])
   return (
      <PillSlider
         min={0}
         max={100}
         step={1}
         value={amount}
         ariaLabel="Bloom spread"
         leftContent="Spread"
         rightContent={amount + '%'}
         onInput={setAmount}
         onChange={setAmount}
      />
   )
}
function Studio() {
   const { palette, setPalette } = useTheme()
   const rotor = useRef<HTMLDivElement>(null)
   const [spin, toggle] = useState(false)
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
   return (
      <div className="studio">
         <div className="orbit" aria-hidden="true" />
         <Sculpture rotor={rotor} spin={spin} />
         <div className="console">
            <div className="row">
               <b>
                  Bloom <small> / {palette.value}</small>
               </b>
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
               <SpreadControl rotor={rotor} />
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
   )
}
