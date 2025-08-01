import Image from "next/image";
//import { supabase } from "@/lib/supabaseClient";
import { getClient } from "@/data/getClient";

export default async function ClientSection() {
  const clients = await getClient();

  /*
    if (error) {
      return (
        <section id="clients" className="w-full bg-background mt-20">
          <div className="container mx-auto px-4 text-center py-12">
            <p className="text-red-400">Erro ao carregar clientes.</p>
          </div>
        </section>
      );
    }
      */

  // Caso não haja clientes ativos
  if (!clients || clients.length === 0) {
    return (
      <section id="clients" className="w-full bg-background mt-20">
        <div className="container mx-auto px-4 text-center py-12">
          <p className="text-gray-400">Nenhum cliente disponível no momento.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="clients" className="w-full overflow-hidden bg-background mt-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center mb-20">
          <div className="flex-grow h-px bg-gradient-to-r from-transparent to-neutral-300" />
          <h2 className="mx-6 text-xl md:text-2xl font-semibold text-white uppercase">
            Clientes
          </h2>
          <div className="flex-grow h-px bg-gradient-to-l from-transparent to-neutral-300" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
          {clients.map((client) => {
            const hasImage = client.imagem && client.imagem.trim() !== "";

            return (
              <div
                key={client.id}
                className="flex flex-col items-center bg-neutral-900 p-4 rounded-md shadow-md w-full"
              >
                
                {hasImage ? (
                   <div className="w-20 h-20 rounded-full overflow-hidden mb-2">
                  <Image
                    src={client.imagem}
                    alt={client.nome}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain"
                  />
                  </div>
                ) : (
                  <div className="w-[80px] h-[80px] flex items-center justify-center bg-red-600 text-white rounded-full text-3xl font-bold mb-2">
                    X
                  </div>
                )}

                <span className="text-white font-semibold">{client.nome}</span>
                {client.bio && (
                  <span className="text-neutral-400 text-sm text-center mt-auto">
                    {client.bio}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
