import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Feature from './pages/Feature.jsx'
import Pricing from './pages/Pricing.jsx'
import Contact from './pages/Contact.jsx'
import Seo from './components/Seo.jsx'
import StructuredData from './components/StructuredData.jsx'
import { seoFor } from './seo.js'
import Features from './pages/Features.jsx'
import Privacy from './pages/legal/Privacy.jsx'
import Terms from './pages/legal/Terms.jsx'
import DeleteAccount from './pages/legal/DeleteAccount.jsx'
import { featureBySlug } from './features.js'
import { useRoute, useScrollOnRoute, replace } from './router.jsx'

/* Old /legal#... links forward to the page the anchor meant. */
function LegalForward({ hash }) {
  useEffect(() => {
    const to = hash === '#terms' ? '/terms' : hash === '#delete-account' ? '/delete-account' : '/privacy'
    replace(to)
  }, [hash])
  return null
}

/* Anything we don't have a page for. Says so, rather than showing a blank screen. */
function NotFound() {
  return (
    <main className="page">
      <header className="page__head">
        <div className="page__headinner">
          <span className="pill">404</span>
          <h1 className="page__title">That page isn&rsquo;t here</h1>
          <p className="page__blurb">The link may be old, or we may have moved it. The menu above has everything.</p>
        </div>
      </header>
    </main>
  )
}

function pageFor(path) {
  if (path === '/') return <Home />
  if (path === '/features') return <Features />
  if (path === '/pricing') return <Pricing />
  if (path === '/contact') return <Contact />
  const slug = path.slice(1)
  if (featureBySlug(slug)) return <Feature slug={slug} />
  return <NotFound />
}

export default function App() {
  const route = useRoute()
  useScrollOnRoute(route)

  // The legal pages stand alone (opened in a new tab): no site header or footer.
  // They still get their head tags — they carry noindex, and a tab somebody has
  // opened should say what it is.
  const path = route.path.replace(/\/+$/, '') || '/'
  const seo = seoFor(path)
  if (path === '/privacy') return (<><Seo path={path} /><Privacy /></>)
  if (path === '/terms') return (<><Seo path={path} /><Terms /></>)
  if (path === '/delete-account') return (<><Seo path={path} /><DeleteAccount /></>)
  if (path === '/legal') return <LegalForward hash={route.hash} />

  return (
    <div className="site">
      <Seo path={path} />
      <StructuredData path={path} title={seo.title} />
      <Header />
      {pageFor(path)}
      <Footer />
    </div>
  )
}
