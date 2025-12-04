"use client";

import { useTranslations } from 'next-intl';

export default function AboutMission() {
  const t = useTranslations('about');

  return (
    <section className="wrapper bg-light">
      <div className="container py-14 py-md-16">
        {/* Mission */}
        <div className="row gx-lg-8 gx-xl-12 gy-10 mb-14 mb-md-17 align-items-center">
          <div className="col-lg-6 order-lg-2">
            <figure className="rounded">
              <img src="/img/photos/about8@2x.jpg" alt="NAARC Mission" />
            </figure>
          </div>
          <div className="col-lg-6">
            <span className="badge bg-primary rounded-pill mb-3">{t('mission.badge')}</span>
            <h2 className="display-3 mb-4">{t('mission.title')}</h2>
            <p className="lead fs-lg mb-0">{t('mission.description')}</p>
          </div>
        </div>

        {/* Vision & Values */}
        <div className="row gx-lg-8 gx-xl-12 gy-10 align-items-center">
          <div className="col-lg-6">
            <figure className="rounded">
              <img src="/img/photos/about22@2x.jpg" alt="NAARC Vision" />
            </figure>
          </div>
          <div className="col-lg-6">
            <h3 className="display-5 mb-4">{t('vision.title')}</h3>
            <p className="mb-6">{t('vision.description')}</p>

            <h3 className="display-5 mb-4">{t('values.title')}</h3>
            <div className="row gy-3">
              <div className="col-md-6">
                <div className="d-flex flex-row">
                  <div>
                    <span className="icon btn btn-circle btn-sm btn-soft-primary pe-none me-3">
                      <i className="uil uil-check" />
                    </span>
                  </div>
                  <div>
                    <h4 className="mb-1">{t('values.value1')}</h4>
                    <p className="mb-0">{t('values.value1Desc')}</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-row">
                  <div>
                    <span className="icon btn btn-circle btn-sm btn-soft-green pe-none me-3">
                      <i className="uil uil-check" />
                    </span>
                  </div>
                  <div>
                    <h4 className="mb-1">{t('values.value2')}</h4>
                    <p className="mb-0">{t('values.value2Desc')}</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-row">
                  <div>
                    <span className="icon btn btn-circle btn-sm btn-soft-orange pe-none me-3">
                      <i className="uil uil-check" />
                    </span>
                  </div>
                  <div>
                    <h4 className="mb-1">{t('values.value3')}</h4>
                    <p className="mb-0">{t('values.value3Desc')}</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-row">
                  <div>
                    <span className="icon btn btn-circle btn-sm btn-soft-blue pe-none me-3">
                      <i className="uil uil-check" />
                    </span>
                  </div>
                  <div>
                    <h4 className="mb-1">{t('values.value4')}</h4>
                    <p className="mb-0">{t('values.value4Desc')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
