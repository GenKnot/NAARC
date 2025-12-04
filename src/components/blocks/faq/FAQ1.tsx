import { Fragment } from "react";
import { useTranslations } from "next-intl";
import Accordion from "components/reuseable/accordion";
// CUSTOM DATA
import { accordionList1 } from "data/faq";

export default function FAQ1() {
  const t = useTranslations();

  return (
    <Fragment>
      <h2 className="fs-15 text-uppercase text-muted mb-3 text-center">{t('faq.title')}</h2>
      <h3 className="display-4 mb-10 px-lg-12 px-xl-15 text-center">
        {t('faq.subtitle')}
      </h3>

      <div className="accordion-wrapper" id="accordion">
        <div className="row">
          {accordionList1.map((items, i) => (
            <div className="col-md-6" key={i}>
              {items.map((item) => (
                <Accordion 
                  key={item.no} 
                  no={item.no}
                  expand={item.expand}
                  heading={t(item.heading)}
                  body={t(item.body)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Fragment>
  );
}
