import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Car, Check, Hash, Package, Tag, X } from "lucide-react";

const formatoPrecio = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});

export function AccessoryDetailModal({ accesorio, onClose }) {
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

    if (!accesorio) {
        return null;
    }

    const {
        id,
        nombre,
        categoria,
        precio,
        stock,
        foto,
        vehiculosCompatibles = [],
    } = accesorio;
    const agotado = stock === 0;

    return createPortal(
        <div className="accessory-modal" onClick={onClose}>
            <section
                className="accessory-modal__dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="accessory-modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="accessory-modal__close"
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar detalles del accesorio"
                >
                    <X size={22} aria-hidden="true" />
                </button>

                <figure className="accessory-modal__media">
                    <img className="accessory-modal__image" src={foto} alt={nombre} />
                    <span className="accessory-modal__category">{categoria}</span>
                </figure>

                <div className="accessory-modal__content">
                    <header className="accessory-modal__header">
                        <p className="accessory-modal__category-label">{categoria}</p>
                        <h2 className="accessory-modal__title" id="accessory-modal-title">
                            {nombre}
                        </h2>
                        <p className="accessory-modal__price">
                            {formatoPrecio.format(precio)}
                        </p>
                    </header>

                    <ul className="accessory-modal__specs">
                        <li className="accessory-modal__spec">
                            <Hash size={18} aria-hidden="true" />
                            <div>
                                <span>Código</span>
                                <strong>ACC-{String(id).padStart(3, "0")}</strong>
                            </div>
                        </li>
                        <li className="accessory-modal__spec">
                            <Tag size={18} aria-hidden="true" />
                            <div>
                                <span>Categoría</span>
                                <strong>{categoria}</strong>
                            </div>
                        </li>
                        <li className="accessory-modal__spec">
                            <Package size={18} aria-hidden="true" />
                            <div>
                                <span>Stock</span>
                                <strong>{stock} unidades</strong>
                            </div>
                        </li>
                        <li className="accessory-modal__spec">
                            <Check size={18} aria-hidden="true" />
                            <div>
                                <span>Disponibilidad</span>
                                <strong>{agotado ? "Agotado" : "Disponible"}</strong>
                            </div>
                        </li>
                    </ul>

                    {vehiculosCompatibles.length > 0 && (
                        <section className="accessory-modal__section">
                            <h3 className="accessory-modal__section-title">
                                Compatible con ({vehiculosCompatibles.length})
                            </h3>
                            <ul className="accessory-modal__compatibility">
                                {vehiculosCompatibles.map((vehiculo) => (
                                    <li
                                        className="accessory-modal__compatibility-item"
                                        key={vehiculo.id}
                                    >
                                        <Car size={16} aria-hidden="true" />
                                        <span>{vehiculo.nombre}</span>
                                        <small>{vehiculo.placa}</small>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <footer className="accessory-modal__footer">
                        <button
                            className="accessory-modal__cancel"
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
