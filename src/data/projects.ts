import { covers, type CoverImage } from "./images";

export type Project = {
  id: string;
  order: number;
  title: string;
  summary: string;
  stack: string[];
  url: string;
  cover: CoverImage;
  coverAlt: string;
  coverPosition?: "top";
  treatment: "photo" | "plate";
};

export const projects: Project[] = [
  {
    id: "board-at-work",
    order: 1,
    title: "BoardAtWork",
    summary:
      "A whiteboard plotter that turns an image into marker strokes, driven by an Arduino, steppers, and a timing belt.",
    stack: ["Python", "C++", "Arduino"],
    url: "https://github.com/diska432/Board-At-Work",
    cover: covers.boardAtWork,
    coverAlt:
      "A plotter drawing a portrait in blue marker on a whiteboard, with stepper motors and wiring around the frame.",
    treatment: "photo" as const,
  },
  {
    id: "research-adapter",
    order: 2,
    title: "Research Adapter",
    summary: "A browser extension that turns a research paper into a structured, math-aware summary.",
    stack: ["Python", "FastAPI", "JavaScript"],
    url: "https://github.com/diska432/research-adapter",
    cover: covers.researchAdapter,
    coverAlt:
      "The ResearchAdapter popup open over the paper Attention Is All You Need in Chrome's PDF viewer.",
    coverPosition: "top" as const,
    treatment: "photo" as const,
  },
  {
    id: "c-compiler",
    order: 3,
    title: "C Compiler",
    summary: "A compiler for a subset of C that parses source and emits MIPS assembly.",
    stack: ["C", "MIPS"],
    url: "https://github.com/diska432/C-Compiler",
    cover: covers.compiler,
    coverAlt: "Close-up photograph of a blue printed circuit board.",
    treatment: "plate" as const,
  },
  {
    id: "chess",
    order: 4,
    title: "Chess",
    summary: "A C++ chess program organized around object-oriented design and SOLID principles.",
    stack: ["C++"],
    url: "https://github.com/diska432/cs247-chess",
    cover: covers.chess,
    coverAlt: "A pale king chess piece in front of blurred binary digits.",
    treatment: "plate" as const,
  },
].sort((a, b) => a.order - b.order);
