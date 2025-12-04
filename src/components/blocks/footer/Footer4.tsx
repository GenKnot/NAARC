"use client";

import { useTranslations } from "next-intl";
import SocialLinks from "components/reuseable/SocialLinks";
import NextLink from "components/reuseable/links/NextLink";

export default function Footer4() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-light">
      <div className="container py-13 py-md-15">
        <div className="row gy-6 gy-lg-0">
          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h3 className="mb-4 text-primary" style={{ fontSize: '2rem', fontWeight: 'bold' }}>NAARC</h3>

              <p className="mb-4">
                {t("copyright")}
              </p>
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h4 className="widget-title mb-3">{t("contactTitle")}</h4>
              <address className="pe-xl-15 pe-xxl-17">
                Montreal, Toronto<br />
                Canada
              </address>
              <NextLink title="info@naarc.ca" href="mailto:info@naarc.ca" className="link-body" />
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h4 className="widget-title mb-3">{t("quickLinksTitle")}</h4>
              <ul className="list-unstyled text-reset mb-0">
                <li>
                  <NextLink title={t("aboutUs")} href="/#about" />
                </li>
                <li>
                  <NextLink title={t("programs")} href="/#programs" />
                </li>
                <li>
                  <NextLink title={t("certifications")} href="/#certifications" />
                </li>
                <li>
                  <NextLink title={t("faq")} href="/#faq" />
                </li>
                <li>
                  <NextLink title={t("contact")} href="/#contact" />
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-12 col-lg-3">
            <div className="widget">
              <h4 className="widget-title mb-3">{t("newsletterTitle")}</h4>
              <p className="mb-5">{t("newsletterDesc")}</p>

              <div className="newsletter-wrapper">
                <div id="mc_embed_signup2">
                  <form
                    method="post"
                    target="_blank"
                    className="validate dark-fields"
                    id="mc-embedded-subscribe-form2"
                    name="mc-embedded-subscribe-form">
                    <div id="mc_embed_signup_scroll2">
                      <div className="mc-field-group input-group form-floating">
                        <input
                          type="email"
                          name="EMAIL"
                          id="mce-EMAIL2"
                          placeholder={t("emailPlaceholder")}
                          className="required email form-control"
                        />

                        <label htmlFor="mce-EMAIL2">{t("emailPlaceholder")}</label>
                        <input
                          value={t("joinButton")}
                          type="submit"
                          name="subscribe"
                          id="mc-embedded-subscribe2"
                          className="btn btn-primary"
                        />
                      </div>

                      <div id="mce-responses2" className="clear">
                        <div className="response" id="mce-error-response2" style={{ display: "none" }} />
                        <div className="response" id="mce-success-response2" style={{ display: "none" }} />
                      </div>

                      <div style={{ position: "absolute", left: "-5000px" }} aria-hidden="true">
                        <input type="text" tabIndex={-1} name="b_ddc180777a163e0f9f66ee014_4b1bcfa0bc" />
                      </div>

                      <div className="clear" />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
