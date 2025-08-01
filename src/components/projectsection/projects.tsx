import Link from "next/link";
//import { supabase } from "@/lib/supabaseClient";
import { getProjects } from "@/data/getProjects";


export default async function ProjectsSection() {
  const projects = await getProjects();


  /*
  export default async function ProjectsSection() {
    const { data: projects, error } = await supabase
      .from("projetos")
      .select("*")
      .eq('status', true)  // Filtra apenas projetos ativos
      .order('created_at', { ascending: false });
  
    if (error) {
      return <div>Erro ao carregar projetos.</div>;
    }
  */

  if (!projects || projects.length === 0) {
    return (
      <section id="projects" className="w-full bg-background my-20">
        <div className="container mx-auto px-4 text-center py-12">
          <p className="text-gray-400">Nenhum projeto disponível no momento.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="w-full overflow-hidden bg-background my-20 ">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center mb-20">
          <div className="flex-grow h-px bg-gradient-to-r from-transparent to-neutral-300" />
          <h2 className="mx-6 text-xl md:text-2xl font-semibold text-white uppercase">
            Projetos
          </h2>
          <div className="flex-grow h-px bg-gradient-to-l from-transparent to-neutral-300" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects?.map((project) => (
            <div
              key={project.id}
              className="bg-neutral-900 p-4 rounded-md shadow-md hover:scale-105 transition-transform"
            >
              <img
                src={project.url ?? "/assets/images/fallback-project.png"}
                alt={project.nome}
                className="w-full h-48 object-cover rounded-t-lg mb-4"
              />
              <h3 className="text-lg font-bold text-white">{project.nome}</h3>
              <p className="text-gray-300 mt-2 line-clamp-2">
                {project.descricao}
              </p>
              <Link
                href={`/project/${project.id}`} // Link para a página de detalhes
                className="mt-4 inline-block text-yellow-400 hover:underline"
              >
                Ver detalhes
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}