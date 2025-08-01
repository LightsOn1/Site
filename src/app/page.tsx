export const revalidate = 5; 

import AboutMeSection from "@/components/info";
import CarouselComponent from "@/components/carrosel";
import ClientsSection from "@/components/clientsection";
import ContactPage from "@/components/contact/page";
import ProjectionSection from "@/components/projectsection/projects";

export default function Home() {
  return (
    <>
        <CarouselComponent />
        <ClientsSection />
        <ProjectionSection />
        <AboutMeSection />
        <ContactPage />
    </>
  );
}