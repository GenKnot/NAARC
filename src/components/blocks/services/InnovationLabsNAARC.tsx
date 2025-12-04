"use client";

import { useTranslations } from 'next-intl';

export default function InnovationLabsNAARC() {
  const t = useTranslations('home.labs');

  const labs = [
    {
      id: 1,
      icon: 'uil-flask',
      title: t('lab1'),
      color: 'purple'
    },
    {
      id: 2,
      icon: 'uil-robot',
      title: t('lab2'),
      color: 'blue'
    },
    {
      id: 3,
      icon: 'uil-constructor',
      title: t('lab3'),
      color: 'green'
    },
    {
      id: 4,
      icon: 'uil-university',
      title: t('lab4'),
      color: 'orange'
    }
  ];

  return (
    <section className="wrapper bg-light">
      <div className="container py-14 py-md-16">
        <div className="row text-center">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <span className="badge bg-primary rounded-pill mb-3">{t('badge')}</span>
            <h2 className="display-2 mb-4">{t('title')}</h2>
            <p className="lead fs-lg mb-10">{t('description')}</p>
          </div>
        </div>

        <div className="row gx-lg-8 gx-xl-12 gy-8 text-center">
          {labs.map(({ id, icon, title, color }) => (
            <div className="col-md-6 col-lg-3" key={id}>
              <div className="icon btn btn-circle btn-lg btn-soft-{color} pe-none mb-4">
                <i className={icon} />
              </div>
              <h4>{title}</h4>
            </div>
          ))}
        </div>

        <div className="row mt-10">
          <div className="col-12">
            <figure className="rounded">
              <img src="/img/photos/about26@2x.png" alt="Innovation Labs" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
