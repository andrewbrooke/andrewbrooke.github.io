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
];
