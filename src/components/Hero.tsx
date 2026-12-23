import type { CSSProperties } from "react";
import { GoogleWordmark } from "./GoogleWordmark";
import { site } from "../data/site";

const companyStyle = (color: string): CSSProperties =>
  ({ "--company-color": color }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero" id="intro" data-sheet="01" data-sheet-name="01 Intro">
      <p className="eyebrow">
        <span>Software engineer</span>
        <span className="status">
          <span className="status-dot" aria-hidden="true"></span>Available · 2027
        </span>
      </p>
      <h1 className="name">Iskander Dauletov</h1>
      <p className="lede">
        Hi! I am a Computer Science student at the University of Waterloo. I have worked at <GoogleWordmark />,{" "}
        <span className="company-link" style={companyStyle("#F97316")}>
          Cimento AI
        </span>
        ,{" "}
        <span className="company-link" style={companyStyle("#2563EB")}>
          DraftAid
        </span>
        ,{" "}
        <span className="company-link company-descartes" style={companyStyle("#134169")}>
          Descartes
        </span>
        ,{" "}
        <span className="company-link company-feroot" style={companyStyle("#420BAE")}>
          Feroot
        </span>
        ,{" "}
        <span className="company-link" style={companyStyle("#00A758")}>
          Manulife
        </span>
        , and{" "}
        <span className="company-link" style={companyStyle("#61B021")}>
          Smartnet
        </span>
        . I am currently seeking full-time opportunities for 2027.\n
        In my free time, I play soccer, run, read, watch movies, TV shows, and anime.
        Fun fact: I used to{" "}
        <a href="https://www.worlddancesport.org/Athletes/Iskander-Dauletov-828afd5a-eb2e-4b7f-b04b-a1d70147e42e#tab=general">
          ballroom dance
        </a>
        .
      </p>
      <div className="hero-actions">
        <a className="btn btn-primary" data-magnetic="" href="#connect">
          Get in touch
        </a>
        <a className="btn btn-ghost" href={site.resume}>
          Résumé
        </a>
      </div>
    </section>
  );
}
