import SendEmail from "./email/page"
import WhatsAppPage from "./whatsapp/page"

export default function ContactPage() {

  return (
    <section id="contact" className="w-full bg-[#121212] text-white p-2 flex flex-col justify-center mt-30">
      <div className="max-w-7xl mx-auto w-full px-3 md:px-6 py-10">
        <h1 className="text-6xl font-bold mb-12 text-start">Entre em contato</h1>

        <div className="flex flex-col md:flex-row gap-4 items-start w-full">
          <div className="w-full md: w-1/2">
            <SendEmail />
          </div>
          
          <div className="hidden md:block w-px bg-gray-600 self-stretch mx-2"></div>          
          {/* Linha horizontal para mobile */}
        <div className="md:hidden w-full h-px bg-gray-600 my-6"></div>
          <div className="w-full md: w-1/2">
            <WhatsAppPage />
          </div>
        </div>
        
        
      </div>
    </section>
  )
}