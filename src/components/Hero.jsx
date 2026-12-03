function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tagline">
          FRESHLY BAKED, MADE WITH LOVE
        </p>

        <h1>
          A Little Sweetness
          <br />
          Goes a Long Way.
        </h1>

        <p className="hero-description">
          Discover freshly baked cakes, pastries and
          delightful treats made to bring a smile
          to every occasion.
        </p>

        <a href="#products" className="hero-button">
          Explore Our Treats
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900"
          alt="Beautiful freshly baked celebration cake"
        />
      </div>
    </section>
  );
}

export default Hero;
