import { site } from "../data/site";
import { Icon } from "./Icon";

export function Connect() {
  return (
    <section className="block" id="connect" data-sheet="04" data-sheet-name="04 Connect">
      <header className="block-head">
        <p className="index">04</p>
        <div>
          <p className="kicker">Correspondence</p>
          <h2 data-reveal="">Connect</h2>
        </div>
      </header>
      <p className="lede">{site.availability}.</p>
      <a className="email" href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <div>
        <button className="btn btn-ghost copy" type="button" data-copy={site.email}>
          <span className="icon-swap">
            <Icon name="copy" className="icon icon-copy" />
            <Icon name="check" className="icon icon-check" />
          </span>
          <span data-copy-label="">Copy email</span>
          <span className="sr-only" data-copy-status="" role="status"></span>
        </button>
      </div>
      <ul className="channels">
        <li>
          <span>LinkedIn</span>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer">
            Iskander Dauletov<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={site.links.github} target="_blank" rel="noreferrer">
            diska432<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <span>Résumé</span>
          <a href={site.resume}>PDF</a>
        </li>
      </ul>
    </section>
  );
}
