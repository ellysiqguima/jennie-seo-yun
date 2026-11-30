
import '../styles/merch.css'

import lightstick from '../assets/images/lightstick.jpg'
import photocards from '../assets/images/photocards.jpg'
import poster from '../assets/images/poster.jpg'
import keyring from '../assets/images/keyring.jpg'
import tshirt from '../assets/images/tshirt.jpg'
import pouch from '../assets/images/pouch.jpg'

const products = [
  {
    id: 1,
    name: 'Ruby Heart Lightstick',
    category: 'OFFICIAL LIGHTSTICK',
    price: '€ 59.90',
    image: lightstick,
    edition: 'BEST SELLER',
  },
  {
    id: 2,
    name: 'The Ruby Photocard Set',
    category: 'COLLECTIBLES',
    price: '€ 18.90',
    image: photocards,
    edition: 'LIMITED EDITION',
  },
  {
    id: 3,
    name: 'Fallen Angel Poster',
    category: 'ART COLLECTION',
    price: '€ 14.90',
    image: poster,
    edition: 'NEW',
  },
  {
    id: 4,
    name: 'Ruby Heart Keyring',
    category: 'ACCESSORIES',
    price: '€ 12.90',
    image: keyring,
    edition: '',
  },
  {
    id: 5,
    name: 'Jennie Signature T-Shirt',
    category: 'APPAREL',
    price: '€ 34.90',
    image: tshirt,
    edition: '',
  },
  {
    id: 6,
    name: 'Velvet Lightstick Pouch',
    category: 'ACCESSORIES',
    price: '€ 22.90',
    image: pouch,
    edition: '',
  },
]

const collections = [
  { name: 'HER', year: '2022' },
  { name: 'RUBY', year: '2024' },
  { name: 'RUBY — THE COMPLETE COLLECTION', year: '2025' },
  { name: 'FALLEN ANGEL', year: '2026' },
]

function Merch() {
  return (
    <section className="merch" id="merch">

      <div className="merch-hero">
        <div className="merch-hero-content">
          <span className="merch-eyebrow">THE OFFICIAL STORE</span>

          <h2>
            THE RUBY
            <span>SHOP.</span>
          </h2>

          <p>
            A little piece of Jennie's world, made to be yours.
          </p>

          <a href="#merch-products" className="merch-hero-button">
            EXPLORE THE COLLECTION <span>↗</span>
          </a>
        </div>

        <div className="merch-hero-decoration">
          <span>J</span>
          <div className="merch-hero-circle"></div>
          <small>KWON JENNIE SEO-YUN · OFFICIAL MERCHANDISE</small>
        </div>
      </div>

      <div className="merch-collections">
        <div className="merch-section-heading">
          <div>
            <span className="section-label">FIND YOUR ERA</span>
            <h2>Shop by <span>collection.</span></h2>
          </div>
          <p>Four eras. One universe.</p>
        </div>

        <div className="merch-collection-list">
          {collections.map((collection, index) => (
            <article className="merch-collection" key={collection.name}>
              <span>0{index + 1}</span>
              <div>
                <h3>{collection.name}</h3>
                <p>{collection.year} COLLECTION</p>
              </div>
              <span className="collection-arrow">↗</span>
            </article>
          ))}
        </div>
      </div>

      <div className="merch-products" id="merch-products">
        <div className="merch-section-heading">
          <div>
            <span className="section-label">THE OFFICIAL COLLECTION</span>
            <h2>Made for <span>you.</span></h2>
          </div>
          <span className="merch-product-count">06 PRODUCTS</span>
        </div>

        <div className="merch-product-grid">
          {products.map((product) => (
            <article className="merch-product-card" key={product.id}>
              <div className="merch-product-image">
                <img src={product.image} alt={product.name} />

                {product.edition && (
                  <span className="merch-product-tag">
                    {product.edition}
                  </span>
                )}

                <span className="merch-product-number">
                  0{product.id}
                </span>
              </div>

              <div className="merch-product-info">
                <span>{product.category}</span>
                <div className="merch-product-details">
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                </div>
                <button type="button" className="merch-view-button">
                  VIEW PRODUCT <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="merch-message">
        <span>WITH LOVE, JENNIE</span>
        <h2>Shine in your own <em>light.</em></h2>
        <p>A collection made for you, by Jennie.</p>
        <span className="merch-message-symbol">J</span>
      </div>

      <div className="merch-bottom">
        <span>JENNIE OFFICIAL MERCHANDISE</span>
        <span>THE RUBY SHOP · EST. 2022</span>
      </div>

    </section>
  )
}

export default Merch
