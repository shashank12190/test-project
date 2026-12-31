import AppRouting from './AppRouting.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

const Layout = () => {
  return (
    <>
      <Header />
      <main className="container content">
        <AppRouting />
      </main>
      <Footer />
    </>
  )
}

export default Layout
