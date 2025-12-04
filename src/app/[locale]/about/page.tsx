import { Fragment } from "react";
import Navbar from "components/blocks/navbar/navbar-naarc";
import { FAQ7 } from "components/blocks/faq";
import { Blog7 } from "components/blocks/blog";
import { Hero27 } from "components/blocks/hero";
import { Facts17 } from "components/blocks/facts";
import { About28 } from "components/blocks/about";
import { Footer4 } from "components/blocks/footer";
import { Process17 } from "components/blocks/process";
import { Pricing10 } from "components/blocks/pricing";
import { Services29 } from "components/blocks/services";
import { Testimonial21 } from "components/blocks/testimonial";

export default function About() {
  return (
    <Fragment>
      <header className="wrapper bg-light">
        <Navbar
          stickyBox={false}
          logoAlt="logo-dark"
          navClassName="navbar navbar-expand-lg center-nav transparent navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <Hero27 />
        
        <section className="wrapper bg-light">
          <div className="container py-14 py-md-16">
            <About28 />
          </div>
        </section>
      </main>

      <Footer4 />
    </Fragment>
  );
}
