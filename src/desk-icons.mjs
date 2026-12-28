import MoreHorizontal from '@hugeicons/core-free-icons/MoreHorizontalIcon';
import Home01 from '@hugeicons/core-free-icons/Home01Icon';
import User from '@hugeicons/core-free-icons/UserIcon';
import Briefcase01 from '@hugeicons/core-free-icons/Briefcase01Icon';
import Link01 from '@hugeicons/core-free-icons/Link01Icon';
import Folder01 from '@hugeicons/core-free-icons/Folder01Icon';
import Sun01 from '@hugeicons/core-free-icons/Sun01Icon';
import Moon02 from '@hugeicons/core-free-icons/Moon02Icon';
import ArrowRight02 from '@hugeicons/core-free-icons/ArrowRight02Icon';
import Globe02 from '@hugeicons/core-free-icons/Globe02Icon';
import Instagram from '@hugeicons/core-free-icons/InstagramIcon';
import Mortarboard01 from '@hugeicons/core-free-icons/Mortarboard01Icon';
import Telegram from '@hugeicons/core-free-icons/TelegramIcon';
import Download01 from '@hugeicons/core-free-icons/Download01Icon';
import Pause from '@hugeicons/core-free-icons/PauseIcon';
import Play from '@hugeicons/core-free-icons/PlayIcon';
import Menu01 from '@hugeicons/core-free-icons/Menu01Icon';
import Cancel01 from '@hugeicons/core-free-icons/Cancel01Icon';
import ArrowUpRight01 from '@hugeicons/core-free-icons/ArrowUpRight01Icon';
import File01 from '@hugeicons/core-free-icons/File01Icon';
import ArrowLeft02 from '@hugeicons/core-free-icons/ArrowLeft02Icon';
import ArrowDown02 from '@hugeicons/core-free-icons/ArrowDown02Icon';
import Search01 from '@hugeicons/core-free-icons/Search01Icon';
import Idea01 from '@hugeicons/core-free-icons/Idea01Icon';
import Target02 from '@hugeicons/core-free-icons/Target02Icon';
import Mail01 from '@hugeicons/core-free-icons/Mail01Icon';
import ArrowDown01 from '@hugeicons/core-free-icons/ArrowDown01Icon';
import Linkedin01 from '@hugeicons/core-free-icons/Linkedin01Icon';

const icons = {
  desk: Home01,
  about: User,
  experience: Briefcase01,
  link: Link01,
  work: Folder01,
  sun: Sun01,
  moon: Moon02,
  arrow: ArrowRight02,
  globe: Globe02,
  instagram: Instagram,
  scholar: Mortarboard01,
  telegram: Telegram,
  download: Download01,
  pause: Pause,
  play: Play,
  menu: Menu01,
  more: MoreHorizontal,
  close: Cancel01,
  external: ArrowUpRight01,
  file: File01,
  chevron: ArrowDown01,
  linkedin: Linkedin01,
  mail: Mail01,
  back: ArrowLeft02,
  down: ArrowDown02,
  search: Search01,
  idea: Idea01,
  target: Target02,
};

// These point sideways, so right-to-left pages mirror them (see .icon-directional in desk.css).
const directional = new Set(['arrow', 'external', 'back']);

export function icon(key, className = '') {
  const shapes = icons[key].map(([tag, props]) => {
    const attributes = Object.entries(props)
      .filter(([name]) => name !== 'key')
      .map(([name, value]) => {
        const attribute = name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
        return `${attribute}="${value}"`;
      });
    return `<${tag} ${attributes.join(' ')}/>`;
  });
  const classes = [className, directional.has(key) && 'icon-directional'].filter(Boolean).join(' ');
  return `<svg aria-hidden="true" class="${classes}" viewBox="0 0 24 24" fill="none">${shapes.join('')}</svg>`;
}

// Sits in a line of text at the size of the text. Use it instead of characters such as
// U+2197, which phones draw as a coloured emoji.
export const inlineIcon = key => icon(key, 'icon-inline');
