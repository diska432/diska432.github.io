import { covers } from "../data/images";
import { site } from "../data/site";

export function BeyondCode() {
  const portrait = covers.portrait;
  return (
    <section className="block" id="beyond" data-sheet="04" data-sheet-name="04 Beyond">
      <header className="block-head">
        <p className="index">04</p>
        <div>
          <p className="kicker">Off the clock</p>
          <h2 data-reveal="">Beyond the work</h2>
        </div>
      </header>
      <div className="beyond-grid">
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <img
              src={portrait.src}
              srcSet={portrait.srcSet}
              alt="Portrait of Iskander Dauletov."
              sizes="(min-width: 1100px) 256px, 70vw"
              loading="lazy"
              decoding="async"
              width={portrait.width}
              height={portrait.height}
            />
          </div>
          <p className="portrait-cap">Portrait · Almaty</p>
        </div>
        <div>
          <p className="beyond-copy">When I’m not writing software, I’m climbing or at the gym.</p>
          <ul className="now">
            {site.now.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
