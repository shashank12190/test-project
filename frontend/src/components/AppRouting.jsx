import { Route, Routes } from 'react-router'
import Home from './Home.jsx'
import LoginPage from './LoginPage.jsx'

const AppRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}

export default AppRouting
