"use client";

import { useTranslations } from 'next-intl';
import NextLink from 'components/reuseable/links/NextLink';

export default function CTANAARC() {
  const t = useTranslations('home.cta');

  return (
    <section className="wrapper bg-gradient-primary">
      <div className="container py-14 py-md-16">
        <div className="row">
          <div className="col-lg-8 col-xl-7 col-xxl-6 mx-auto text-center">
            <h2 className="fs-16 text-uppercase text-white mb-3">Join NAARC Today</h2>
            <h3 className="display-3 mb-6 text-white">{t('title')}</h3>
            <p className="lead fs-lg mb-7 text-white">{t('description')}</p>
            <div className="d-flex justify-content-center gap-2 flex-wrap">
              <NextLink 
                href="/contact" 
                className="btn btn-white rounded-pill btn-lg"
                title={t('button')}
              />
              <NextLink 
                href="/about" 
                className="btn btn-outline-white rounded-pill btn-lg"
                title="Learn More"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
