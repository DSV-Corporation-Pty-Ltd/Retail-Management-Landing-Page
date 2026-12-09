import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Privacy from './pages/legal/Privacy.jsx'
import Terms from './pages/legal/Terms.jsx'
import DeleteAccount from './pages/legal/DeleteAccount.jsx'
import { useRoute, useScrollOnRoute, replace } from './router.jsx'

/* Old /legal#... links forward to the page the anchor meant. */
function LegalForward({ hash }) {
  useEffect(() => {
    const to =
      hash === '#terms' ? '/terms' : hash === '#delete-account' ? '/delete-account' : '/privacy'
    replace(to)
  }, [hash])
  return null
}

export default function App() {
  const route = useRoute()
  useScrollOnRoute(route)

  // The legal pages stand alone (opened in a new tab): no site header or footer.
  const path = route.path.replace(/\/+$/, '') || '/'
  if (path === '/privacy') return <Privacy />
  if (path === '/terms') return <Terms />
  if (path === '/delete-account') return <DeleteAccount />
  if (path === '/legal') return <LegalForward hash={route.hash} />

  return (
    <div className="site">
      <Header />
      <Home />
      <Footer />
    </div>
  )
}
