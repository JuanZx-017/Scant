import { useCallback, useMemo, useState } from "react";
import { AccessoryCard } from "../components/AccessoryCard";
import { AccessoryDetailModal } from "../components/AccessoryDetailModal";
import { AccessoryFilters } from "../components/AccessoryFilters";
import { accesorios, categorias } from "../data/accesorios";
import { Hero } from "../layouts/Hero";
import { Main } from "../layouts/Main";
import { Section } from "../layouts/Section";

const filtrosIniciales = {
    categoria: "",
    busqueda: "",
    orden: "",
};

export function AccesoriosPage() {
    const [filtros, setFiltros] = useState(filtrosIniciales);
    const [accesorioSeleccionado, setAccesorioSeleccionado] = useState(null);

    const cerrarDetalle = useCallback(() => {
        setAccesorioSeleccionado(null);
    }, []);

    const accesoriosFiltrados = useMemo(() => {
        const termino = filtros.busqueda.trim().toLowerCase();

        const resultados = accesorios.filter((accesorio) => {
            const coincideCategoria =
                !filtros.categoria || accesorio.categoria === filtros.categoria;
            const coincideBusqueda =
                !termino || accesorio.nombre.toLowerCase().includes(termino);

            return coincideCategoria && coincideBusqueda;
        });

        if (filtros.orden === "precio-asc") {
            return [...resultados].sort((a, b) => a.precio - b.precio);
        }

        if (filtros.orden === "precio-desc") {
            return [...resultados].sort((a, b) => b.precio - a.precio);
        }

        if (filtros.orden === "nombre-asc") {
            return [...resultados].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
        }

        return resultados;
    }, [filtros]);

    function cambiarFiltro(campo, valor) {
        setFiltros((filtrosActuales) => ({
            ...filtrosActuales,
            [campo]: valor,
        }));
    }

    function limpiarFiltros() {
        setFiltros(filtrosIniciales);
    }

    return (
        <Main>
            <Hero
                title="Equipa tu vehículo"
                subtitle="Accesorios originales para cada aventura"
                urlImage="/images/divisor_background001.jpg"
            />

            <Section>
                <div className="accessory-catalog">
                    <header className="accessory-catalog__header">
                        <p className="section__subtitle">Catálogo Scant</p>
                        <h1 className="section__title accessory-catalog__title">
                            Accesorios para tu vehículo
                        </h1>
                        <p className="accessory-catalog__description">
                            Filtra por categoría o busca por nombre para encontrar el
                            accesorio ideal para tu vehículo.
                        </p>
                    </header>

                    <AccessoryFilters
                        categorias={categorias}
                        valores={filtros}
                        onCambiar={cambiarFiltro}
                        onLimpiar={limpiarFiltros}
                    />

                    <div className="accessory-catalog__results">
                        <p className="accessory-catalog__count">
                            {accesoriosFiltrados.length}{" "}
                            {accesoriosFiltrados.length === 1
                                ? "accesorio encontrado"
                                : "accesorios encontrados"}
                        </p>
                    </div>

                    {accesoriosFiltrados.length > 0 ? (
                        <div className="accessory-grid">
                            {accesoriosFiltrados.map((accesorio) => (
                                <AccessoryCard
                                    key={accesorio.id}
                                    accesorio={accesorio}
                                    onSelect={setAccesorioSeleccionado}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="accessory-catalog__empty">
                            No hay accesorios que coincidan con los filtros seleccionados.
                        </p>
                    )}
                </div>
            </Section>

            {accesorioSeleccionado && (
                <AccessoryDetailModal
                    accesorio={accesorioSeleccionado}
                    onClose={cerrarDetalle}
                />
            )}
        </Main>
    );
}
