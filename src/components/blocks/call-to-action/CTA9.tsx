"use client";

import { useTranslations, useLocale } from "next-intl";
import NextLink from "components/reuseable/links/NextLink";

export default function CTA9() {
  const t = useTranslations("cta2");
  const locale = useLocale();

  return (
    <section
      className="wrapper image-wrapper bg-image bg-overlay text-white"
      style={{ backgroundImage: "url(/photos/11111.webp)" }}>
      <div className="container py-14 py-md-17 text-center">
        <div className="row">
          <div className="col-xl-10 col-xxl-8 mx-auto text-center">
            <h2 className="display-4 text-white mt-2 mb-7">
              {t("title")}
            </h2>
            <NextLink title={t("button")} href={`/${locale}/about`} className="btn btn-white rounded-pill mb-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
