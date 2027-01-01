import boardAtWorkSrcSet from "../assets/board-at-work.jpg?w=320;640&format=webp&withoutEnlargement&as=srcset";
import boardAtWorkFallback from "../assets/board-at-work.jpg?w=640&format=webp&withoutEnlargement&as=metadata";
import boardAtWorkOriginal from "../assets/board-at-work.jpg?as=metadata";
import researchAdapterSrcSet from "../assets/research-adapter.png?w=320;640;960&format=webp&withoutEnlargement&as=srcset";
import researchAdapterFallback from "../assets/research-adapter.png?w=960&format=webp&withoutEnlargement&as=metadata";
import researchAdapterOriginal from "../assets/research-adapter.png?as=metadata";
import compilerSrcSet from "../assets/compiler.jpg?w=320;640&format=webp&withoutEnlargement&as=srcset";
import compilerFallback from "../assets/compiler.jpg?w=640&format=webp&withoutEnlargement&as=metadata";
import compilerOriginal from "../assets/compiler.jpg?as=metadata";
import chessSrcSet from "../assets/chess.jpg?w=320;640&format=webp&withoutEnlargement&as=srcset";
import chessFallback from "../assets/chess.jpg?w=640&format=webp&withoutEnlargement&as=metadata";
import chessOriginal from "../assets/chess.jpg?as=metadata";
import portraitSrcSet from "../assets/portrait.jpg?w=320;640&format=webp&withoutEnlargement&as=srcset";
import portraitFallback from "../assets/portrait.jpg?w=640&format=webp&withoutEnlargement&as=metadata";
import portraitOriginal from "../assets/portrait.jpg?as=metadata";

export type CoverImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

function cover(
  srcSet: string,
  fallback: { src: string },
  original: { width: number; height: number },
): CoverImage {
  return {
    src: fallback.src,
    srcSet,
    width: original.width,
    height: original.height,
  };
}

export const covers = {
  boardAtWork: cover(boardAtWorkSrcSet, boardAtWorkFallback, boardAtWorkOriginal),
  researchAdapter: cover(researchAdapterSrcSet, researchAdapterFallback, researchAdapterOriginal),
  compiler: cover(compilerSrcSet, compilerFallback, compilerOriginal),
  chess: cover(chessSrcSet, chessFallback, chessOriginal),
} as const;

export const portrait = cover(portraitSrcSet, portraitFallback, portraitOriginal);
