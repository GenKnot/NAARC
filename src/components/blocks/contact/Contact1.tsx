"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function Contact1() {
  const t = useTranslations("contactHome");
  const locale = useLocale();

  return (
    <div className="row gy-10 gy-sm-13 gx-lg-3 align-items-center">
      <div className="col-md-8 col-lg-6 position-relative">
        <div
          className="shape bg-dot primary rellax w-17 h-21"
          style={{ top: "-2rem", left: "-1.9rem" }}
        />
        <div
          className="shape rounded bg-soft-primary rellax d-md-block"
          style={{ width: "85%", height: "90%", right: "-1.5rem", bottom: "-1.8rem" }}
        />

        <figure className="rounded">
          <img src="/photos/online_mobile_app_development_degree_bcb0ec2775.webp" alt="NAARC Contact" />
        </figure>
      </div>

      <div className="col-lg-5 col-xl-4 offset-lg-1">
        <h2 className="fs-16 text-uppercase text-line text-primary mb-3">{t("badge")}</h2>
        <h2 className="display-4 mb-8">{t("title")}</h2>

        <div className="d-flex flex-row mb-4">
          <div>
            <div className="icon text-primary fs-28 me-6 mt-n1">
              <i className="uil uil-location-pin-alt" />
            </div>
          </div>

          <div>
            <h5 className="mb-1">{t("addressLabel")}</h5>
            <address>
              Montreal, Toronto<br className="d-none d-md-block" />
              Canada
            </address>
          </div>
        </div>

        <div className="d-flex flex-row mb-4">
          <div>
            <div className="icon text-primary fs-28 me-6 mt-n1">
              <i className="uil uil-envelope" />
            </div>
          </div>

          <div>
            <h5 className="mb-1">{t("emailLabel")}</h5>
            <p className="mb-0">
              <a href="mailto:info@naarc.ca" className="link-body">
                info@naarc.ca
              </a>
            </p>
          </div>
        </div>

        <Link href={`/${locale}/contact`} className="btn btn-primary rounded-pill mt-3">
          {t("button")}
        </Link>
      </div>
    </div>
  );
}
