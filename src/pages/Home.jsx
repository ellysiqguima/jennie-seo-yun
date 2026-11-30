import '../styles/home.css'

import heroImage from '../assets/images/hero-jennie.jpg'
import profileImage from '../assets/images/luxury-editorial.jpg'
import Discography from '../components/Discography'
import Gallery from '../components/Gallery'
import News from '../components/News'
import Merch from '../components/Merch'

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-subtitle">
            KWON JENNIE SEO-YUN
          </span>

          <h1>
            Beyond
            <br />
            the ordinary<span>.</span>
          </h1>

          <p className="hero-description">
            Artist, performer and icon.
            <br />
            Welcome to my world.
          </p>

          <a href="#profile" className="hero-button">
            DISCOVER MORE <span>↗</span>
          </a>

          <div className="hero-number">
            <span>01</span>
            <span className="hero-line"></span>
            <span>04</span>
          </div>
        </div>

        <div className="hero-image-container">
          <img
            src={heroImage}
            alt="Fashion editorial"
            className="hero-image"
          />

          <span className="hero-image-caption">
            SEO-YUN — RETRATO OFICIAL
          </span>
        </div>
      </section>

      {/* PROFILE SECTION */}
      <section className="profile" id="profile">
        <div className="profile-image-container">
          <img
            src={profileImage}
            alt="Jennie — Luxury Editorial"
            className="profile-image"
          />

          <span className="profile-image-caption">
            THE ART OF BEING DIFFERENT
          </span>
        </div>

        <div className="profile-content">
          <span className="profile-label">
            GET TO KNOW ME
          </span>

          <h2>
            The woman
            <br />
            behind the <span>name.</span>
          </h2>

          <div className="profile-divider"></div>

          <h3>KWON JENNIE SEO-YUN</h3>

          <span className="profile-stage-name">
            BETTER KNOWN AS JENNIE
          </span>

          
            
            <p className="profile-description">
            Born in Brazil and raised in Busan, South Korea,
            Jennie's identity is shaped by two cultures and
            a world of different influences.

            Passionate about connecting with people around
            the world, she independently learned French and
            Spanish, expanding her ability to communicate
            with fans beyond borders.

            Through music, fashion and artistic expression,
            she continues to build her own path, embracing
            every part of who she is.
            </p>

                <div className="profile-details">
                <div className="profile-detail">
                    <span>BIRTHDAY</span>
                    <p>23.02.2001</p>
                </div>

                <div className="profile-detail">
                    <span>NATIONALITY</span>
                    <p>Korean · Brazilian</p>
                </div>

                <div className="profile-detail">
                    <span>BORN IN</span>
                    <p>Brazil</p>
                </div>

                <div className="profile-detail">
                    <span>RAISED IN</span>
                    <p>Busan, South Korea</p>
                </div>

                <div className="profile-detail profile-languages">
                <span>LANGUAGES</span>
                <p>Portuguese · Korean · English · French · Spanish</p>

                <p className="language-note">
                "I want to speak to my fans in their own language,
                and make every person feel a little closer to me."
                </p>

                </div>

                </div>


          <a href="#discography" className="profile-link">
            EXPLORE HER WORLD <span>↗</span>
          </a>

          <div className="profile-signature">
            JENNIE.
          </div>
        </div>
      </section>

      <Discography/>
      <Gallery/>
      <News/>
      <Merch/>
    </>
  )
}

export default Home
