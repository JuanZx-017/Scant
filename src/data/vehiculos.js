import datos from "./datos.json";

const modelosPorId = new Map(datos.modelos.map((modelo) => [modelo.id, modelo]));
const marcasPorId = new Map(datos.marcas.map((marca) => [marca.id, marca]));
const tiposVehiculoPorId = new Map(
    datos.tipos_vehiculo.map((tipoVehiculo) => [tipoVehiculo.id, tipoVehiculo])
);
const caracteristicasPorId = new Map(
    datos.caracteristicas.map((caracteristica) => [caracteristica.id, caracteristica])
);
const accesoriosPorId = new Map(
    datos.accesorios.map((accesorio) => [accesorio.id, accesorio])
);
const categoriasPorId = new Map(
    datos.categorias.map((categoria) => [categoria.id, categoria])
);

function agruparRelaciones(relaciones, campo) {
    return relaciones.reduce((agrupadas, relacion) => {
        const ids = agrupadas.get(relacion.vehiculo_id) ?? [];
        agrupadas.set(relacion.vehiculo_id, [...ids, relacion[campo]]);
        return agrupadas;
    }, new Map());
}

const caracteristicasPorVehiculo = agruparRelaciones(
    datos.vehiculo_caracteristica,
    "caracteristica_id"
);
const accesoriosPorVehiculo = agruparRelaciones(
    datos.vehiculo_accesorio,
    "accesorio_id"
);

const ordenarAlfabeticamente = (a, b) => a.localeCompare(b, "es");

// Une cada vehiculo con su modelo, marca, tipo de vehiculo, caracteristicas y accesorios.
export const vehiculos = datos.vehiculos.map((vehiculo) => {
    const modelo = modelosPorId.get(vehiculo.modelo_id);
    const marca = modelo ? marcasPorId.get(modelo.marca_id) : undefined;
    const tipoVehiculo = modelo ? tiposVehiculoPorId.get(modelo.tipo_vehiculo_id) : undefined;
    const caracteristicas = (caracteristicasPorVehiculo.get(vehiculo.id) ?? [])
        .map((id) => caracteristicasPorId.get(id))
        .filter(Boolean);
    const accesorios = (accesoriosPorVehiculo.get(vehiculo.id) ?? [])
        .map((id) => accesoriosPorId.get(id))
        .filter(Boolean)
        .map((accesorio) => ({
            ...accesorio,
            categoria: categoriasPorId.get(accesorio.categoria_id)?.nombre ?? "Sin categoría",
        }));

    return {
        ...vehiculo,
        tipoCombustion: vehiculo.tipo_combustion,
        modelo: modelo?.nombre ?? "Modelo no disponible",
        marca: marca?.nombre ?? "Marca no disponible",
        tipoVehiculo: tipoVehiculo?.nombre ?? "Tipo no disponible",
        caracteristicas,
        accesorios,
    };
});

export const marcas = [...new Set(vehiculos.map((vehiculo) => vehiculo.marca))]
    .sort(ordenarAlfabeticamente);

export const tiposVehiculo = [...new Set(vehiculos.map((vehiculo) => vehiculo.tipoVehiculo))]
    .sort(ordenarAlfabeticamente);

export const tiposCombustion = [...new Set(vehiculos.map((vehiculo) => vehiculo.tipoCombustion))]
    .sort(ordenarAlfabeticamente);
