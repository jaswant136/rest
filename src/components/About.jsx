function About() {
  return (
    <section className="about-section" id="about">

      <div className="container">

        <div className="about-grid">

          <div className="about-image">

            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
              alt="Chef"
            />

          </div>

          <div className="about-content">

            <span>ABOUT US</span>

            <h2>
              Serving Delicious Food Since 2015
            </h2>

            <p>
              At Urban Bites, we believe every meal should
              be memorable. Our chefs combine fresh
              ingredients, authentic recipes and modern
              techniques to deliver exceptional dining
              experiences.
            </p>

            <div className="about-stats">

              <div>
                <h3>10+</h3>
                <p>Years Experience</p>
              </div>

              <div>
                <h3>15K+</h3>
                <p>Happy Customers</p>
              </div>

              <div>
                <h3>50+</h3>
                <p>Signature Dishes</p>
              </div>

            </div>

            <button>
              Discover More
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;