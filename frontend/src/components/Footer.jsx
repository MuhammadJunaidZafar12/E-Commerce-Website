import "./Footer.css"
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
        
      <footer className="footer">
        <div className="footer-content">
          <div>
            <h3>ShopEasy</h3>
            <p>Your one-stop shop for everything you love.</p>
          </div>
          <div>
            <h3>Quick Links</h3> 
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <p>Email: junaidzafar434@gmail.com</p>
            <p>Phone: +92 346 1255799</p>
          </div>
        </div>
        <p className="footer-bottom">© 2025 ShopEasy. All rights reserved.</p>
      </footer>
  )
}

export default Footer
