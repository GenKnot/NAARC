"use client";

import { useTranslations } from "next-intl";

export default function ContactForm() {
  const t = useTranslations("contactForm");

  return (
    <form className="contact-form needs-validation" method="post">
      <div className="messages"></div>
      <div className="row gx-4">
        <div className="col-md-6">
          <div className="form-floating mb-4">
            <input required type="text" name="name" id="form_name" placeholder="Jane" className="form-control" />
            <label htmlFor="form_name">{t("firstName")}</label>
            <div className="valid-feedback">{t("looksGood")}</div>
            <div className="invalid-feedback">{t("firstNameError")}</div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-4">
            <input required type="text" name="surname" placeholder="Doe" id="form_lastname" className="form-control" />
            <label htmlFor="form_lastname">{t("lastName")}</label>
            <div className="valid-feedback">{t("looksGood")}</div>
            <div className="invalid-feedback">{t("lastNameError")}</div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-4">
            <input
              required
              type="email"
              name="email"
              id="form_email"
              className="form-control"
              placeholder="jane.doe@example.com"
            />
            <label htmlFor="form_email">{t("email")}</label>
            <div className="valid-feedback">{t("looksGood")}</div>
            <div className="invalid-feedback">{t("emailError")}</div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-select-wrapper mb-4">
            <select className="form-select" id="form-select" name="department" required>
              <option disabled value="">
                {t("selectDepartment")}
              </option>
              <option value="Admissions">{t("admissions")}</option>
              <option value="Programs">{t("programs")}</option>
              <option value="Certifications">{t("certifications")}</option>
              <option value="General Inquiry">{t("generalInquiry")}</option>
            </select>

            <div className="valid-feedback">{t("looksGood")}</div>
            <div className="invalid-feedback">{t("departmentError")}</div>
          </div>
        </div>

        <div className="col-12">
          <div className="form-floating mb-4">
            <textarea
              required
              name="message"
              id="form_message"
              className="form-control"
              placeholder={t("messagePlaceholder")}
              style={{ height: 150 }}
            />

            <label htmlFor="form_message">{t("message")}</label>
            <div className="valid-feedback">{t("looksGood")}</div>
            <div className="invalid-feedback">{t("messageError")}</div>
          </div>
        </div>

        <div className="col-12 text-center">
          <input type="submit" value={t("submit")} className="btn btn-primary rounded-pill btn-send mb-3" />
          <p className="text-muted">
            <strong>*</strong> {t("requiredFields")}
          </p>
        </div>
      </div>
    </form>
  );
}
