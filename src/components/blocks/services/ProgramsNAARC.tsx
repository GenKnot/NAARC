"use client";

import { useTranslations } from 'next-intl';
import Rocket from 'icons/lineal/Rocket';
import Settings from 'icons/lineal/Settings';
import SearchTwo from 'icons/lineal/SearchTwo';
import LightBulb from 'icons/lineal/LightBulb';
import Design from 'icons/lineal/Design';
import CloudComputing from 'icons/lineal/CloudComputing';

export default function ProgramsNAARC() {
  const t = useTranslations('home.programs');

  const programs = [
    {
      id: 1,
      Icon: CloudComputing,
      color: 'purple',
      title: t('program1'),
      description: t('program1Desc')
    },
    {
      id: 2,
      Icon: Rocket,
      color: 'blue',
      title: t('program2'),
      description: t('program2Desc')
    },
    {
      id: 3,
      Icon: Settings,
      color: 'green',
      title: t('program3'),
      description: t('program3Desc')
    },
    {
      id: 4,
      Icon: SearchTwo,
      color: 'orange',
      title: t('program4'),
      description: t('program4Desc')
    },
    {
      id: 5,
      Icon: LightBulb,
      color: 'red',
      title: t('program5'),
      description: t('program5Desc')
    },
    {
      id: 6,
      Icon: Design,
      color: 'yellow',
      title: t('program6'),
      description: t('program6Desc')
    }
  ];

  return (
    <section id="programs" className="wrapper bg-light">
      <div className="container py-14 py-md-16">
        <div className="row text-center">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <span className="badge bg-primary rounded-pill mb-3">{t('badge')}</span>
            <h2 className="display-2 mb-4">{t('title')}</h2>
            <p className="lead fs-lg mb-10">{t('description')}</p>
          </div>
        </div>

        <div className="row gx-lg-8 gx-xl-12 gy-8">
          {programs.map(({ id, Icon, color, title, description }) => (
            <div className="col-md-6 col-lg-4" key={id}>
              <div className="d-flex flex-row">
                <div>
                  <Icon className={`icon-svg-md text-${color} me-4`} />
                </div>
                <div>
                  <h4 className="mb-1">{title}</h4>
                  <p className="mb-0">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
