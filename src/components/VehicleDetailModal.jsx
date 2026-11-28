import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Car, Check, Fuel, Hash, Palette, X } from "lucide-react";

const formatoPrecio = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});

export function VehicleDetailModal({ vehiculo, onClose }) {
    const closeButtonRef = useRef(null);
    const previousFocusRef = useRef(null);

    useEffect(() => {
        previousFocusRef.current = document.activeElement;
        closeButtonRef.current?.focus();

        const overflowOriginal = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        function handleKeyDown(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = overflowOriginal;
            document.removeEventListener("keydown", handleKeyDown);
            previousFocusRef.current?.focus();
        };
    }, [onClose]);

    if (!vehiculo) {
        return null;
    }

    const {
        marca,
        modelo,
        placa,
        color,
        precio,
        tipoCombustion,
        tipoVehiculo,
        foto,
        caracteristicas = [],
        accesorios = [],
    } = vehiculo;

    return createPortal(
        <div className="vehicle-modal" onClick={onClose}>
            <section
                className="vehicle-modal__dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="vehicle-modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="vehicle-modal__close"
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar detalles del vehículo"
                >
                    <X size={22} aria-hidden="true" />
                </button>

                <figure className="vehicle-modal__media">
                    <img
                        className="vehicle-modal__image"
                        src={foto}
                        alt={`${marca} ${modelo}`}
                    />
                    <span className="vehicle-modal__type">{tipoVehiculo}</span>
                </figure>

                <div className="vehicle-modal__content">
                    <header className="vehicle-modal__header">
                        <p className="vehicle-modal__brand">{marca}</p>
                        <h2 className="vehicle-modal__title" id="vehicle-modal-title">
                            {modelo}
                        </h2>
                        <p className="vehicle-modal__price">{formatoPrecio.format(precio)}</p>
                    </header>

                    <ul className="vehicle-modal__specs">
                        <li className="vehicle-modal__spec">
                            <Hash size={18} aria-hidden="true" />
                            <div>
                                <span>Placa</span>
                                <strong>{placa}</strong>
                            </div>
                        </li>
                        <li className="vehicle-modal__spec">
                            <Palette size={18} aria-hidden="true" />
                            <div>
                                <span>Color</span>
                                <strong>{color}</strong>
                            </div>
                        </li>
                        <li className="vehicle-modal__spec">
                            <Fuel size={18} aria-hidden="true" />
                            <div>
                                <span>Combustión</span>
                                <strong>{tipoCombustion}</strong>
                            </div>
                        </li>
                        <li className="vehicle-modal__spec">
                            <Car size={18} aria-hidden="true" />
                            <div>
                                <span>Tipo de vehículo</span>
                                <strong>{tipoVehiculo}</strong>
                            </div>
                        </li>
                    </ul>

                    {caracteristicas.length > 0 && (
                        <section className="vehicle-modal__section">
                            <h3 className="vehicle-modal__section-title">Características</h3>
                            <ul className="vehicle-modal__features">
                                {caracteristicas.map((caracteristica) => (
                                    <li className="vehicle-modal__feature" key={caracteristica.id}>
                                        <Check size={16} aria-hidden="true" />
                                        <div>
                                            <strong>{caracteristica.nombre}</strong>
                                            <span>{caracteristica.descripcion}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {accesorios.length > 0 && (
                        <section className="vehicle-modal__section">
                            <h3 className="vehicle-modal__section-title">
                                Accesorios incluidos
                            </h3>
                            <ul className="vehicle-modal__accessories">
                                {accesorios.map((accesorio) => (
                                    <li className="vehicle-modal__accessory" key={accesorio.id}>
                                        <span className="vehicle-modal__accessory-name">
                                            {accesorio.nombre}
                                            <small>{accesorio.categoria}</small>
                                        </span>
                                        <span className="vehicle-modal__accessory-price">
                                            {formatoPrecio.format(accesorio.precio)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <footer className="vehicle-modal__footer">
                        <button
                            className="vehicle-modal__cancel"
                            type="button"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>
                    </footer>
                </div>
            </section>
        </div>,
        document.body
    );
}
