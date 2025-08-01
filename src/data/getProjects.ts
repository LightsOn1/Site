import { supabase } from "@/lib/supabaseClient";

// 🟢 Buscar todos os projetos ativos
export async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from("projetos")
    .select(`
      *,
      clientes:cliente_id (nome)
    `)
    .eq("status", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao buscar projetos:", error.message);
    return []; // ← garante retorno mesmo com erro
  }

  return data ?? []; // ← garante retorno sempre
}

// 🟢 Buscar projeto individual por ID
export async function getProjectById(id: string): Promise<Project | null> {
  const { data, error } = await supabase
    .from("projetos")
    .select(`
      *,
      clientes:cliente_id (nome)
    `)
    .eq("id", id)
    .single();

  if (error || !data) {
    console.error("Erro ao buscar projeto por ID:", error?.message);
    return null; // ← garante retorno mesmo com erro
  }

  return data; // ← garante retorno válido
}
