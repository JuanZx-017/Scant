import { ArrowRight } from "lucide-react";

const formatoPrecio = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});

export function AccessoryCard({ accesorio, onSelect }) {
    const { nombre, categoria, precio, stock, foto } = accesorio;
    const agotado = stock === 0;

    function handleKeyDown(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(accesorio);
        }
    }

    return (
        <article
            className="accessory-card"
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`Ver detalles de ${nombre}`}
            onClick={() => onSelect(accesorio)}
            onKeyDown={handleKeyDown}
        >
            <figure className="accessory-card__media">
                <img
                    className="accessory-card__image"
                    src={foto}
                    alt={nombre}
                    loading="lazy"
                />
                <span className="accessory-card__category">{categoria}</span>
            </figure>

            <div className="accessory-card__body">
                <h3 className="accessory-card__title">{nombre}</h3>
                <p
                    className={`accessory-card__stock${
                        agotado ? " accessory-card__stock--out" : ""
                    }`}
                >
                    {agotado ? "Agotado" : `Disponible: ${stock} unidades`}
                </p>

                <div className="accessory-card__footer">
                    <p className="accessory-card__price">{formatoPrecio.format(precio)}</p>
                    <span className="accessory-card__hint">
                        Ver detalles
                        <ArrowRight size={16} aria-hidden="true" />
                    </span>
                </div>
            </div>
        </article>
    );
}
