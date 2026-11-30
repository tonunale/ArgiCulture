import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WorkingSpinner from './WorkingSpinner'

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WorkingSpinner />
    </>
  )
}
