"use client";

import { useTranslations } from 'next-intl';
import Accordion from 'components/reuseable/accordion';

export default function CertificationsNAARC() {
  const t = useTranslations('home.certifications');

  return (
    <section id="certifications" className="wrapper bg-gradient-primary">
      <div className="container py-14 py-md-16">
        <div className="row text-center">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <span className="badge bg-white text-primary rounded-pill mb-3">{t('badge')}</span>
            <h2 className="display-2 mb-4 text-white">{t('title')}</h2>
            <p className="lead fs-lg mb-10 text-white">{t('description')}</p>
          </div>
        </div>

        <div className="row gx-lg-8 gx-xl-12 gy-10">
          {/* Student Certifications */}
          <div className="col-lg-6">
            <div className="card shadow-lg">
              <div className="card-body p-6">
                <div className="d-flex flex-row mb-4">
                  <div>
                    <span className="icon btn btn-circle btn-lg btn-soft-primary pe-none me-4">
                      <i className="uil uil-graduation-cap" />
                    </span>
                  </div>
                  <div>
                    <h3 className="mb-1">{t('studentTitle')}</h3>
                    <p className="mb-0">Internationally recognized credentials for students</p>
                  </div>
                </div>
                <ul className="icon-list bullet-bg bullet-soft-primary">
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('studentCert1')}</span>
                  </li>
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('studentCert2')}</span>
                  </li>
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('studentCert3')}</span>
                  </li>
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('studentCert4')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Instructor Certifications */}
          <div className="col-lg-6">
            <div className="card shadow-lg">
              <div className="card-body p-6">
                <div className="d-flex flex-row mb-4">
                  <div>
                    <span className="icon btn btn-circle btn-lg btn-soft-green pe-none me-4">
                      <i className="uil uil-award" />
                    </span>
                  </div>
                  <div>
                    <h3 className="mb-1">{t('instructorTitle')}</h3>
                    <p className="mb-0">Professional development for educators</p>
                  </div>
                </div>
                <ul className="icon-list bullet-bg bullet-soft-green">
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('instructorCert1')}</span>
                  </li>
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('instructorCert2')}</span>
                  </li>
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('instructorCert3')}</span>
                  </li>
                  <li>
                    <i className="uil uil-check" />
                    <span>{t('instructorCert4')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
