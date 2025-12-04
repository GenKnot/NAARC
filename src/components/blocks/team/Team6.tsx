"use client";

import { Fragment } from "react";
import { useTranslations } from "next-intl";

export default function Team6() {
  const t = useTranslations("team");

  const teamMembers = [
    { id: 1, positionKey: "position1" },
    { id: 2, positionKey: "position2" },
    { id: 3, positionKey: "position3" },
    { id: 4, positionKey: "position4" }
  ];

  return (
    <Fragment>
      <div className="row mb-3">
        <div className="col-md-10 col-lg-12 col-xl-10 col-xxl-9 mx-auto text-center">
          <h2 className="fs-15 text-uppercase text-primary mb-3">{t("badge")}</h2>
          <h3 className="display-4 mb-7 px-lg-19 px-xl-18">
            {t("title")}
          </h3>
        </div>
      </div>

      <div className="row grid-view gx-md-8 gx-xl-10 gy-8 gy-lg-0 mb-md-20">
        {teamMembers.map(({ id, positionKey }) => (
          <div className="col-md-6 col-lg-3" key={id}>
            <div className="card">
              <div className="card-body p-0">
                <figure className="card-img-top">
                  <img 
                    src="/photos/9a6d2a5bac6e209fa15d02eb1409c92a-user-person-icon.png" 
                    alt={t(positionKey)}
                    style={{ width: "100%", height: "auto" }}
                  />
                </figure>
                <div className="card-body px-6 py-5">
                  <h4 className="mb-1">{t(positionKey)}</h4>
                  <p className="mb-0 text-muted">{t("subtitle")}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Fragment>
  );
}
