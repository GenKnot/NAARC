"use client";

import { useTranslations } from 'next-intl';

export default function CompetitionsNAARC() {
  const t = useTranslations('home.competitions');

  const competitions = [
    {
      id: 1,
      name: t('comp1'),
      image: '/img/photos/about4@2x.jpg',
      color: 'primary'
    },
    {
      id: 2,
      name: t('comp2'),
      image: '/img/photos/about8@2x.jpg',
      color: 'green'
    },
    {
      id: 3,
      name: t('comp3'),
      image: '/img/photos/about12@2x.jpg',
      color: 'orange'
    },
    {
      id: 4,
      name: t('comp4'),
      image: '/img/photos/about14@2x.jpg',
      color: 'purple'
    },
    {
      id: 5,
      name: t('comp5'),
      image: '/img/photos/about18@2x.jpg',
      color: 'red'
    }
  ];

  return (
    <section id="competitions" className="wrapper bg-light">
      <div className="container py-14 py-md-16">
        <div className="row text-center">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <span className="badge bg-primary rounded-pill mb-3">{t('badge')}</span>
            <h2 className="display-2 mb-4">{t('title')}</h2>
            <p className="lead fs-lg mb-10">{t('description')}</p>
          </div>
        </div>

        <div className="row gx-md-8 gy-8">
          {competitions.map(({ id, name, image, color }) => (
            <div className="col-md-6 col-lg-4" key={id}>
              <div className="card shadow-lg lift">
                <figure className="card-img-top overlay overlay-1">
                  <a href="#" className="link-dark">
                    <img src={image} alt={name} />
                    <span className="bg" />
                  </a>
                  <figcaption>
                    <h5 className="from-top mb-0 text-white">{name}</h5>
                  </figcaption>
                </figure>
                <div className="card-body px-6 py-5">
                  <h4 className="mb-1">{name}</h4>
                  <p className="mb-0">Expert training and competition support</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
