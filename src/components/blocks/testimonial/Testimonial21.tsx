"use client";

import { useTranslations } from "next-intl";

export default function Testimonial21() {
  const t = useTranslations("testimonial");

  return (
    <div className="row position-relative mb-15 mb-md-17">
      <div className="col-lg-12 text-center">
        <h2 className="display-4 mb-10">{t("title")}</h2>
        <div className="card bg-gray">
          <div className="card-body p-md-10 py-xxl-12">
            <div className="row gx-md-8 gy-8">
              <div className="col-lg-4">
                <span className="ratings five fs-18 mb-3" />
                <blockquote className="border-0 mb-0">
                  <p className="mb-4">"{t("testimonial1")}"</p>
                  <div className="blockquote-details text-center">
                    <div className="info p-0">
                      <h5 className="mb-1">{t("name1")}</h5>
                      <p className="mb-0 text-muted">{t("position1")}</p>
                    </div>
                  </div>
                </blockquote>
              </div>

              <div className="col-lg-4">
                <span className="ratings five fs-18 mb-3" />
                <blockquote className="border-0 mb-0">
                  <p className="mb-4">"{t("testimonial2")}"</p>
                  <div className="blockquote-details text-center">
                    <div className="info p-0">
                      <h5 className="mb-1">{t("name2")}</h5>
                      <p className="mb-0 text-muted">{t("position2")}</p>
                    </div>
                  </div>
                </blockquote>
              </div>

              <div className="col-lg-4">
                <span className="ratings five fs-18 mb-3" />
                <blockquote className="border-0 mb-0">
                  <p className="mb-4">"{t("testimonial3")}"</p>
                  <div className="blockquote-details text-center">
                    <div className="info p-0">
                      <h5 className="mb-1">{t("name3")}</h5>
                      <p className="mb-0 text-muted">{t("position3")}</p>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
