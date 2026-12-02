export default function Navbar({ bagCount }) {
  return (
    <header className="navbar">
      <div className="logo">YOUR<br />BRAND</div>

      <nav className="nav-links">
        <a href="#" className="active">LAPTOPS</a>
        <a href="#">ACCESSORIES</a>
        <a href="#">SELL YOURS</a>
        <a href="#">ABOUT</a>
      </nav>

      <div className="nav-right">
        <a href="#">SEARCH</a>
        <a href="#">BAG ({bagCount})</a>
      </div>
    </header>
  );
}