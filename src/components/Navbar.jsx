function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Sweet Crumbs<span>.</span>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#products">Our Treats</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#products" className="nav-button">
        Order Now
      </a>
    </nav>
  );
}

export default Navbar;
