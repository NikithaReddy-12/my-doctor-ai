import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">

        <Link className="navbar-brand" to="/">
          My Doctor AI
        </Link>

        <div className="navbar-nav">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/symptoms">
            Symptoms
          </Link>

          <Link className="nav-link" to="/reports">
            Reports
          </Link>

          <Link className="nav-link" to="/ocr">
            OCR
          </Link>

          <Link className="nav-link" to="/chatbot">
            Chatbot
          </Link>

          <Link className="nav-link" to="/doctors">
            Doctors
          </Link>

          <Link className="nav-link" to="/contact">
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
}