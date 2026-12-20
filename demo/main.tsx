import { Landing } from './Landing'
import { Reference } from './Reference'
import { render } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { IconGradientDefs, Tooltip, Toast, FluentIcon, PATHS, Button } from '@ryokr/ui'
import './showcase.css'
import './app.css'
import { UiShowcase } from './UiShowcase'
import { showToast, useTheme } from './theme'

function Icons() {
   const [query, search] = useState('')
   const [filled, toggle] = useState(false)
   const items = Object.entries(PATHS).filter(([name, path]) => (name + ' ' + path).toLowerCase().includes(query.toLowerCase()))
   return (
      <section className="showcase-section">
         <div className="showcase-row">
            <h2>Fluent icons</h2>
            <input
               type="search"
               aria-label="Filter icons"
               placeholder="Find an icon…"
               value={query}
               onInput={(e) => search(e.currentTarget.value)}
            />
            <Button ariaPressed={filled} onClick={() => toggle(!filled)}>
               {filled ? 'Filled' : 'Regular'}
            </Button>
         </div>
         <p>{items.length} icons · Select an icon to copy its JSX.</p>
         <div className="glyphs">
            {items.map(([name, path]) => (
               <button
                  type="button"
                  key={name}
                  onClick={async () => {
                     const code = '<FluentIcon path={PATHS.' + name + '}' + (filled ? ' active' : '') + ' />'
                     try {
                        await navigator.clipboard.writeText(code)
                        showToast('Copied ' + name)
                     } catch {
                        window.prompt('Copy JSX', code)
                     }
                  }}
               >
                  <FluentIcon path={path} width={26} height={26} active={filled} />
                  {name}
               </button>
            ))}
         </div>
      </section>
   )
}
function App() {
   const { mode, setMode } = useTheme()
   const [routeName, setRoute] = useState(location.hash)
   const [message, setMessage] = useState('')
   useEffect(() => {
      let timer: number
      function notify(event: Event) {
         clearTimeout(timer)
         setMessage((event as CustomEvent).detail)
         timer = window.setTimeout(() => setMessage(''), 2400)
      }
      function route() {
         setRoute(location.hash)
         window.scrollTo(0, 0)
         requestAnimationFrame(() => document.querySelector('main')?.focus({ preventScroll: true }))
      }
      window.addEventListener('notice', notify)
      window.addEventListener('hashchange', route)
      return () => {
         clearTimeout(timer)
         window.removeEventListener('notice', notify)
         window.removeEventListener('hashchange', route)
      }
   }, [])
   return (
      <>
         <IconGradientDefs />
         <header className="topbar">
            <a className="brand" href="#home">
               <span />
               Orange UI
            </a>
            <nav aria-label="Main">
               {['Components', 'Patterns', 'Icons', 'API'].map((name) => (
                  <a key={name} href={'#' + name.toLowerCase()} aria-current={routeName === '#' + name.toLowerCase() ? 'page' : undefined}>
                     {name}
                  </a>
               ))}
            </nav>
            <button
               type="button"
               className="copy"
               aria-label={'Theme: ' + mode.value + '. Change appearance'}
               onClick={() => setMode(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')}
            >
               <FluentIcon path={PATHS.darkTheme} width={22} height={22} />
            </button>
         </header>
         <main tabIndex={-1}>
            {routeName === '#icons' ? (
               <Icons />
            ) : routeName === '#patterns' ? (
               <Patterns />
            ) : routeName === '#components' ? (
               <UiShowcase />
            ) : routeName === '#api' ? (
               <Reference />
            ) : (
               <Landing />
            )}
         </main>
         <Toast message={message} />
         <Tooltip />
      </>
   )
}
render(<App />, document.getElementById('app')!)

import { Patterns } from './Patterns'
