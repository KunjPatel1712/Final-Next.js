import React from 'react'
import Link from 'next/link'
const about = () => {
  return (
    <div className="aboutWrapper">
      {/* Hero Section */}
      <section className="hero">
        <h1>About Us</h1>
        <p>Crafting quality footwear for every step of your journey.</p>
        <Link href="/shop">
        <button className='btn'> Browse Collection</button>
         
        </Link>
      </section>

      {/* Information Section */}
      <section className="infoSection">
        {/* Who We Are Card */}
        <div className="infoCard">
          <h2>Who We Are</h2>
          <p>
            At StepUp, we believe shoes should be more than just accessories — they’re a foundation for your lifestyle.
            Our products combine comfort, innovation, and timeless design to support every stride.
          </p>
        </div>

        {/* Our Mission Card */}
        <div className="infoCard">
          <h2>Our Mission</h2>
          <p>
            To inspire confidence and freedom in motion through exceptional craftsmanship. Every pair is made with purpose,
            blending style with sustainability.
          </p>
        </div>
      </section>
    </div>
      )
}

export default about