"use client";

import { useTranslations } from 'next-intl';
import Carousel from "components/reuseable/Carousel";
import NextLink from "components/reuseable/links/NextLink";

export default function HeroNAARC() {
  const t = useTranslations('home.hero');

  return (
    <div className="wrapper bg-dark">
      <div className="swiper-container swiper-hero dots-over">
        <Carousel slidesPerView={1} autoplay={{ delay: 7000, disableOnInteraction: false }}>
          {/* Slide 1 - Main Hero */}
          <div
            className="swiper-slide bg-overlay bg-overlay-400 bg-dark bg-image"
            style={{ backgroundImage: 'url("/img/photos/about18@2x.jpg")' }}>
            <div className="container h-100">
              <div className="row h-100">
                <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2 text-center justify-content-center align-self-center">
                  <h2 className="display-1 fs-56 mb-4 text-white animate__animated animate__slideInDown animate__delay-1s">
                    {t('title')}
                  </h2>

                  <p className="lead fs-23 lh-sm mb-7 text-white animate__animated animate__slideInRight animate__delay-2s">
                    {t('subtitle')}
                  </p>

                  <div className="animate__animated animate__slideInUp animate__delay-3s d-flex gap-2 justify-content-center flex-wrap">
                    <NextLink 
                      title={t('cta')} 
                      href="#programs" 
                      className="btn btn-lg btn-primary rounded-pill" 
                    />
                    <NextLink 
                      title={t('ctaSecondary')} 
                      href="/about" 
                      className="btn btn-lg btn-outline-white rounded-pill" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 - AI & Robotics */}
          <div
            className="swiper-slide bg-overlay bg-overlay-400 bg-dark bg-image"
            style={{ backgroundImage: 'url("/img/photos/about22@2x.jpg")' }}>
            <div className="container h-100">
              <div className="row h-100">
                <div className="col-md-10 offset-md-1 col-lg-7 offset-lg-0 col-xl-6 col-xxl-5 text-center text-lg-start justify-content-center align-self-center align-items-start">
                  <h2 className="display-1 fs-56 mb-4 text-white animate__animated animate__slideInDown animate__delay-1s">
                    AI & Robotics Excellence
                  </h2>

                  <p className="lead fs-23 lh-sm mb-7 text-white animate__animated animate__slideInRight animate__delay-2s">
                    World-class training in artificial intelligence, robotics, and embodied intelligence from leading North American experts.
                  </p>

                  <div className="animate__animated animate__slideInUp animate__delay-3s">
                    <NextLink 
                      title="Explore Programs" 
                      href="#programs" 
                      className="btn btn-lg btn-outline-white rounded-pill" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3 - Global Recognition */}
          <div
            className="swiper-slide bg-overlay bg-overlay-400 bg-dark bg-image"
            style={{ backgroundImage: 'url("/img/photos/about14@2x.jpg")' }}>
            <div className="container h-100">
              <div className="row h-100">
                <div className="col-md-10 offset-md-1 col-lg-7 offset-lg-5 col-xl-6 offset-xl-6 col-xxl-5 offset-xxl-6 text-center text-lg-start justify-content-center align-self-center align-items-start">
                  <h2 className="display-1 fs-56 mb-4 text-white animate__animated animate__slideInDown animate__delay-1s">
                    Globally Recognized Certifications
                  </h2>

                  <p className="lead fs-23 lh-sm mb-7 text-white animate__animated animate__slideInRight animate__delay-2s">
                    Earn internationally recognized credentials that open doors to careers in AI and robotics worldwide.
                  </p>

                  <div className="animate__animated animate__slideInUp animate__delay-3s">
                    <NextLink 
                      title="View Certifications" 
                      href="#certifications" 
                      className="btn btn-lg btn-outline-white rounded-pill" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Carousel>
      </div>
    </div>
  );
}
