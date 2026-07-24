import { Link } from "react-router-dom";

function Nav() {
  const token = localStorage.getItem("token");

  return (
    <nav
      style={{
        backgroundColor: "#6d68ef",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "white", margin: 0 }}>Product App</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link style={{ color: "white", textDecoration: "none" }} to="/home">
          Home
        </Link>



        <Link style={{ color: "white", textDecoration: "none" }} to="/add-product">
          Add Product
        </Link>

        {!token ? (
          <>
            <Link style={{ color: "white", textDecoration: "none" }} to="/">
              Register
            </Link>

            <Link style={{ color: "white", textDecoration: "none" }} to="/login">
              Login
            </Link>
          </>
        ) : (
          <Link
            style={{ color: "white", textDecoration: "none" }}
            to="/login"
            onClick={() => localStorage.removeItem("token")}
          >
            Logout
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Nav;