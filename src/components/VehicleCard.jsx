import { ArrowRight } from "lucide-react";

const formatoPrecio = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});

export function VehicleCard({ vehiculo, onSelect }) {
    const { marca, modelo, placa, color, precio, tipoCombustion, tipoVehiculo, foto } = vehiculo;

    function handleKeyDown(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(vehiculo);
        }
    }

    return (
        <article
            className="vehicle-card"
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`Ver detalles de ${marca} ${modelo}`}
            onClick={() => onSelect(vehiculo)}
            onKeyDown={handleKeyDown}
        >
            <figure className="vehicle-card__media">
                <img
                    className="vehicle-card__image"
                    src={foto}
                    alt={`${marca} ${modelo}`}
                    loading="lazy"
                />
                <span className="vehicle-card__type">{tipoVehiculo}</span>
            </figure>

            <div className="vehicle-card__body">
                <p className="vehicle-card__brand">{marca}</p>
                <h3 className="vehicle-card__title">{modelo}</h3>

                <ul className="vehicle-card__specs">
                    <li className="vehicle-card__spec">Placa {placa}</li>
                    <li className="vehicle-card__spec">{color}</li>
                    <li className="vehicle-card__spec">{tipoCombustion}</li>
                </ul>

                <div className="vehicle-card__footer">
                    <p className="vehicle-card__price">{formatoPrecio.format(precio)}</p>
                    <span className="vehicle-card__hint">
                        Ver detalles
                        <ArrowRight size={16} aria-hidden="true" />
                    </span>
                </div>
            </div>
        </article>
    );
}
