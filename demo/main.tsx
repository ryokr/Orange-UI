import { PageHeader } from './PageHeader'
import { Patterns } from './Patterns'
import { Landing } from './Landing'
import { Reference } from './Reference'
import { render } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { IconGradientDefs, Tooltip, Toast, FluentIcon, PATHS, Button, Input } from '@ryokr/orange-ui'
import './showcase.css'
import './app.css'
import { UiShowcase } from './UiShowcase'
import { showToast, useTheme } from './theme'

function Icons() {
   const [query, search] = useState('')
   const [filled, toggle] = useState(false)
   const items = Object.entries(PATHS).filter(([name, path]) => (name + ' ' + path).toLowerCase().includes(query.toLowerCase()))
   return (
      <section className="library-page">
         <PageHeader
            section="Icons"
            title="Fluent icons"
            description="Select an icon to copy its JSX. Switch styles to preview its active state."
         />
         <div className="icon-tools">
            <Input
               label="Filter icons"
               type="search"
               placeholder="Search by name…"
               value={query}
               onInput={(e) => search(e.currentTarget.value)}
            />
            <span role="status">{items.length} icons</span>
            <Button ariaPressed={filled} onClick={() => toggle(!filled)}>
               {filled ? 'Filled' : 'Regular'}
            </Button>
         </div>
         {!items.length && <p>No icons found. Try a different name.</p>}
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
   const apiRoute = routeName === '#api' || routeName.startsWith('#api/')
   const [message, setMessage] = useState('')
   useEffect(() => {
      let timer: number
      function notify(event: Event) {
         clearTimeout(timer)
         setMessage((event as CustomEvent).detail)
         timer = window.setTimeout(() => setMessage(''), 2400)
      }
      function route() {
         setMessage('')
         setRoute(location.hash)
         window.scrollTo(0, 0)
         requestAnimationFrame(() => {
            if (!document.activeElement?.matches('input,select,textarea')) document.querySelector('main')?.focus({ preventScroll: true })
         })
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
                  <a
                     key={name}
                     href={'#' + name.toLowerCase()}
                     aria-current={routeName === '#' + name.toLowerCase() || (name === 'API' && apiRoute) ? 'page' : undefined}
                  >
                     {name}
                  </a>
               ))}
            </nav>
            <div className="topbar-tools">
               <a href="https://github.com/ryokr/Orange-UI" target="_blank" rel="noopener noreferrer">
                  GitHub <FluentIcon path={PATHS.openExternal} width={14} height={14} />
               </a>
               <a href="https://www.npmjs.com/package/@ryokr/orange-ui" target="_blank" rel="noopener noreferrer">
                  npm <FluentIcon path={PATHS.openExternal} width={14} height={14} />
               </a>
               <Button
                  shape="circle-lg"
                  ariaLabel={'Theme: ' + mode.value + '. Change appearance'}
                  onClick={() => setMode(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')}
               >
                  <FluentIcon path={PATHS.darkTheme} width={20} height={20} />
               </Button>
            </div>
         </header>
         <main tabIndex={-1}>
            {routeName === '#icons' ? (
               <Icons />
            ) : routeName === '#patterns' ? (
               <Patterns />
            ) : routeName === '#components' ? (
               <UiShowcase />
            ) : apiRoute ? (
               <Reference selected={routeName.split('/')[1] || 'Button'} />
            ) : (
               <Landing />
            )}
         </main>
         <Toast message={message} />
         {routeName === '#components' && <Tooltip />}
      </>
   )
}
render(<App />, document.getElementById('app')!)
