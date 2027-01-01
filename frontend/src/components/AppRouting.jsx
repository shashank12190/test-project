import { Route, Routes } from 'react-router'
import Home from './Home.jsx'
import LoginPage from './LoginPage.jsx'
import SignupPage from './SignupPage.jsx'

const AppRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  )
}

export default AppRouting
