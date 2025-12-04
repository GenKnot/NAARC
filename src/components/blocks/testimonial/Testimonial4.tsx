"use client";

import { useTranslations } from "next-intl";
import Carousel from "components/reuseable/Carousel";
import carouselBreakpoints from "utils/carouselBreakpoints";

export default function Testimonial4() {
  const t = useTranslations("testimonialHome");

  const testimonials = [
    { id: 1, nameKey: "name1", positionKey: "position1", textKey: "text1" },
    { id: 2, nameKey: "name2", positionKey: "position2", textKey: "text2" },
    { id: 3, nameKey: "name3", positionKey: "position3", textKey: "text3" },
    { id: 4, nameKey: "name4", positionKey: "position4", textKey: "text4" }
  ];

  return (
    <div className="wrapper bg-light">
      <div className="container py-14 py-md-16">
        <div className="row">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2 mx-auto text-center">
            <h2 className="fs-15 text-uppercase text-muted mb-3">{t("badge")}</h2>
            <h3 className="display-4 mb-6 px-xl-10 px-xxl-15">
              {t("title")}
            </h3>
          </div>
        </div>

        <div className="swiper-container dots-closer mb-6">
          <Carousel
            spaceBetween={0}
            grabCursor
            navigation={false}
            breakpoints={carouselBreakpoints}>
            {testimonials.map(({ id, nameKey, positionKey, textKey }) => (
              <div className="item-inner" key={id}>
                <div className="card">
                  <div className="card-body">
                    <span className="ratings five mb-3" />
                    <blockquote className="border-0 mb-0">
                      <p>"{t(textKey)}"</p>
                      <div className="blockquote-details">
                        <div className="info ps-0">
                          <h5 className="mb-1">{t(nameKey)}</h5>
                          <p className="mb-0">{t(positionKey)}</p>
                        </div>
                      </div>
                    </blockquote>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
}
