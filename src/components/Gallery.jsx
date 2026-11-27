
import '../styles/gallery.css'

import performance1 from '../assets/images/performance-01.jpg'
import performance2 from '../assets/images/performance-02.jpg'
import adidas from '../assets/images/fashion-adidas.jpg'

const photos = [
  {
    image: performance1,
    category: 'PERFORMANCE',
    title: 'A moment to remember',
  },
  {
    image: performance2,
    category: 'LIVE STAGE',
    title: 'The stage is hers',
  },
  {
    image: adidas,
    category: 'FASHION',
    title: 'Beyond the limits',
  },
]

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-heading">
        <span className="section-label">BEHIND THE LENS</span>
        <h2>A glimpse into <span>her world.</span></h2>
        <p>Different moments, different stories, one identity.</p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <article className="gallery-item" key={photo.title}>
            <div className="gallery-image-wrapper">
              <img src={photo.image} alt={photo.title} />
              <span className="gallery-index">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="gallery-caption">
              <div>
                <span>{photo.category}</span>
                <h3>{photo.title}</h3>
              </div>
              <span className="gallery-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>

      <div className="gallery-bottom">
        <span>KWON JENNIE SEO-YUN</span>
        <span>ART · FASHION · MUSIC</span>
      </div>
    </section>
  )
}

export default Gallery
