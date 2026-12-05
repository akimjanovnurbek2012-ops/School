import "./Header.css"

const Header = () => {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <img src="/header/header-logo.svg" alt="HeaderLogo" />
          <nav>
            <select>
              <option>Негизги маалымат</option>
            </select>
            <select>
              <option>Аккредитация</option>
            </select>
            <a href="#">Хронология</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
