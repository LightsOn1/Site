import { Card, CardContent } from "@/components/ui/card";
import { notFound } from "next/navigation";
import { getProjectById } from "@/data/getProjects";
import ReactMarkdown from "react-markdown";
import remarkGfm from 'remark-gfm';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params; // ✅ Aguarda a Promise e desestrutura o id
  const projeto = await getProjectById(id);

  if (!projeto) return notFound();

  const imagemPrincipal = projeto.url || "/assets/images/fallback-project.png";

  return (
    <div className="flex flex-col items-center justify-center gap-6 mt-25 px-4">
      <div className="w-full max-w-2xl flex justify-center">
        <Card className="border-none w-full flex justify-center items-center">
          <CardContent className="p-0 w-full flex justify-center items-center">
            <img
              src={imagemPrincipal}
              alt={projeto.nome}
              className="max-h-[60vh] w-auto rounded-lg object-contain"
            />
          </CardContent>
        </Card>
      </div>

      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-3xl font-bold text-center">{projeto.nome}</h1>

        <div className="text-gray-300 text-lg leading-relaxed mt-6 text-justify">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {projeto.descricao_detalhada || projeto.descricao}
          </ReactMarkdown>
        </div>

        {projeto.clientes && (
          <div className="text-sm text-gray-400 mt-6 border-t border-gray-700 pt-4">
            Cliente: {projeto.clientes.nome}
          </div>
        )}
      </div>
    </div>
  );
}
