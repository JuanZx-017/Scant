export function VehicleFilters({
    marcas,
    modelos,
    tiposVehiculo,
    tiposCombustion,
    valores,
    onCambiar,
    onLimpiar,
}) {
    const hayFiltrosActivos = Object.values(valores).some((valor) => valor !== "");

    return (
        <div className="vehicle-filter">
            <div className="vehicle-filter__group">
                <label className="vehicle-filter__label" htmlFor="filtro-marca">
                    Marca
                </label>
                <select
                    className="vehicle-filter__select"
                    id="filtro-marca"
                    value={valores.marca}
                    onChange={(event) => onCambiar("marca", event.target.value)}
                >
                    <option value="">Todas las marcas</option>
                    {marcas.map((marca) => (
                        <option key={marca} value={marca}>
                            {marca}
                        </option>
                    ))}
                </select>
            </div>

            <div className="vehicle-filter__group">
                <label className="vehicle-filter__label" htmlFor="filtro-modelo">
                    Modelo
                </label>
                <select
                    className="vehicle-filter__select"
                    id="filtro-modelo"
                    value={valores.modelo}
                    onChange={(event) => onCambiar("modelo", event.target.value)}
                >
                    <option value="">Todos los modelos</option>
                    {modelos.map((modelo) => (
                        <option key={modelo} value={modelo}>
                            {modelo}
                        </option>
                    ))}
                </select>
            </div>

            <div className="vehicle-filter__group">
                <label className="vehicle-filter__label" htmlFor="filtro-tipo-vehiculo">
                    Tipo de vehículo
                </label>
                <select
                    className="vehicle-filter__select"
                    id="filtro-tipo-vehiculo"
                    value={valores.tipoVehiculo}
                    onChange={(event) => onCambiar("tipoVehiculo", event.target.value)}
                >
                    <option value="">Todos los tipos</option>
                    {tiposVehiculo.map((tipoVehiculo) => (
                        <option key={tipoVehiculo} value={tipoVehiculo}>
                            {tipoVehiculo}
                        </option>
                    ))}
                </select>
            </div>

            <div className="vehicle-filter__group">
                <label className="vehicle-filter__label" htmlFor="filtro-combustion">
                    Combustión
                </label>
                <select
                    className="vehicle-filter__select"
                    id="filtro-combustion"
                    value={valores.combustion}
                    onChange={(event) => onCambiar("combustion", event.target.value)}
                >
                    <option value="">Todas las combustiones</option>
                    {tiposCombustion.map((tipoCombustion) => (
                        <option key={tipoCombustion} value={tipoCombustion}>
                            {tipoCombustion}
                        </option>
                    ))}
                </select>
            </div>

            <button
                className="vehicle-filter__reset"
                type="button"
                onClick={onLimpiar}
                disabled={!hayFiltrosActivos}
            >
                Limpiar filtros
            </button>
        </div>
    );
}
