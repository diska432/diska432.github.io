import { BeyondCode } from "./components/BeyondCode";
import { Connect } from "./components/Connect";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { TopNav } from "./components/TopNav";

export function App() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <TopNav />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <BeyondCode />
        <Connect />
      </main>
    </>
  );
}
