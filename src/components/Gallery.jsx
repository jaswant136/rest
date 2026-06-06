function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1541544741938-0af808871cc0",
  ];

  return (
    <section className="gallery-section" id="gallery">

      <div className="container">

        <div className="section-heading">
          <span>GALLERY</span>
          <h2>Our Restaurant Moments</h2>
        </div>

        <div className="gallery-grid">

          {images.map((image, index) => (
            <div className="gallery-card" key={index}>

              <img
                src={image}
                alt="Restaurant"
              />

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Gallery;