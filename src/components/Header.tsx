const Header = () => {
  const navItems = [
    { id: 1, name: "Home", link: "#" },
    { id: 2, name: "Bikes", link: "#" },
    { id: 3, name: "Gear", link: "#" },
    { id: 4, name: "Parts", link: "#" },
    { id: 5, name: "Tires", link: "#" },
    { id: 6, name: "Service-Info", link: "#" },
    { id: 7, name: "Catalogues", link: "#" },
    { id: 8, name: "Contact", link: "#" },
  ];

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid d-flex justify-content-between">
        <a className="navbar-brand" href="#">
          <img src="./img/logo.png" alt="Page logo" />
        </a>
        <div>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <a href={item.link} className="nav-link">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link icon" href="#">
                <i className="fa-solid fa-magnifying-glass"></i>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link icon" href="#">
                <i className="fa-solid fa-bag-shopping"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
