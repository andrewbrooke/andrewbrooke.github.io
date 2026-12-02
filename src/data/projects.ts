import HuntArt from '../components/art/HuntArt.astro';
import KeysArt from '../components/art/KeysArt.astro';
import SortArt from '../components/art/SortArt.astro';

export interface Project {
  name: string;
  /** One line: what it is. */
  summary: string;
  /** Two or three sentences: what it does and what is interesting about it. */
  description: string;
  tags: string[];
  live: string;
  source: string;
  /** Cover drawing for the card; a plain gradient stands in without one. */
  Art?: typeof KeysArt;
}

export const projects: Project[] = [
  {
    name: 'Chordlight',
    summary: 'A browser piano that helps learn riffs and solos, without knowing theory.',
    description:
      'Pick a key or load a chord progression, and every key shows how it fits the chord that is playing. Synthesised piano using Web Audio, MIDI keyboard support, and clips you can save as MIDI or JSON.',
    tags: ['TypeScript', 'three.js', 'Web Audio', 'Web MIDI'],
    live: 'https://andrewbrooke.github.io/chordlight/',
    source: 'https://github.com/andrewbrooke/chordlight',
    Art: KeysArt,
  },
  {
    name: 'pixel-sort',
    summary: 'Pixel-sorting glitch art, in the browser or from the command line.',
    description:
      'Sorts runs of pixels by brightness, hue, saturation or a single channel to smear images into streaks: horizontal, vertical, radial or spoke. The web app runs entirely in the browser, animated GIFs included, so images never leave your machine.',
    tags: ['TypeScript', 'Canvas API', 'Node CLI'],
    live: 'https://pixel-sort-ts.vercel.app',
    source: 'https://github.com/andrewbrooke/pixel-sort-ts',
    Art: SortArt,
  },
  {
    name: 'GW2 Achievement Hunter',
    summary:
      'Which Guild Wars 2 achievements you are closest to, and the shortest path to your next reward.',
    description:
      'Reads your progress from the official GW2 API with your own key, totals your achievement points, and ranks what is left by how close you are and how many players have finished it. Runs entirely in the browser: no server, and the key never leaves your machine except to ArenaNet.',
    tags: ['TypeScript', 'React', 'Tailwind', 'GW2 API'],
    live: 'https://andrewbrooke.github.io/gw2-achievement-hunter/',
    source: 'https://github.com/andrewbrooke/gw2-achievement-hunter',
    Art: HuntArt,
  },
];
