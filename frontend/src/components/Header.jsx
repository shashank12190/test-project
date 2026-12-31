import { Link } from 'react-router'

const Header = () => {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <h1 className="title">
          <Link to="/">Horizonte</Link>
        </h1>
        <Link to="/login" className="login-btn">
          Login
        </Link>
      </div>
    </header>
  )
}

export default Header
