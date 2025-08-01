import { getProjectsC } from "@/data/getProjectsC";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { CarouselIndicators } from "./client-carrossel/client";

export default async function CarouselComponent() {
  const projects = await getProjectsC();

  if (!projects || projects.length === 0) return null;

  return (
    <section
      id="home"
      className="w-full overflow-hidden bg-background mt-25 flex items-center justify-center"
    >
      <div className="md:mx-4 w-full">
        <div className="md:mx-12">
          <CarouselIndicators totalSlides={projects.length}>
            <Carousel className="w-full" opts={{ loop: true }}>
              <CarouselContent>
                {projects.map((project, index) => (
                  <CarouselItem key={index} className="flex-none w-full">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-1">
                        <Card className="rounded-md p-1">
                          <CardContent className="relative flex flex-col justify-center p-1">
                            <img
                              src={project.url}
                              alt={project.nome}
                              width={280}
                              height={280}
                              className="w-full h-full object-cover rounded-none mx-auto"
                            />
                            <div className="p-1 flex flex-col items-start text-white bg-neutral-900/80 rounded-b-md md:absolute md:bottom-0 md:left-0 md:right-0 md:bg-transparent md:flex-row md:items-center md:justify-between">
                              <div className="md:hidden p-1 flex flex-col items-start text-white bg-neutral-900/80 rounded-b-md">
                                <span className="font-semibold text-sm">
                                  {project.nome}
                                </span>
                                {project.descricao && (
                                  <span className="text-xs mt-1 text-justify mt-2">
                                    {project.descricao}
                                  </span>
                                )}
                                <span>
                                  <span className="text-yellow-300 text-xs">
                                    Cliente:
                                  </span>{" "}
                                  <span className="text-xs">
                                  {project.cliente_id?.nome ||
                                    "Cliente desconhecido"}
                                  </span>
                                </span>
                              </div>
                              {/*
                              <a
                                href={`/project/${project.id}`}
                                className="text-yellow-400 text-sm font-medium inline-flex items-center hover:underline"
                              >
                                Ver mais <ArrowUpRight size={16} className="ml-1" />
                              </a>
                              */}
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="hidden md:block">
                        <div className="flex flex-col gap-2 p-2 h-full">
                          <span className="font-semibold text-xl">
                            {project.nome}
                          </span>
                          <span className="text-lg mt-1 text-justify">
                            {project.descricao}
                          </span>
                          <span>
                            <span className="text-yellow-300 font-semibold">
                              Cliente:
                            </span>{" "}
                            {project.cliente_id?.nome || "Cliente desconhecido"}
                          </span>
                          {/*
                          <div className="h-full flex items-end justify-end">
                            <Link href={`/project/${project.id}`}>
                              <Button variant="secondary" className="text-yellow-300 cursor-pointer">
                                Ver mais
                                <ArrowUpRight />
                              </Button>
                            </Link>
                          </div>
                          */}
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {projects.length > 1 ? (
                <div className="flex gap-4 items-center justify-center mt-4">
                  <CarouselPrevious />
                  <CarouselNext />
                </div>
              ) : (
                <div></div> // ou null
              )}
            </Carousel>
          </CarouselIndicators>
        </div>
      </div>
    </section>
  );
}
