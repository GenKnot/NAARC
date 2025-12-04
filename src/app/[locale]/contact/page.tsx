import { Fragment } from "react";
import { useTranslations } from "next-intl";
import { Footer4 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-naarc";
import ContactForm from "components/common/ContactForm";
import Breadcrumb from "components/reuseable/Breadcrumb";

export default function Contact() {
  const t = useTranslations();
  
  const breadcrumb = [
    { id: 1, title: t('nav.home'), url: "/" },
    { id: 2, title: t('nav.contact'), url: "#" }
  ];

  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          stickyBox={false}
          logoAlt="logo-dark"
          navClassName="navbar navbar-expand-lg center-nav transparent navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <section
          className="wrapper image-wrapper bg-image bg-overlay bg-overlay-400 text-white"
          style={{ backgroundImage: "url(/img/photos/bg3.jpg)" }}>
          <div className="container pt-17 pb-20 pt-md-19 pb-md-21 text-center">
            <div className="row">
              <div className="col-lg-8 mx-auto">
                <h1 className="display-1 mb-3 text-white">{t('contactPage.title')}</h1>
                <Breadcrumb className="text-white" data={breadcrumb} />
              </div>
            </div>
          </div>
        </section>

        <div className="wrapper bg-light angled upper-end">
          <div className="container pb-11">
            <div className="row mb-14 mb-md-16">
              <div className="col-xl-10 mx-auto mt-n19">
                <div className="card">
                  <div className="row gx-0">
                    <div className="col-lg-6 align-self-stretch">
                      <div className="map map-full rounded-top rounded-lg-start">
                        <iframe
                          allowFullScreen
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d179885.3861788401!2d-73.71879894999999!3d45.5581515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91a541c64b70d%3A0x654e3138211fefef!2sMontreal%2C%20QC%2C%20Canada!5e0!3m2!1sen!2sus!4v1645437305701!5m2!1sen!2sus"
                          style={{ width: "100%", height: "100%", border: 0 }}
                        />
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="p-10 p-md-11 p-lg-14">
                        <div className="d-flex flex-row">
                          <div>
                            <div className="icon text-primary fs-28 me-4 mt-n1">
                              <i className="uil uil-location-pin-alt" />
                            </div>
                          </div>
                          <div className="align-self-start justify-content-start">
                            <h5 className="mb-1">{t('contactPage.addressTitle')}</h5>
                            <address>
                              {t('contactPage.address')}
                            </address>
                          </div>
                        </div>

                        <div className="d-flex flex-row">
                          <div>
                            <div className="icon text-primary fs-28 me-4 mt-n1">
                              <i className="uil uil-envelope" />
                            </div>
                          </div>
                          <div>
                            <h5 className="mb-1">{t('contactPage.emailTitle')}</h5>
                            <p className="mb-0">
                              <a href="mailto:info@naarc.ca" className="link-body">
                                info@naarc.ca
                              </a>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
                <h2 className="display-4 mb-3 text-center">{t('contactPage.formTitle')}</h2>
                <p className="lead text-center mb-10">
                  {t('contactPage.formSubtitle')}
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer4 />
    </Fragment>
  );
}
