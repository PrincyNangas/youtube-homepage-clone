
import {
  Menu,
  House,
  Clapperboard,
  ChevronDown,
  ChevronRight,
  History,
  ListVideo,
  Clock,
  CircleUserRound,
  Crown,
  Music2,
  Baby,
  FlaskConical,
  Film,
  Radio,
  Gamepad2,
  Podcast,
  BadgeCheck,
  Search,
  Bell,
  Mic,
  Plus,
  MoreHorizontal,
  Play
} from "lucide-react";

const icons = {
  menu: Menu,
  search: Search,
  bell: Bell,
  mic: Mic,
  plus: Plus,
  home: House,
  shorts: Clapperboard,
  user: CircleUserRound,
  more: MoreHorizontal,
  history: History,
  playlists: ListVideo,
  watchLater: Clock,
  premium: Crown,
  music: Music2,
  kids: Baby,
  labs: FlaskConical,
  movies: Film,
  live: Radio,
  gaming: Gamepad2,
  podcasts: Podcast,
  playables: Gamepad2,
  memberships: BadgeCheck,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  profile: CircleUserRound,
  play: Play
};

const Icon = ({ name, size = 24, color = "currentColor" }) => {
  const IconComponent = icons[name];

  if (!IconComponent) {
    return null;
  }

  return <IconComponent size={size} color={color} />;
};

export default Icon;
