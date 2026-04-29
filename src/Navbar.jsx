
import "./styles.css"
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="leiste">
          <Link to="/">Home</Link>
      <Link to="kontenübersicht">Kontenübersicht</Link>
      <Link to="about">about</Link>
      <Link to= "contact">kontakt</Link>
      <Link to= "bankkonto">bankkonto</Link>
    </div>
  );
}

export default Navbar