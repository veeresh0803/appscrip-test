import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">LOGO</div>
      <nav>
        <a href="/">SHOP</a>
        <a href="/">SKILLS</a>
        <a href="/">STORIES</a>
        <a href="/">ABOUT</a>
        <a href="/">CONTACT</a>
      </nav>
    </header>
  );
}

export default Header;
