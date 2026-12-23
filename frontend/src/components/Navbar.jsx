import { Link } from "react-router"

export default function Navbar() {
    return(
        <nav className="navbar">
            <div className="navbar-links">
                <Link to={"/dinners"} className="navbar-item">Dinners</Link>
                <Link to={"/dinnerplan"} className="navbar-item">Dinner Plan</Link>
            </div>
            <Link to={"/"} className="navbar-logo">Family App</Link>
        </nav>
    )
}