import React from 'react';
// import AwesomeSlider from '@rcaferati/react-awesome-slider';
// import '@rcaferati/react-awesome-slider/styles.css';
// import '@rcaferati/react-awesome-slider/custom-animations/cube-animation.css'
import './Banner.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';

import Photo1 from '../../assets/aggressive-bearded-man-holds-crumpled-paper-angry-as-cannot-make-project-work-holds-smartphone-clenches-teeth-looks-away.jpg'
import Photo2 from '../../assets/Angry man sitting at table chatting in laptop.jpg'
import Photo3 from '../../assets/bearded-man-talks-about-initializing-database-information-focused-laptop-computer-wears-spectacles-vision-protection-checks-application-sits-desktop.jpg'
const Banner = () => {
    return (
        <div className='max-w-9/12 mx-auto rounded-2xl mt-4'>
            {/* <AwesomeSlider animation="cubeAnimation" className={'animation-height'}>
      <div data-src={Photo1} />
      <div data-src={Photo2} />
      <div data-src={Photo3} />
    </AwesomeSlider> */}

    <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper h-140"
      >
        <SwiperSlide>
          <img className='rounded-xl' src={Photo1} />
        </SwiperSlide>
        <SwiperSlide>
          <img className='rounded-xl' src={Photo2} />
        </SwiperSlide>
        <SwiperSlide>
          <img className='rounded-xl' src={Photo3} />
        </SwiperSlide>
      </Swiper>
        </div>
    );
};

export default Banner;