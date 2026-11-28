import { Navigation } from "./Navigation";

export function Main({ children }) {
    return (
        <>
            <Navigation />
            <div className="main">
                {children}
            </div>
        </>
    );
}