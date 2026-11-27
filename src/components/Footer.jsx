
import '../styles/footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            JENNIE<span>.</span>
          </a>

          <p>
            Beyond the ordinary.
            <br />
            Always, unapologetically herself.
          </p>
        </div>

        <div className="footer-navigation">
          <span className="footer-heading">EXPLORE</span>
          <a href="#home">Home</a>
          <a href="#profile">Profile</a>
          <a href="#discography">Discography</a>
          <a href="#gallery">Gallery</a>
          <a href="#news">News</a>
        </div>

        <div className="footer-socials">
          <span className="footer-heading">FOLLOW JENNIE</span>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
          <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
            YouTube ↗
          </a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
            TikTok ↗
          </a>
          <a href="https://www.spotify.com/" target="_blank" rel="noreferrer">
            Spotify ↗
          </a>
        </div>
      </div>

      <div className="footer-message">
        <span>THANK YOU FOR BEING PART OF MY JOURNEY.</span>
        <h2>With love, <span>Jennie.</span></h2>
      </div>

      <div className="footer-bottom">
        <span>© 2026 KWON JENNIE SEO-YUN. ALL RIGHTS RESERVED.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}

export default Footer
