import { Fragment, type CSSProperties } from "react";
import { experience } from "../data/experience";
import { portrait } from "../data/images";
import { site } from "../data/site";
import { cx } from "../lib/cx";
import { GoogleWordmark } from "./GoogleWordmark";

const shortNames: Record<string, string> = {
  descartes: "Descartes",
  feroot: "Feroot",
};

const separator = (index: number) => {
  if (index === experience.length - 1) return "";
  return index === experience.length - 2 ? ", and " : ", ";
};

export function Hero() {
  return (
    <section className="hero" id="intro" data-sheet="01" data-sheet-name="01 Intro">
      <div className="hero-mast">
        <p className="eyebrow hero-role">Software engineer</p>
        <div className="hero-aside">
          <figure className="portrait">
            <img
              src={portrait.src}
              srcSet={portrait.srcSet}
              alt="Iskander Dauletov standing in a LEGO store"
              sizes="(min-width: 720px) 240px, 168px"
              width={portrait.width}
              height={portrait.height}
              decoding="async"
            />
          </figure>
        </div>
        <div className="hero-mast-copy">
          <h1 className="name">Iskander Dauletov</h1>
          <p className="lede">
            Hi! I am a Computer Science student at the University of Waterloo. I have worked at {experience.map((role, index) => (
              <Fragment key={role.id}>
                <a
                  className={cx("company-link", {
                    "company-descartes": role.id === "descartes",
                    "company-feroot": role.id === "feroot",
                  })}
                  href={role.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={role.color ? ({ "--company-color": role.color } as CSSProperties) : undefined}
                >
                  {role.wordmark === "google" ? <GoogleWordmark /> : (shortNames[role.id] ?? role.company)}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {separator(index)}
              </Fragment>
            ))}. I am currently seeking full-time opportunities for 2027.
            <br></br><br></br>In my free time, I play soccer, run, read, watch movies, TV shows, and anime.
            <br></br><br></br>Fun fact: I used to{" "}
            <a href="https://www.worlddancesport.org/Athletes/Iskander-Dauletov-828afd5a-eb2e-4b7f-b04b-a1d70147e42e#tab=general">
              ballroom dance
            </a>
            .
          </p>
          <div className="hero-actions">
            <a className="magnetic" data-magnetic="" href="#connect">
              <span className="btn btn-primary">Get in touch</span>
            </a>
            <a className="btn btn-ghost" href={site.resume}>
              Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
