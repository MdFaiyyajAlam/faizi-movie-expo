import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo-link" aria-label="Faizi Movies Home">
          <h1 className="logo">🎬 Faizi Movies</h1>
        </Link>
        <Link to="/" className="nav-link">
          Home
        </Link>
      </div>
      
    </nav>
  )
}

export default Navbar