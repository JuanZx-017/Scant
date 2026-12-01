import { ButtonLink } from "../components/ButtonLink";
import { Section } from "./Section";

export function SectionConfiguracionVehiculo() {
    return (
        <Section>
            <h2 className="section__title">Configura el vehiculo de tus sueños</h2>
            <p className="section__subtitle">
                Explora el catálogo de vehículos y accesorios para encontrar lo que buscas.
            </p>
            <div className="section__actions">
                <ButtonLink route="/vehiculos" variant="secondary">
                    Ver vehículos
                </ButtonLink>
                <ButtonLink route="/accesorios" variant="secondary">
                    Ver accesorios
                </ButtonLink>
            </div>
        </Section>
    )
}
