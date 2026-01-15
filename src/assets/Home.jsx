import React, { useEffect } from 'react'
import { Carousel } from 'bootstrap'
import { Link } from 'react-router-dom'

function Home() {

  useEffect(() => {
    const carouselElement = document.querySelector('#carouselExampleSlidesOnly')
    new Carousel(carouselElement, {
      interval: 4000,
      ride: 'carousel',
      pause: false
    })
  }, [])

  return (
    <div>
      <div
        id="carouselExampleSlidesOnly"
        className="carousel slide"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://hijabians.com/cdn/shop/files/slider_2.webp?v=1767193472&width=2000"
              className="d-block w-100"
              alt="slide1"
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://hijabandco.com/cdn/shop/files/Abaya_Restocked_Banner_-_Web_Size.png?v=1741081958&width=2000"
              className="d-block w-100 "
              alt="slide2"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://hareer.com.pk/cdn/shop/files/VC-website-banner-1.jpg?v=1748247533&width=2000"
              className="d-block w-100 "
              alt="slide3"
            />
          </div>

        </div>
      </div><br />
  <Link to='collection' className='hi'><center>Our Collections ✨</center></Link>
 <div className='Collections'>
  <div className='prodect-section'>
    <div className="img-wrapper">
      <img
        className="img-default"
        src="https://hijabians.com/cdn/shop/files/IMG_7649-scaled.webp?v=1760110542&width=832"
        alt=""
      />
      <img
        className="img-hover"
        src="https://hijabians.com/cdn/shop/files/IMG_7650-scaled.webp?v=1760110542&width=832"
        alt=""
      />

</div>
    <h2>Bottle green</h2>
    <span>Rs.4,799.00</span>
  </div>

{/* second Card */}
 <div className='prodect-section'>
    <div className="img-wrapper">
      <img
        className="img-default"
        src="https://hijabians.com/cdn/shop/files/IMG_1755-scaled.webp?v=1760110337&width=832"
        alt=""
      />
      <img
        className="img-hover"
        src="https://hijabians.com/cdn/shop/files/IMG_1756-scaled.webp?v=1760110337&width=832"
        alt=""
      />
    </div>

    <h2>Tea Pink <br /> Embroidered Abaya</h2>
    <span>Rs.4,150.00</span>
  {/* </div> */}
      </div>

      
{/* Third Card */}
 <div className='prodect-section'>
    <div className="img-wrapper">
      <img
        className="img-default"
        src="https://hijabians.com/cdn/shop/files/Untitled-design.zip-49-scaled.webp?v=1760110371&width=1200"
        alt=""
      />
      <img
        className="img-hover"
        src="https://hijabians.com/cdn/shop/files/Untitled-design.zip-45-scaled.webp?v=1760110428&width=832"
        alt=""
      />
    </div>
  <h2>Accessories</h2>
    <span>Rs.1,800.00</span>
  </div>
  {/* </div> */}

  {/* forth Card
  <div className='Collect'> */}
  <div className='prodect-section'>
    <div className="img-wrapper">
      <img
        className="img-default"
        src="https://hijabians.com/cdn/shop/files/1-3.webp?v=1760110705&width=832"
        alt=""
      />
      <img
        className="img-hover"
        src="https://hijabians.com/cdn/shop/files/IMG_4374.webp?v=1760110701&width=832"
        alt=""
      />
   </div>
    <h3>Lawn Hijabs</h3>
    <span>Rs.750.00</span>
  </div>

  {/* five card */}
 <div className='prodect-section'>
    <div className="img-wrapper">
      <img
        className="img-default"
        src="https://hijabians.com/cdn/shop/files/IMG_6875-scaled.webp?v=1760110504&width=832"
        alt=""
      />
      <img
        className="img-hover"
        src="https://hijabians.com/cdn/shop/files/IMG_6874-scaled.webp?v=1760110502&width=1920"
        alt=""
      />
    </div>

    <h3>Printed Abaya</h3>
    <span>Rs.3,250.00</span>
     </div>

     {/* six card */}
     <div className='prodect-section'>
    <div className="img-wrapper">
      <img
        className="img-default"
        src="https://hijabians.com/cdn/shop/files/IMG_7772-scaled.jpg?v=1760110601&width=832"
        alt=""
      />
      <img
        className="img-hover"
        src="https://hijabians.com/cdn/shop/files/IMG_7771-scaled.jpg?v=1760110601&width=832"
        alt=""
      />
    </div>
   <h3>Butterfly style</h3>
    <span>Rs.3,550.00</span>
  </div> 
    </div>
  <br /> 
  <br />

 

</div>

 

  
 
  
  


  )
}

export default Home
