import "@global/components/navbar/navbar.css";
import { NavBarCenter } from "./components/navbar-center";
import { NavBarLeft } from "./components/navbar-left";
import { NavBarRight } from "./components/navbar-right";

// The NavBar must be only used when navigating through browser pages
export function NavBar() {
  return (
    <nav className="navbar">
      <NavBarLeft />
      <NavBarCenter />
      <NavBarRight />
    </nav>
  );
}
