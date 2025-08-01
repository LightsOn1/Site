import { supabase } from '@/lib/supabaseClient'
import { AboutMe } from '@/types/about'

export async function getAboutMe(): Promise<AboutMe | null> {
  const { data, error } = await supabase
    .from('sobre_mim')
    .select('*')
    .limit(1)
    .single()

  if (error) {
    console.error('Erro ao buscar dados do "Sobre mim":', error)
    return null
  }

  return data
}
