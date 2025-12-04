"use client";

import { Fragment } from "react";
import { useTranslations } from "next-intl";
import Carousel from "components/reuseable/Carousel";
import { ProjectCard3 } from "components/reuseable/project-cards";
import carouselBreakpoints from "utils/carouselBreakpoints";

export default function Portfolio10() {
  const t = useTranslations("certifications");

  const certifications = [
    {
      id: 1,
      category: t("studentCategory"),
      title: t("cert1Title"),
      image: "/photos/b2.png",
      color: "primary",
      href: "#"
    },
    {
      id: 2,
      category: t("studentCategory"),
      title: t("cert2Title"),
      image: "/photos/b3.png",
      color: "violet",
      href: "#"
    },
    {
      id: 3,
      category: t("studentCategory"),
      title: t("cert3Title"),
      image: "/photos/b4.png",
      color: "orange",
      href: "#"
    },
    {
      id: 4,
      category: t("instructorCategory"),
      title: t("cert4Title"),
      image: "/photos/b5.png",
      color: "green",
      href: "#"
    },
    {
      id: 5,
      category: t("instructorCategory"),
      title: t("cert5Title"),
      image: "/photos/b6.png",
      color: "pink",
      href: "#"
    },
    {
      id: 6,
      category: t("competitionCategory"),
      title: t("cert6Title"),
      image: "/photos/b7.png",
      color: "aqua",
      href: "#"
    }
  ];

  return (
    <Fragment>
      <div className="row mb-8 mt-17 text-center">
        <div className="col-lg-10 col-xl-9 col-xxl-8 mx-auto">
          <h2 className="fs-16 text-uppercase text-muted mb-3">{t("badge")}</h2>
          <h3 className="display-3 mb-10">
            {t("title")}
          </h3>
        </div>
      </div>

      <div className="row gx-md-8 gy-10 gy-md-13">
        {certifications.map((item) => (
          <div className="col-md-6 col-xl-4" key={item.id}>
            <ProjectCard3 {...item} />
          </div>
        ))}
      </div>
    </Fragment>
  );
}
