"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";

export default function Portfolio8() {
  const t = useTranslations("programs");

  const programs = [
    {
      id: 1,
      image: "/photos/s1.png",
      titleKey: "program1Title",
      descKey: "program1Desc",
      color: "primary"
    },
    {
      id: 2,
      image: "/photos/s2.png",
      titleKey: "program2Title",
      descKey: "program2Desc",
      color: "violet"
    },
    {
      id: 3,
      image: "/photos/s3.png",
      titleKey: "program3Title",
      descKey: "program3Desc",
      color: "orange"
    },
    {
      id: 4,
      image: "/photos/s4.png",
      titleKey: "program4Title",
      descKey: "program4Desc",
      color: "green"
    },
    {
      id: 5,
      image: "/photos/s5.png",
      titleKey: "program5Title",
      descKey: "program5Desc",
      color: "pink"
    },
    {
      id: 6,
      image: "/photos/s6.png",
      titleKey: "program6Title",
      descKey: "program6Desc",
      color: "aqua"
    }
  ];

  return (
    <section className="wrapper bg-light" id="programs">
      <div className="container py-14 py-md-17">
        <div className="row mb-8 text-center">
          <div className="col-lg-9 col-xl-8 col-xxl-7 mx-auto">
            <h2 className="fs-16 text-uppercase text-primary mb-3">{t("badge")}</h2>
            <h3 className="display-4">{t("title")}</h3>
          </div>
        </div>

        <div className="grid grid-view projects-masonry">
          <div className="row gx-md-8 gy-10 gy-md-13 isotope">
            {programs.map(({ id, image, titleKey, descKey, color }) => (
              <div className="project item col-md-6 col-xl-4 product" key={id}>
                <figure className="lift rounded mb-6">
                  <Link href="#contact">
                    <Image src={image} alt={t(titleKey)} width={1200} height={900} className="w-100 h-auto" />
                  </Link>
                </figure>

                <div className="project-details d-flex justify-content-center flex-column">
                  <div className="post-header">
                    <div className={`post-category mb-2 text-${color}`}>{t("categoryLabel")}</div>
                    <h2 className="post-title h3">{t(titleKey)}</h2>
                    <p className="mb-0">{t(descKey)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
