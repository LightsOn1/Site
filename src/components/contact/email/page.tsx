'use client'
import { useState } from 'react'
import { Send } from 'lucide-react'

export default function SendEmail() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    services: [] as string[],
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json(); // Adicione esta linha

    if (!res.ok) {
      console.error('Erro na API:', {
        status: res.status,
        message: data.message || 'Erro desconhecido',
      });
      alert(`Erro ${res.status}: ${data.message || 'Tente novamente'}`);
      return;
    }

    alert('Mensagem enviada com sucesso!');
    setForm({ name: '', email: '', subject: '', message: '', services: [] });
    
  } catch (error) {
    console.error('Falha na requisição:', error);
    alert('Falha na conexão com o servidor');
  }
};

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block mb-3 text-sm">Nome</label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nome Completo"
            className="w-full px-3 py-1.5 text-sm rounded bg-[#1e1e1e] text-white border border-gray-700"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-3 text-sm">E-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email.exemplo@gmail.com"
            className="w-full px-3 py-1.5 text-sm rounded bg-[#1e1e1e] text-white border border-gray-700"
            required
          />
        </div>

        <div>
          <label htmlFor="subject" className="block mb-3 text-sm">Assunto</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Assunto"
            className="w-full px-3 py-1.5 text-sm rounded bg-[#1e1e1e] text-white border border-gray-700"
            required
          />
        </div>

        <div>
          <label htmlFor="message" className="block mb-3 text-sm">Mensagem</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Mensagem"
            rows={3}
            className="w-full px-3 py-1.5 text-sm rounded bg-[#1e1e1e] text-white border border-gray-700"
            required
          />
        </div>

        {/* <div>
          <label className="block mb-2 text-sm">Serviços</label>
          <div className="flex gap-4">
            {['Option 1', 'Option 2', 'Option 3'].map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.services.includes(option)}
                  onChange={() => handleCheckboxChange(option)}
                  className="accent-blue-500"
                />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </div>
        </div> */}

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 text-sm rounded-md flex items-center gap-2 mt-4"
        >
          Enviar <Send size={16} />
        </button>
      </form>
    </div>
  )
}