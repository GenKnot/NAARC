"use client";

import { useTranslations } from 'next-intl';

export default function AboutExperts() {
  const t = useTranslations('about.experts');

  const experts = [
    { id: 1, title: t('expert1'), icon: 'uil-brain' },
    { id: 2, title: t('expert2'), icon: 'uil-graduation-cap' },
    { id: 3, title: t('expert3'), icon: 'uil-processor' },
    { id: 4, title: t('expert4'), icon: 'uil-constructor' },
    { id: 5, title: t('expert5'), icon: 'uil-book-open' },
    { id: 6, title: t('expert6'), icon: 'uil-trophy' }
  ];

  return (
    <section className="wrapper bg-gradient-primary">
      <div className="container py-14 py-md-16">
        <div className="row text-center">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <span className="badge bg-white text-primary rounded-pill mb-3">{t('badge')}</span>
            <h2 className="display-2 mb-4 text-white">{t('title')}</h2>
            <p className="lead fs-lg mb-10 text-white">{t('description')}</p>
          </div>
        </div>

        <div className="row gx-lg-8 gx-xl-12 gy-6">
          {experts.map(({ id, title, icon }) => (
            <div className="col-md-6 col-lg-4" key={id}>
              <div className="card shadow-lg">
                <div className="card-body p-6 text-center">
                  <div className="icon btn btn-circle btn-lg btn-soft-primary pe-none mb-3">
                    <i className={icon} />
                  </div>
                  <h4 className="mb-0">{title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
