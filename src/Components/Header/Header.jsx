import LogoSection from "./LogoSection"
import HeaderActions from "./HeaderActions"
import SearchSection from "./SearchSection"
import "./Header.css";

const Header = () => {
  return (
   <header className="header">
      <LogoSection />
      <SearchSection />
      <HeaderActions />
    </header>
  )
}

export default Header
