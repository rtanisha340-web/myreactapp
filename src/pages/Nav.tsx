import { Button } from "@mui/material";

import { Link, Outlet, useNavigate } from "react-router-dom";

function Nav() {
  const linkStyle = {
    padding: "14px 20px",
    textDecoration: "none",
    color: "#1f2937",
    fontSize: "16px",
    fontWeight: "500",
    borderRadius: "8px",
    transition: "all 0.3s ease",
  };
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login")
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          backgroundColor: "#f8fafc",
          boxShadow: "2px 0 8px rgba(0,0,0,0.08)",
          padding: "20px",
        }}
      >
        <h2
          style={{
            marginBottom: "30px",
            textAlign: "center",
            color: "#111827",
            fontSize: "20px",
            fontWeight: "600",
          }}
        >
          My App
        </h2>

        <nav style={{ display: "flex", flexDirection: "column"  }}>

          <div style={{ display: "flex", flexDirection: "column", height: "80vh" }}>
            <Link
              to="/studentlist"
              style={linkStyle}
              onMouseEnter={(e: any) => {
                e.target.style.backgroundColor = "#e0f2fe";
                e.target.style.color = "#0284c7";
              }}
              onMouseLeave={(e: any) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#1f2937";
              }}
            >
              Student list
            </Link>

            <Link
              to="/"
              style={linkStyle}
              onMouseEnter={(e: any) => {
                e.target.style.backgroundColor = "#e0f2fe";
                e.target.style.color = "#0284c7";
              }}
              onMouseLeave={(e: any) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#1f2937";
              }}
            >
              Home
            </Link>
              <Link
              to="/addcard"
              style={linkStyle}
              onMouseEnter={(e: any) => {
                e.target.style.backgroundColor = "#e0f2fe";
                e.target.style.color = "#0284c7";
              }}
              onMouseLeave={(e: any) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#1f2937";
              }}
            >
              Add Card
            </Link>
            <Link
              to="/Cardlist"
              style={linkStyle}
              onMouseEnter={(e: any) => {
                e.target.style.backgroundColor = "#e0f2fe";
                e.target.style.color = "#0284c7";
              }}
              onMouseLeave={(e: any) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#1f2937";
              }}
            >
              Card List
            </Link>


          </div>
          <div>
            <Button onClick={handleLogout} style={{ display: "flex", justifyContent: "end" }}>
              Logout
            </Button>
          </div>

        </nav>
      </div>


      {/* Main Content */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#f1f5f9",
          height: "90vh",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}

export default Nav;
