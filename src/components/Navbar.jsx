import CartWidget from "./CartWidget";

const Navbar = () => {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        display: "flex",
        alignItems: "center",
        backgroundColor: "#222",
        color: "#fff",
        padding: "16px 32px",
        zIndex: 1000
      }}
    >

      <div style={{ flex: 1, textAlign: "right" }}>
        <h1 style={{ margin: 0 }}>PudinPlus</h1>
      </div>


      <div style={{ flex: 1, textAlign: "center" }}>
        <ul
          style={{ 
            listStyle: "none",
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            margin: 0,
            padding: 0
          }}
        >
          <li><a href="#" style={{ color: "#fff" }}>Inicio</a></li>
          <li><a href="#" style={{ color: "#fff" }}>Nosotros</a></li>
          <li><a href="#" style={{ color: "#fff" }}>Clientes</a></li>
          <li><a href="#" style={{ color: "#fff" }}>Contacto</a></li>
        </ul>
      </div>

      <div style={{ flex: 1, textAlign: "left" }}>
        <CartWidget />
      </div>
    </nav>
  );
};

export default Navbar;