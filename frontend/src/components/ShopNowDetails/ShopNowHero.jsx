import React from 'react'
import './ShopNowHero.css'
import ShopBg from '../../assets/clay-banks-XvS-uKUoUao-unsplash.jpg'
import AllTimeData from '../admin/summary-components/AllTimeData'
import IntroSection from '../IntroSection'
const ShopNowHero = () => {
  return (
    <>
    <section
      className="shop-hero-bg"
    //   style={{ backgroundImage: `url(${ShopBg})` }}
    >
      <div className="overlay">
        <div className="hero-text">
          <h1>
            Shop
          </h1>
          
        </div>
      </div>
    </section>
    
    </>
  )
}

export default ShopNowHero
