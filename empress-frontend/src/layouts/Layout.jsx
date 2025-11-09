import Header from '../components/Header'
import Footer from '../components/Footer'

/**
 * Main layout component that wraps all pages
 * Includes header and footer on every page
 */
function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout

