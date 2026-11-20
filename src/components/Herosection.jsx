import "./Herosection.css";

function Herosection() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">

          {/* Linker kolom: Tekst en knop */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h1 className="hero-heading">Fresh Flowers, Thoughtfully Arranged</h1>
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
            >
              {/* Streepjes onderaan */}
              <div className="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to="0"
                  className="active"
                ></button>
                <button
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to="1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to="2"
                ></button>
              </div>

              {/* De 3 slides gewoon uitgeschreven */}
              <div className="carousel-inner hero-slider-inner">
                {/* Slide 1 */}
                <div className="carousel-item active h-100">
                  <img
                    src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1000&q=80"
                    className="d-block w-100 h-100 hero-slider-img"
                    alt="Indoor Plants"
                  />
                  <div className="carousel-caption slider-text-overlay">
                    <h2 className="slider-overlay-title">Indoor Plants</h2>
                    <p className="slider-overlay-subtitle">Greenery for home and office</p>
                  </div>
                </div>

                {/* Slide 2 */}
                <div className="carousel-item h-100">
                  <img
                    src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1000&q=80"
                    className="d-block w-100 h-100 hero-slider-img"
                    alt="Seasonal Bouquets"
                  />
                  <div className="carousel-caption slider-text-overlay">
                    <h2 className="slider-overlay-title">Seasonal Bouquets</h2>
                    <p className="slider-overlay-subtitle">Curated floral bundles</p>
                  </div>
                </div>

                {/* Slide 3 */}
                <div className="carousel-item h-100">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80"
                    className="d-block w-100 h-100 hero-slider-img"
                    alt="Wedding Arrangements"
                  />
                  <div className="carousel-caption slider-text-overlay">
                    <h2 className="slider-overlay-title">Wedding Arrangements</h2>
                    <p className="slider-overlay-subtitle">Ceremony and reception florals</p>
                  </div>
                </div>
              </div>

              {/* Pijl links */}
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>

              {/* Pijl rechts */}
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Herosection;
