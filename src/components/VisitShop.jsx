import "./VisitShop.css";

function VisitShop() {
  return (
    <section
      className="visit-shop-section"
      id="location"
      aria-labelledby="shop-heading"
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Linker kolom: Winkel foto */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <figure className="m-0">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80"
                alt="Florist flower shop storefront filled with colorful fresh flowers"
                className="shop-img"
                loading="lazy"
              />
            </figure>
          </div>

          {/* Rechter kolom: Adres en openingstijden */}
          <div className="col-lg-6 shop-text-col">
            <h2 id="shop-heading" className="shop-title">
              Visit Our Shop
            </h2>

            <address className="shop-info-block">
              <p>123 Flower Street</p>
              <p>Garden District</p>
              <p>Bloomtown, BT 45678</p>
            </address>

            <div className="shop-info-block mt-4">
              <p>Open Monday to Saturday</p>
              <p>
                <time dateTime="09:00">9:00 AM</time> –{" "}
                <time dateTime="18:00">6:00 PM</time>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisitShop;
