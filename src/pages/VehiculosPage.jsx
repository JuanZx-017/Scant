import { useCallback, useMemo, useState } from "react";
import { VehicleCard } from "../components/VehicleCard";
import { VehicleDetailModal } from "../components/VehicleDetailModal";
import { VehicleFilters } from "../components/VehicleFilters";
import { marcas, tiposCombustion, tiposVehiculo, vehiculos } from "../data/vehiculos";
import { Main } from "../layouts/Main";
import { Section } from "../layouts/Section";
import { Hero } from "../layouts/Hero";

const filtrosIniciales = {
    marca: "",
    modelo: "",
    tipoVehiculo: "",
    combustion: "",
};

export function VehiculosPage() {
    const [filtros, setFiltros] = useState(filtrosIniciales);
    const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState(null);

    const cerrarDetalle = useCallback(() => {
        setVehiculoSeleccionado(null);
    }, []);

    // Los modelos se reducen segun la marca y el tipo de vehiculo elegidos.
    const modelosDisponibles = useMemo(() => {
        const modelos = vehiculos
            .filter((vehiculo) => !filtros.marca || vehiculo.marca === filtros.marca)
            .filter(
                (vehiculo) =>
                    !filtros.tipoVehiculo ||
                    vehiculo.tipoVehiculo === filtros.tipoVehiculo
            )
            .map((vehiculo) => vehiculo.modelo);

        return [...new Set(modelos)].sort((a, b) => a.localeCompare(b, "es"));
    }, [filtros.marca, filtros.tipoVehiculo]);

    const vehiculosFiltrados = useMemo(() => {
        return vehiculos.filter(
            (vehiculo) =>
                (!filtros.marca || vehiculo.marca === filtros.marca) &&
                (!filtros.modelo || vehiculo.modelo === filtros.modelo) &&
                (!filtros.tipoVehiculo ||
                    vehiculo.tipoVehiculo === filtros.tipoVehiculo) &&
                (!filtros.combustion ||
                    vehiculo.tipoCombustion === filtros.combustion)
        );
    }, [filtros]);

    function cambiarFiltro(campo, valor) {
        setFiltros((filtrosActuales) => ({
            ...filtrosActuales,
            [campo]: valor,
            // Al cambiar marca o tipo, el modelo anterior puede dejar de existir.
            ...(campo === "marca" || campo === "tipoVehiculo" ? { modelo: "" } : {}),
        }));
    }

    function limpiarFiltros() {
        setFiltros(filtrosIniciales);
    }

    return (
        <Main>
            <Hero
                title="Configura el vehiculo de tus sueños"
                subtitle="Obten 20% de descuento en tu primer vehiculo"
                urlImage="/images/divisor_background001.jpg" />


            <Section>
                <div className="vehicle-catalog">
                    <header className="vehicle-catalog__header">
                        <p className="section__subtitle">Catálogo Scant</p>
                        <h1 className="section__title vehicle-catalog__title">
                            Encuentra tu próximo vehículo
                        </h1>
                        <p className="vehicle-catalog__description">
                            Filtra por marca, modelo, tipo de vehículo y tipo de combustión
                            para encontrar la opción que mejor se adapte a ti.
                        </p>
                    </header>

                    <VehicleFilters
                        marcas={marcas}
                        modelos={modelosDisponibles}
                        tiposVehiculo={tiposVehiculo}
                        tiposCombustion={tiposCombustion}
                        valores={filtros}
                        onCambiar={cambiarFiltro}
                        onLimpiar={limpiarFiltros}
                    />

                    <div className="vehicle-catalog__results">
                        <p className="vehicle-catalog__count">
                            {vehiculosFiltrados.length}{" "}
                            {vehiculosFiltrados.length === 1
                                ? "vehículo encontrado"
                                : "vehículos encontrados"}
                        </p>
                    </div>

                    {vehiculosFiltrados.length > 0 ? (
                        <div className="vehicle-grid">
                            {vehiculosFiltrados.map((vehiculo) => (
                                <VehicleCard
                                    key={vehiculo.id}
                                    vehiculo={vehiculo}
                                    onSelect={setVehiculoSeleccionado}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="vehicle-catalog__empty">
                            No hay vehículos que coincidan con los filtros seleccionados.
                        </p>
                    )}
                </div>
            </Section>

            {vehiculoSeleccionado && (
                <VehicleDetailModal
                    vehiculo={vehiculoSeleccionado}
                    onClose={cerrarDetalle}
                />
            )}
        </Main>
    );
}
