import "./Herosection.css";

function Herosection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="container">
        <div className="row align-items-center">

          {/* Linker kolom: Tekst en knop */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h1 id="hero-heading" className="hero-heading">
              Fresh Flowers, Thoughtfully Arranged
            </h1>
            <p className="hero-paragraph">
              Seasonal blooms crafted for everyday moments and meaningful occasions. Sourced responsibly and arranged with care.
            </p>
            <a href="#categories" className="btn btn-primary hero-button">
              Shop Flowers
            </a>
          </div>

          {/* Rechter kolom: Bootstrap Carousel */}
          <div className="col-md-6">
            <div
              id="heroCarousel"
              className="carousel slide hero-slider-box"
              data-bs-ride="carousel"
              data-bs-interval="4000"
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured flower collections"
            >
              {/* Streepjes onderaan */}
              <div className="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to="0"
                  className="active"
                  aria-current="true"
                  aria-label="Slide 1: Indoor Plants"
                ></button>
                <button
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to="1"
                  aria-label="Slide 2: Seasonal Bouquets"
                ></button>
                <button
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to="2"
                  aria-label="Slide 3: Wedding Arrangements"
                ></button>
              </div>

              {/* De 3 slides met semantische figure & figcaption */}
              <div className="carousel-inner hero-slider-inner">
                {/* Slide 1 */}
                <div className="carousel-item active h-100">
                  <figure className="h-100 m-0">
                    <img
                      src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1000&q=80"
                      className="d-block w-100 h-100 hero-slider-img"
                      alt="Colorful seasonal flower arrangement for home and office"
                    />
                    <figcaption className="carousel-caption slider-text-overlay">
                      <h2 className="slider-overlay-title">Indoor Plants</h2>
                      <p className="slider-overlay-subtitle">Greenery for home and office</p>
                    </figcaption>
                  </figure>
                </div>

                {/* Slide 2 */}
                <div className="carousel-item h-100">
                  <figure className="h-100 m-0">
                    <img
                      src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1000&q=80"
                      className="d-block w-100 h-100 hero-slider-img"
                      alt="Fresh seasonal flower bouquets in vibrant colors"
                    />
                    <figcaption className="carousel-caption slider-text-overlay">
                      <h2 className="slider-overlay-title">Seasonal Bouquets</h2>
                      <p className="slider-overlay-subtitle">Curated floral bundles</p>
                    </figcaption>
                  </figure>
                </div>

                {/* Slide 3 */}
                <div className="carousel-item h-100">
                  <figure className="h-100 m-0">
                    <img
                      src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80"
                      className="d-block w-100 h-100 hero-slider-img"
                      alt="Elegant wedding flower arrangements for ceremony and reception"
                    />
                    <figcaption className="carousel-caption slider-text-overlay">
                      <h2 className="slider-overlay-title">Wedding Arrangements</h2>
                      <p className="slider-overlay-subtitle">Ceremony and reception florals</p>
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Pijl links */}
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide="prev"
                aria-label="Previous slide"
              >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>

              {/* Pijl rechts */}
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide="next"
                aria-label="Next slide"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Herosection;
