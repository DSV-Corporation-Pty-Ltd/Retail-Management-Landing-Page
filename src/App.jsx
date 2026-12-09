import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Legal from './pages/Legal.jsx'
import { useRoute, useScrollOnRoute } from './router.jsx'

export default function App() {
  const route = useRoute()
  useScrollOnRoute(route)

  // The legal page stands alone (opened in a new tab): no site header or footer.
  const path = route.path.replace(/\/+$/, '') || '/'
  if (path === '/legal') {
    return <Legal />
  }

  return (
    <div className="site">
      <Header />
      <Home />
      <Footer />
    </div>
  )
}
