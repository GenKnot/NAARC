"use client";

import { Fragment, useRef } from "react";
import clsx from "clsx";
import { useTranslations } from 'next-intl';
// -------- CUSTOM HOOKS -------- //
import useSticky from "hooks/useSticky";
import useNestedDropdown from "hooks/useNestedDropdown";
// -------- CUSTOM COMPONENTS -------- //
import NextLink from "components/reuseable/links/NextLink";
import SocialLinks from "components/reuseable/SocialLinks";
import Language from "../components/language";

// ===================================================================
interface NavbarProps {
  logoAlt?: string;
  stickyBox?: boolean;
  navClassName?: string;
}
// ===================================================================

export default function NavbarNAARC({
  stickyBox = true,
  logoAlt = "logo-dark",
  navClassName = "navbar navbar-expand-lg center-nav transparent navbar-light"
}: NavbarProps) {
  useNestedDropdown();
  const sticky = useSticky(350);
  const navbarRef = useRef<HTMLElement | null>(null);
  const t = useTranslations('nav');

  // dynamically render the logo
  const logo = sticky ? "logo-dark" : logoAlt;
  
  // Determine logo color based on navbar theme
  const isLightNavbar = navClassName.includes('navbar-light');
  const logoColor = sticky ? '#605dba' : (isLightNavbar ? '#605dba' : '#fff');

  const navbarClassName = clsx(sticky ? navClassName.replace("navbar-dark", "navbar-light") : navClassName, {
    "navbar-clone fixed navbar-stick": sticky
  });

  return (
    <Fragment>
      {stickyBox && <div style={{ paddingTop: sticky ? navbarRef.current?.clientHeight : 0 }} />}

      <nav ref={navbarRef} className={navbarClassName}>
        <div className="container flex-lg-row flex-nowrap align-items-center">
          <div className="navbar-brand w-100">
            <NextLink href="/" title={<span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: logoColor }}>NAARC</span>} />
          </div>

          <div id="offcanvas-nav" data-bs-scroll="true" className="navbar-collapse offcanvas offcanvas-nav offcanvas-start">
            <div className="offcanvas-header d-lg-none">
              <h3 className="text-white fs-30 mb-0">NAARC</h3>
              <button
                type="button"
                aria-label="Close"
                data-bs-dismiss="offcanvas"
                className="btn-close btn-close-white ms-auto"
              />
            </div>

            <div className="offcanvas-body ms-lg-auto d-flex flex-column h-100">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <NextLink title={t('home')} href="/" className="nav-link" />
                </li>
                
                <li className="nav-item">
                  <NextLink title={t('about')} href="/about" className="nav-link" />
                </li>

                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                    {t('programs')}
                  </a>
                  <ul className="dropdown-menu">
                    <li className="nav-item">
                      <NextLink title={t('aiTraining')} href="/#programs" className="dropdown-item" />
                    </li>
                    <li className="nav-item">
                      <NextLink title={t('robotics')} href="/#programs" className="dropdown-item" />
                    </li>
                    <li className="nav-item">
                      <NextLink title={t('embodiedIntelligence')} href="/#programs" className="dropdown-item" />
                    </li>
                  </ul>
                </li>

                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                    {t('certifications')}
                  </a>
                  <ul className="dropdown-menu">
                    <li className="nav-item">
                      <NextLink title={t('studentCert')} href="/#certifications" className="dropdown-item" />
                    </li>
                    <li className="nav-item">
                      <NextLink title={t('instructorCert')} href="/#certifications" className="dropdown-item" />
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <NextLink title={t('faq')} href="/#faq" className="nav-link" />
                </li>
              </ul>

              {/* ============= show contact info in the small device sidebar ============= */}
              <div className="offcanvas-footer d-lg-none">
                <div>
                  <NextLink title="info@naarc.ca" className="link-inverse" href="mailto:info@naarc.ca" />
                </div>
              </div>
            </div>
          </div>

          {/* ============= right side header content ============= */}
          <div className="navbar-other w-100 d-flex ms-auto">
            <ul className="navbar-nav flex-row align-items-center ms-auto">
              <Language />
              
              <li className="nav-item d-none d-md-block">
                <NextLink 
                  href="/contact" 
                  className="btn btn-sm btn-primary rounded-pill"
                  title={t('contact')}
                />
              </li>

              <li className="nav-item d-lg-none">
                <button className="hamburger offcanvas-nav-btn" data-bs-toggle="offcanvas" data-bs-target="#offcanvas-nav">
                  <span />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </Fragment>
  );
}
