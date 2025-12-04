"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function About29() {
  const t = useTranslations("about29");
  const locale = useLocale();

  return (
    <div className="row gx-md-8 gx-xl-12 gy-6 align-items-center">
      <div className="col-md-8 col-lg-6 order-lg-2 position-relative">
        <figure className="rounded">
          <img src="/img/photos/Rectangle-9.jpg" srcSet="/img/photos/Rectangle-9.jpg 2x" alt="NAARC" />
        </figure>
      </div>

      <div className="col-lg-6">
        <h2 className="display-3 mb-3">
          {t("title")}
        </h2>

        <p className="lead fs-lg">
          {t("lead")}
        </p>

        <p>
          {t("paragraph1")}
        </p>

        <p>
          {t("paragraph2")}
        </p>

        <Link href={`/${locale}/about`} className="btn btn-primary rounded-pill mt-2">
          {t("button")}
        </Link>
      </div>
    </div>
  );
}
