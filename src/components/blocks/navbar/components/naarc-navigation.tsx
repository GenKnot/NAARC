"use client";

import { useTranslations } from 'next-intl';
import NextLink from 'components/reuseable/links/NextLink';

export default function NAARCNavigation() {
  const t = useTranslations('nav');

  return (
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
            <NextLink title="AI Training" href="/programs#ai" className="dropdown-item" />
          </li>
          <li className="nav-item">
            <NextLink title="Robotics" href="/programs#robotics" className="dropdown-item" />
          </li>
          <li className="nav-item">
            <NextLink title="Embodied Intelligence" href="/programs#embodied" className="dropdown-item" />
          </li>
        </ul>
      </li>

      <li className="nav-item dropdown">
        <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
          {t('certifications')}
        </a>
        <ul className="dropdown-menu">
          <li className="nav-item">
            <NextLink title="Student Certifications" href="/certifications#student" className="dropdown-item" />
          </li>
          <li className="nav-item">
            <NextLink title="Instructor Certifications" href="/certifications#instructor" className="dropdown-item" />
          </li>
        </ul>
      </li>

      <li className="nav-item dropdown">
        <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
          {t('competitions')}
        </a>
        <ul className="dropdown-menu">
          <li className="nav-item">
            <NextLink title="FLL" href="/competitions#fll" className="dropdown-item" />
          </li>
          <li className="nav-item">
            <NextLink title="VEX Robotics" href="/competitions#vex" className="dropdown-item" />
          </li>
          <li className="nav-item">
            <NextLink title="RoboCup" href="/competitions#robocup" className="dropdown-item" />
          </li>
          <li className="nav-item">
            <NextLink title="NAEIC" href="/competitions#naeic" className="dropdown-item" />
          </li>
        </ul>
      </li>

      <li className="nav-item">
        <NextLink title={t('contact')} href="/contact" className="nav-link" />
      </li>
    </ul>
  );
}
