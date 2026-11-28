import { Link } from "react-router"

export function ButtonLink({ route, variant, children }) {
    return (
        <Link to={route} className={`button button--${variant}`}>
            {children}
        </Link>
    );
}