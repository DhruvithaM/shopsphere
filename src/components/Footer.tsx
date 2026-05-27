import '../styles/footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>ShopSphere</h4>
          <p>Your trusted destination for tech and lifestyle.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li>Audio</li>
            <li>Wearables</li>
            <li>Computing</li>
            <li>Accessories</li>
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul>
            <li>Contact Us</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} ShopSphere. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
