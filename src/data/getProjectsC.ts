import { supabase } from '@/lib/supabaseClient'
import { error } from 'console';


export async function getProjectsC(): Promise<Carrossel[]> {
  try {
    const { data, error } = await supabase
      .from('carrossel')
      .select(`
    *,
    cliente_id (nome)
  `)
      .limit(4)
      .eq('status', true)  // Filtra apenas clientes ativos
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erro detalhado:', error.message, error.details, error.hint)
      return []
    }

    console.log('Dados retornados:', data)
    return data || []
  } catch (err) {
    console.error('Erro geral:', error)
    return []
  }
}