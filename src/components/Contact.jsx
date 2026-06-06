import {
  FaPhone,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="container">

        <div className="section-heading">
          <span>CONTACT US</span>
          <h2>Reserve Your Table</h2>
        </div>

        <div className="contact-grid">

          <div className="contact-info">

            <div className="info-card">

              <FaPhone />

              <div>
                <h3>Phone</h3>
                <p>+91 9363979419</p>
              </div>

            </div>

            <div className="info-card">

              <FaEnvelope />

              <div>
                <h3>Email</h3>
                <p>urbanbites@gmail.com</p>
              </div>

            </div>

            <div className="info-card">

              <FaClock />

              <div>
                <h3>Opening Hours</h3>
                <p>10:00 AM - 11:00 PM</p>
              </div>

            </div>

            <div className="info-card">

              <FaMapMarkerAlt />

              <div>
                <h3>Location</h3>
                <p>Coimbatore, Tamil Nadu</p>
              </div>

            </div>

          </div>

          <div className="reservation-card">

            <h3>Book Your Table</h3>

            <p>
              Reserve your seat now and enjoy a
              premium dining experience.
            </p>

            <a
              href="https://wa.me/919363979419"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              <FaWhatsapp />
              Reserve via WhatsApp
            </a>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="map-btn"
            >
              View Location
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;