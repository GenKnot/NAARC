"use client";

import { useTranslations } from 'next-intl';

export default function AboutAdvantages() {
  const t = useTranslations('about.advantages');

  const advantages = [
    {
      id: 1,
      title: t('adv1'),
      description: t('adv1Desc'),
      icon: 'uil-map-marker',
      color: 'purple'
    },
    {
      id: 2,
      title: t('adv2'),
      description: t('adv2Desc'),
      icon: 'uil-brain',
      color: 'blue'
    },
    {
      id: 3,
      title: t('adv3'),
      description: t('adv3Desc'),
      icon: 'uil-apps',
      color: 'green'
    },
    {
      id: 4,
      title: t('adv4'),
      description: t('adv4Desc'),
      icon: 'uil-globe',
      color: 'orange'
    },
    {
      id: 5,
      title: t('adv5'),
      description: t('adv5Desc'),
      icon: 'uil-laptop',
      color: 'red'
    },
    {
      id: 6,
      title: t('adv6'),
      description: t('adv6Desc'),
      icon: 'uil-briefcase',
      color: 'yellow'
    }
  ];

  return (
    <section className="wrapper bg-light">
      <div className="container py-14 py-md-16">
        <div className="row text-center">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <span className="badge bg-primary rounded-pill mb-3">{t('badge')}</span>
            <h2 className="display-2 mb-10">{t('title')}</h2>
          </div>
        </div>

        <div className="row gx-lg-8 gx-xl-12 gy-8">
          {advantages.map(({ id, title, description, icon, color }) => (
            <div className="col-md-6 col-lg-4" key={id}>
              <div className="d-flex flex-row">
                <div>
                  <span className={`icon btn btn-circle btn-lg btn-soft-${color} pe-none me-4`}>
                    <i className={icon} />
                  </span>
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
