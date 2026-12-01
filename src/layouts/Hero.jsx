
export function Hero({ title, subtitle, urlImage, children }) {
    return (
        <section className="hero">
            <figure className="hero__background">
                <img src={urlImage} alt="Hero Image" />
            </figure>
            <div className="hero__content">
                <h1 className="hero__title">{title}</h1>
                <p className="hero__subtitle">{subtitle}</p>
                {children}
            </div>
        </section>
    );
}