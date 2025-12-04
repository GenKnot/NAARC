"use client";

import { useTranslations } from 'next-intl';
import { ServiceCard3 } from "components/reuseable/service-cards";
// ICONS
import Lamp from 'icons/solid-mono/Lamp';
import Bulb from 'icons/solid-mono/Bulb';
import Puzzle from 'icons/solid-mono/Puzzle';
import Target from 'icons/solid-mono/Target';

export default function AboutNAARC() {
  const t = useTranslations('home.about');

  const features = [
    {
      id: 1,
      Icon: Lamp,
      color: 'purple',
      title: t('feature1Title'),
      description: t('feature1Desc')
    },
    {
      id: 2,
      Icon: Target,
      color: 'green',
      title: t('feature2Title'),
      description: t('feature2Desc')
    },
    {
      id: 3,
      Icon: Puzzle,
      color: 'orange',
      title: t('feature3Title'),
      description: t('feature3Desc')
    },
    {
      id: 4,
      Icon: Bulb,
      color: 'blue',
      title: t('feature4Title'),
      description: t('feature4Desc')
    }
  ];

  return (
    <div className="row gy-10 gy-sm-13 gx-md-8 gx-xl-12 align-items-center">
      <div className="col-lg-6 position-relative">
        <div className="row gx-md-5 gy-5">
          <div className="col-md-6">
            <figure className="rounded">
              <img src="/img/photos/about8@2x.jpg" alt="AI Research" />
            </figure>
          </div>
          <div className="col-md-6 align-self-end">
            <figure className="rounded">
              <img src="/img/photos/about9.jpg" alt="Robotics Lab" />
            </figure>
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <span className="badge bg-primary rounded-pill mb-3">{t('badge')}</span>
        <h2 className="display-3 mb-5">{t('title')}</h2>
        <p className="mb-7">{t('description')}</p>
        
        <div className="row gy-6">
          {features.map(({ id, Icon, ...item }) => (
            <div className="col-md-6" key={id}>
              <ServiceCard3 
                {...item} 
                Icon={<Icon className={`icon-svg-xs solid-duo text-${item.color} me-4`} />} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
