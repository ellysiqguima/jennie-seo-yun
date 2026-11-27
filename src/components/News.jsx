
import '../styles/news.css'

import chanel from '../assets/images/campaign-chanel.jpg'
import meta from '../assets/images/campaign-meta.jpg'
import prada from '../assets/images/fashion-editorial.jpg'

const newsItems = [
  {
    id: 1,
    category: 'GLOBAL CAMPAIGN',
    date: 'NOVEMBER 20, 2026',
    title: 'Jennie brings timeless elegance to a new CHANEL campaign',
    description:
      'A new fashion chapter unfolds as Jennie takes center stage in an exclusive campaign celebrating elegance, individuality and modern femininity.',
    image: chanel,
    brand: 'CHANEL',
    featured: true,
  },
  {
    id: 2,
    category: 'COLLABORATION',
    date: 'OCTOBER 08, 2026',
    title: 'Jennie explores new digital possibilities with META',
    description:
      'Connecting creativity and technology, Jennie joins a special project exploring new ways of expressing individuality.',
    image: meta,
    brand: 'META',
  },
  {
    id: 3,
    category: 'FASHION EDITORIAL',
    date: 'SEPTEMBER 15, 2026',
    title: 'A different perspective: Jennie for PRADA',
    description:
      'With a distinctive approach to fashion, Jennie brings her own personality to an exclusive editorial project.',
    image: prada,
    brand: 'PRADA',
  },
]

function News() {
  return (
    <section className="news" id="news">
      <div className="news-heading">
        <div>
          <span className="section-label">LATEST UPDATES</span>
          <h2>News & <span>stories.</span></h2>
          <p>Everything happening in Jennie's world.</p>
        </div>

        <span className="news-edition">
          THE JENNIE JOURNAL · 2026
        </span>
      </div>

      <div className="news-grid">
        {newsItems.map((item) => (
          <article
            className={`news-card ${item.featured ? 'news-featured' : ''}`}
            key={item.id}
          >
            <div className="news-image-wrapper">
              <img src={item.image} alt={`${item.brand} — Jennie`} />
              <span className="news-category">{item.category}</span>
            </div>

            <div className="news-content">
              <span className="news-date">{item.date}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <a href="#news" className="news-link">
                READ MORE <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="news-footer">
        <span>MORE STORIES, MORE MOMENTS.</span>
        <span>JENNIE.</span>
      </div>
    </section>
  )
}

export default News
