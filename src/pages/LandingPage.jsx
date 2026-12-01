import { ClockFading, MapPinPen, TicketPercent } from "lucide-react";
import { BrandList } from "../components/BrandList";
import { ButtonLink } from "../components/ButtonLink";
import { Hero } from "../layouts/Hero";
import { Main } from "../layouts/Main";
import { Section } from "../layouts/Section";
import { SectionDivisor } from "../layouts/SectionDivisor";
import { SectionConfiguracionVehiculo } from "../layouts/SectionConfiguracionVehiculo";

export function LandingPage() {
    const infoList = [
        {
            id: 1,
            title: "encuentranos en cualquier lugar",
            description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur minima vel veritatis a hic fugiat excepturi doloribus. Voluptatem quidem itaque, suscipit, non similique porro delectus odit nam ipsam, officia omnis.",
            icon: <MapPinPen />
        },
        {
            id: 2,
            title: "Precios Accesibles",
            description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur minima vel veritatis a hic fugiat excepturi doloribus. Voluptatem quidem itaque, suscipit, non similique porro delectus odit nam ipsam, officia omnis.",
            icon: <TicketPercent />
        },
        {
            id: 3,
            title: "Modelos de temporada",
            description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur minima vel veritatis a hic fugiat excepturi doloribus. Voluptatem quidem itaque, suscipit, non similique porro delectus odit nam ipsam, officia omnis.",
            icon: <ClockFading />
        },

    ]
    return (

        <Main>
            <Hero
                title="Tu proximo vehiculo comienza aqui"
                subtitle="Obten 20% de descuento en tu primer vehiculo"
                urlImage="/images/hero_background001.jpg"
            >
                <ButtonLink route="/vehiculos" variant="primary">
                    Conducir Ahora
                </ButtonLink>
            </Hero>
            <BrandList />
            <Section>
                <p className="section__subtitle section__subtitle--center">
                    unete a la revolucion
                </p>
                <h2 className="section__title section__title--center">
                    Carasteristicas explusivas para todos nuestros vehiculos a tu alcance
                </h2>
                <div className="info">
                    {infoList.map(({ id, title, description, icon }) => (
                        <div className="info__card" key={id}>
                            <div className="info__icon">
                                {icon}
                            </div>
                            <span className="info__title">{title}</span>
                            <p className="info__description">{description}</p>
                        </div>
                    ))}
                </div>
            </Section>
            <SectionDivisor urlBackground="/images/divisor_background001.jpg" />
            <SectionConfiguracionVehiculo />
        </Main>
    );
}