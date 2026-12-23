import type { CSSProperties } from "react";
import { experience } from "../data/experience";
import { site } from "../data/site";
import { cx } from "../lib/cx";
import { CompanyMark } from "./CompanyMark";
import { GoogleWordmark } from "./GoogleWordmark";

export function Experience() {
  return (
    <section className="block" id="experience" data-sheet="02" data-sheet-name="02 Experience">
      <header className="block-head">
        <h2 data-reveal="">Experience</h2>
      </header>
      <ol className="jobs">
        {experience.map((role) => (
          <li className="job" key={role.id}>
            <div className="job-top">
              <h3>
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
                  <span className="company-name">
                    {role.wordmark === "google" ? <GoogleWordmark /> : role.company}
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {role.badge && <span className="badge">{role.badge}</span>}
              </h3>
              <p className="job-dates">{role.dates}</p>
            </div>
            <div className="job-detail">
              <div className="job-copy">
                <p className="job-role">{role.role}</p>
                <ul>
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <CompanyMark src={role.logo} scale={role.logoScale} />
            </div>
          </li>
        ))}
      </ol>
      <p className="edu">
        <span className="kicker">Education</span>
        <span>
          {site.education.school} · {site.education.credential} · {site.education.years}
        </span>
      </p>
      <div className="bom">
        <h3>Skills</h3>
        <dl className="materials">
          {site.materials.map((group) => (
            <div key={group.group}>
              <dt>{group.group}</dt>
              <dd>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
