import datos from "../data/datos.json"

export function BrandList() {
    return (
        <div className="brands">
            {datos.filtros.marcas.map(({ id, nombre, urlImage }) => (
                <figure className="brand" key={id}>
                    <img src={urlImage} alt={`Imagen logo ${nombre}`} />
                </figure>
            ))}
        </div>
    )
}