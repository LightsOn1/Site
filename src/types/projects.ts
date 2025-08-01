interface Project {
  id: number
  nome: string
  descricao: string
  descricao_detalhada?: string
  url: string | null
  status: boolean
  cliente_id: number
  clientes: {
    nome: string
  } | null
}