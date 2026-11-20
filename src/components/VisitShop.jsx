import "./VisitShop.css";

function VisitShop() {
  return (
    <section className="visit-shop-section" id="location">
      <div className="container">
        <div className="row align-items-center">
          {/* Linker kolom: Winkel foto */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80"
              alt="Visit our flower shop"
              className="shop-img"
            />
          </div>

          {/* Rechter kolom: Adres en openingstijden */}
          <div className="col-lg-6 shop-text-col">
            <h2 className="shop-title">Visit Our Shop</h2>

            <div className="shop-info-block">
              <p>123 Flower Street</p>
              <p>Garden District</p>
              <p>Bloomtown, BT 45678</p>
            </div>

            <div className="shop-info-block mt-4">
              <p>Open Monday to Saturday</p>
              <p>9:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisitShop;
