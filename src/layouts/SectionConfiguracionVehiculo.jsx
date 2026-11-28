import { ButtonLink } from "../components/ButtonLink";
import { Section } from "./Section";

export function SectionConfiguracionVehiculo() {
    return (
        <Section>
            <h2 className="section__title">Configura el vehiculo de tus sueños</h2>
            <p className="section__subtitle">
                Explora el catálogo y filtra por marca, modelo, tipo de vehículo y combustión.
            </p>
            <div className="section__actions">
                <ButtonLink route="/vehiculos" variant="secondary">
                    Ver vehículos
                </ButtonLink>
            </div>
        </Section>
    )
}
