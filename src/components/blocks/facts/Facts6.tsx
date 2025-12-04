"use client";

import { useTranslations } from "next-intl";
import CountUp from "components/reuseable/CountUp";

export default function Facts6() {
  const t = useTranslations("facts");

  const stats = [
    { id: 1, amount: 5000, titleKey: "stat1", icon: "uil-users-alt", color: "btn-primary" },
    { id: 2, amount: 50, titleKey: "stat2", icon: "uil-award", color: "btn-violet" },
    { id: 3, amount: 100, titleKey: "stat3", icon: "uil-building", color: "btn-orange" },
    { id: 4, amount: 20, titleKey: "stat4", icon: "uil-trophy", color: "btn-green" }
  ];

  return (
    <div className="row gx-lg-0 gy-10 align-items-center mb-15 mb-lg-18">
      <div className="col-lg-6 order-lg-2 offset-lg-1">
        <div className="row gx-md-5 gy-5 align-items-center counter-wrapper">
          {stats.map(({ id, icon, titleKey, amount, color }) => (
            <div className="col-md-6" key={id}>
              <div className="card shadow-lg">
                <div className="card-body">
                  <div className="d-flex d-lg-block d-xl-flex flex-row">
                    <div>
                      <div className={`icon btn btn-circle btn-lg ${color} pe-none mx-auto me-4 mb-lg-3 mb-xl-0`}>
                        <i className={`uil ${icon}`} />
                      </div>
                    </div>

                    <div>
                      <h3 className="counter mb-1">
                        <CountUp end={amount} suffix="+" />
                      </h3>
                      <p className="mb-0">{t(titleKey)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-lg-5">
        <h2 className="display-4 mb-3">{t("title")}</h2>
        <p className="lead fs-lg lh-sm">
          {t("subtitle")}
        </p>
        <p className="mb-0">
          {t("description")}
        </p>
      </div>
    </div>
  );
}
