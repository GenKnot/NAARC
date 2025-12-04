import { Fragment } from "react";
import Navbar from "components/blocks/navbar/navbar-naarc";
import { Hero15 } from "components/blocks/hero";
import { About21, About29 } from "components/blocks/about";
import { Portfolio8, Portfolio10 } from "components/blocks/portfolio";
import { CTA4, CTA9 } from "components/blocks/call-to-action";
import { Testimonial4 } from "components/blocks/testimonial";
import { Facts6 } from "components/blocks/facts";
import { Team6 } from "components/blocks/team";
import { Contact1 } from "components/blocks/contact";
import { FAQ1 } from "components/blocks/faq";
import { Footer4 } from "components/blocks/footer";

export default function Home() {
  return (
    <Fragment>
      <header className="position-absolute w-100">
        <Navbar
          logoAlt="logo-light"
          navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-dark caret-none"
        />
      </header>

      <main className="content-wrapper">
        <Hero15 />

        <section id="about" className="wrapper bg-light">
          <div className="container pt-15 pt-md-17 pb-8 pb-md-10">
            <About21 />
          </div>
        </section>

        <section className="wrapper">
          <div className="container pt-8 pt-md-10 pb-10 pb-md-12">
            <About29 />
          </div>
        </section>

        <section id="programs">
          <Portfolio8 />
        </section>
        
        <CTA4 />

        <section id="certifications" className="wrapper bg-light">
          <div className="container pt-6 pt-md-6 pb-6 pb-md-6">
            <Portfolio10 />
          </div>
        </section>

        <section className="wrapper bg-light">
          <div className="container pt-15 pt-md-17 pb-13 pb-md-15 mb-n15 mb-lg-n18">
            <Facts6 />
          </div>
        </section>

        <CTA9 />

        <section id="testimonials" className="wrapper bg-light">
          <div className="container pt-6 pt-md-6 pb-6 pb-md-6">
            <Testimonial4 />
          </div>
        </section>

        <section id="team" className="wrapper bg-light">
          <div className="container py-6 py-md-8">
            <Team6 />
          </div>
        </section>

        <section id="contact" className="wrapper bg-light">
          <div className="container pt-6 pt-md-6 pb-13 pb-md-15">
            <Contact1 />
          </div>
        </section>

        <section id="faq" className="wrapper bg-light">
          <div className="container pt-6 pt-md-6 pb-13 pb-md-15">
            <FAQ1 />
          </div>
        </section>
      </main>

      <Footer4 />
    </Fragment>
  );
}
