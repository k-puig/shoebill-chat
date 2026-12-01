export function NavBarRight() {
  return (
    <div className="navbar-right">
      <LoginIcon />
    </div>
  );
}

//TODO: later down the line, we'll need some cookies
//      here to set up login. For now we can assume
//      that this will be false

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
