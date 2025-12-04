"use client";

import { useTranslations, useLocale } from "next-intl";
import NextLink from "components/reuseable/links/NextLink";

export default function CTA4() {
  const t = useTranslations("cta1");
  const locale = useLocale();

  return (
    <section
      className="wrapper image-wrapper bg-image bg-overlay"
      style={{ backgroundImage: "url(/img/photos/bg1.jpg)" }}>
      <div className="container py-14 py-md-16">
        <div className="row">
          <div className="col-lg-8">
            <h2 className="fs-16 text-uppercase text-white mb-3 text-line">{t("badge")}</h2>
            <h3 className="display-4 mb-5 mb-6 text-white pe-xxl-18">
              {t("title")}
            </h3>

            <NextLink href={`/${locale}/contact`} title={t("button")} className="btn btn-white rounded mb-0 text-nowrap" />
          </div>
        </div>
      </div>
    </section>
  );
}
