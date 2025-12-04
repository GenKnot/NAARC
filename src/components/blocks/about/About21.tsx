"use client";

import { useTranslations } from "next-intl";
import { Banner4 } from "../banner";
import { ServiceCard3 } from "components/reuseable/service-cards";
import Target from 'icons/lineal/Target';
import Rocket from 'icons/lineal/Rocket';
import Medal from 'icons/lineal/Medal';
import Team from 'icons/lineal/Team';

export default function About21() {
  const t = useTranslations("about21");

  const features = [
    {
      id: 1,
      Icon: Target,
      titleKey: 'feature1Title',
      descKey: 'feature1Desc'
    },
    {
      id: 2,
      Icon: Rocket,
      titleKey: 'feature2Title',
      descKey: 'feature2Desc'
    },
    {
      id: 3,
      Icon: Medal,
      titleKey: 'feature3Title',
      descKey: 'feature3Desc'
    },
    {
      id: 4,
      Icon: Team,
      titleKey: 'feature4Title',
      descKey: 'feature4Desc'
    }
  ];

  return (
    <div className="row gy-10 gy-sm-13 gx-md-8 gx-xl-12 align-items-center mb-15 mb-md-17">
      <div className="col-lg-6 position-relative">
        <Banner4 hideShape btnColor="white" imageName="Rectangle-8" />
      </div>

      <div className="col-lg-6">
        <h2 className="fs-16 text-uppercase text-muted mb-3">{t("badge")}</h2>
        <h3 className="display-3 mb-8">{t("title")}</h3>
        <div className="row gy-6">
          {features.map(({ id, Icon, titleKey, descKey }) => (
            <div className="col-md-6" key={id}>
              <ServiceCard3 
                title={t(titleKey)}
                description={t(descKey)}
                Icon={<Icon className="icon-svg-md text-primary me-4" />} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
