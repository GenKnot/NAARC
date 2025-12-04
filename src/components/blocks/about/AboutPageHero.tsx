"use client";

import { useTranslations } from 'next-intl';
import Breadcrumb from "components/reuseable/Breadcrumb";

export default function AboutPageHero() {
  const t = useTranslations('about.hero');

  const breadcrumb = [
    { id: 1, title: "Home", url: "/" },
    { id: 2, title: "About", url: "#" }
  ];

  return (
    <section
      className="wrapper image-wrapper bg-image bg-overlay text-white"
      style={{ backgroundImage: "url(/img/photos/about18@2x.jpg)" }}>
      <div className="container pt-17 pb-20 pt-md-19 pb-md-21 text-center">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <h1 className="display-1 mb-3 text-white">{t('title')}</h1>
            <p className="lead fs-lg text-white">{t('subtitle')}</p>
            <Breadcrumb className="text-white" data={breadcrumb} />
          </div>
        </div>
      </div>
    </section>
  );
}
