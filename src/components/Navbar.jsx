function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">

        <div className="logo">
          Urban<span>Bites</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="book-btn">
          Book Table
        </button>

      </div>
    </nav>
  );
}

export default Navbar;