import { Link } from "react-router";

export function Navigation() {
    const links = [
        {
            title: "Inicio",
            to: "/"
        },
        {
            title: "Vehiculos",
            to: "/vehiculos"
        },
        {
            title: "Accesorios",
            to: "/accesorios"
        }
    ]
    return (
        <header className="navigation">
            <Link to='/' className="logo">
                <img src="/images/logo.png" />
            </Link>
            <nav className="nav">
                <ul className="nav__list">
                    {links.map(({ title, to }) => (
                        <Link className="nav__link" to={to} key={title}>{title}</Link>
                    ))}
                </ul>
            </nav>
        </header>
    )
}