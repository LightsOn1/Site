import { Client } from "@/types/client";
import { supabase } from "@/lib/supabaseClient";

export async function getClient(): Promise<Client[]> {
  try {
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .eq('status', true)  // Filtra apenas clientes ativos
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erro detalhado:', error.message, error.details, error.hint);
      return [];
    }

    return data as Client[];
  } catch (err) {
    console.error('Erro geral:', err);
    return [];
  }
}