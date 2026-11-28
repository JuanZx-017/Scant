import datos from "./datos.json";
import { vehiculos } from "./vehiculos";

const categoriasPorId = new Map(
    datos.categorias.map((categoria) => [categoria.id, categoria])
);
const vehiculosPorId = new Map(vehiculos.map((vehiculo) => [vehiculo.id, vehiculo]));

const compatiblesPorAccesorio = datos.vehiculo_accesorio.reduce((compatibles, relacion) => {
    const ids = compatibles.get(relacion.accesorio_id) ?? [];
    compatibles.set(relacion.accesorio_id, [...ids, relacion.vehiculo_id]);
    return compatibles;
}, new Map());

// Une cada accesorio con su categoria y los vehiculos con los que es compatible.
export const accesorios = datos.accesorios.map((accesorio) => {
    const categoria = categoriasPorId.get(accesorio.categoria_id);
    const vehiculosCompatibles = (compatiblesPorAccesorio.get(accesorio.id) ?? [])
        .map((id) => vehiculosPorId.get(id))
        .filter(Boolean)
        .map((vehiculo) => ({
            id: vehiculo.id,
            nombre: `${vehiculo.marca} ${vehiculo.modelo}`,
            placa: vehiculo.placa,
        }));

    return {
        ...accesorio,
        categoria: categoria?.nombre ?? "Sin categoría",
        vehiculosCompatibles,
    };
});

export const categorias = [...new Set(accesorios.map((accesorio) => accesorio.categoria))]
    .sort((a, b) => a.localeCompare(b, "es"));
