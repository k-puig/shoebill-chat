import "@global/components/navbar/navbar.css";

// The NavBar must be only used when navigating through browser pages
export function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <a href="/" className="logo">
          ShoeBiller
        </a>
      </div>

      <div className="navbar-center">
        <ul className="navbar-hotspots">
          <li>
            <a href="#description-section-home-page">Description</a>
          </li>
          <li>
            <a href="#join-section-home-page">Join</a>
          </li>
          <li>
            <a href="#Contact">Contact</a>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <LoginIcon />
      </div>
    </nav>
  );
}

function LoginIcon() {
  const userLogin = false;
  if (userLogin) {
    return (
      <a href="/profile/:id" className="active-user-pfp">
        User PFP Icon here
      </a>
    );
  }

  return (
    <a href="/login" className="login">
      Login
    </a>
  );
}
