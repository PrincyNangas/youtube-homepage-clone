import {Menu,Search,Bell,Mic,Plus,} from "lucide-react";

const icons = {
  menu: Menu,
  search: Search,
  bell: Bell,
  mic: Mic,
  plus: Plus,
};

const Icon = ({ name, size = 24 }) => {
  const IconComponent = icons[name];

   if (!IconComponent) {
    return null;
  }
  return (
    <>
        <IconComponent size={size} />
    </>
  )
}

export default Icon
