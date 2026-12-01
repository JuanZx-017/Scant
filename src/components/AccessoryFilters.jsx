export function AccessoryFilters({ categorias, valores, onCambiar, onLimpiar }) {
    const hayFiltrosActivos = Object.values(valores).some((valor) => valor !== "");

    return (
        <div className="accessory-filter">
            <div className="accessory-filter__group">
                <label className="accessory-filter__label" htmlFor="filtro-categoria-accesorio">
                    Categoría
                </label>
                <select
                    className="accessory-filter__select"
                    id="filtro-categoria-accesorio"
                    value={valores.categoria}
                    onChange={(event) => onCambiar("categoria", event.target.value)}
                >
                    <option value="">Todas las categorías</option>
                    {categorias.map((categoria) => (
                        <option key={categoria} value={categoria}>
                            {categoria}
                        </option>
                    ))}
                </select>
            </div>

            <div className="accessory-filter__group">
                <label className="accessory-filter__label" htmlFor="filtro-busqueda-accesorio">
                    Buscar
                </label>
                <input
                    className="accessory-filter__input"
                    id="filtro-busqueda-accesorio"
                    type="search"
                    placeholder="Nombre del accesorio"
                    value={valores.busqueda}
                    onChange={(event) => onCambiar("busqueda", event.target.value)}
                />
            </div>

            <div className="accessory-filter__group">
                <label className="accessory-filter__label" htmlFor="filtro-orden-accesorio">
                    Ordenar por
                </label>
                <select
                    className="accessory-filter__select"
                    id="filtro-orden-accesorio"
                    value={valores.orden}
                    onChange={(event) => onCambiar("orden", event.target.value)}
                >
                    <option value="">Predeterminado</option>
                    <option value="precio-asc">Menor precio</option>
                    <option value="precio-desc">Mayor precio</option>
                    <option value="nombre-asc">Nombre A-Z</option>
                </select>
            </div>

            <button
                className="accessory-filter__reset"
                type="button"
                onClick={onLimpiar}
                disabled={!hayFiltrosActivos}
            >
                Limpiar filtros
            </button>
        </div>
    );
}
