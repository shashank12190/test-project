import { Link } from 'react-router'
import { useGetMeQuery, useLogoutMutation } from '../services/authApi.js'

const Header = () => {
  const { data, isError } = useGetMeQuery()
  const [logout, { isLoading }] = useLogoutMutation()
  // logout ke baad purana data cache mein rehta hai, isliye isError bhi dekho
  const isLoggedIn = Boolean(data) && !isError

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <h1 className="title">
          <Link to="/">Horizonte</Link>
        </h1>
        {isLoggedIn ? (
          <button
            type="button"
            className="login-btn"
            onClick={() => logout()}
            disabled={isLoading}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        )}
      </div>
    </header>
  )
}

export default Header
