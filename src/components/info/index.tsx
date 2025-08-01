import { getAboutMe } from "@/data/getAboutMe";
import { ArrowUpRight } from "lucide-react";

export default async function AboutMeSection() {
  const about = await getAboutMe();

  if (!about) return null;

  const emailProviders = [
    {
      name: "Gmail",
      url: `https://mail.google.com/mail/?view=cm&fs=1&to=lightson.engenharia@gmail.com`,
      icon: "G",
      color: "bg-red-500 hover:bg-red-600",
    },
    {
      name: "Outlook",
      url: `https://outlook.live.com/owa/?path=/mail/action/compose&to=lightson.engenharia@gmail.com`,
      icon: "O",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      name: "Yahoo",
      url: `https://compose.mail.yahoo.com/?to=lightson.engenharia@gmail.com`,
      icon: "Y",
      color: "bg-purple-500 hover:bg-purple-600",
    },
  ];

  return (
    <section id="info" className="w-full overflow-visible bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-10">Sobre mim:</h2>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="w-full max-w-[200px] md:max-w-[300px] aspect-[3/4] bg-neutral-900 rounded-lg flex items-center justify-center">
            <img
              src={about.url}
              alt="Minha foto"
              className="object-cover w-full h-full rounded-md"
            />
          </div>

          <div className="flex flex-col gap-4 text-left">
            <p className="text-lg text-justify">
              {about.bio}
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-4 mt-2 justify-center items-center md:justify-start">
              <a
                target="_blank"
                href={about.youtube}
                className="bg-neutral-800 hover:bg-neutral-900 text-red-700 px-4 py-2 rounded inline-flex items-center gap-1 text-sm font-bold w-full sm:w-auto text-center justify-center"
              >
                YouTube <ArrowUpRight size={16} />
              </a>
              <a
                target="_blank"
                href={about.linkedin}
                className="bg-neutral-800 hover:bg-neutral-900 text-sky-600 px-4 py-2 rounded inline-flex items-center gap-1 text-sm font-bold w-full sm:w-auto text-center justify-center"
              >
                LinkedIn <ArrowUpRight size={16} />
              </a>

              <div className="relative w-full sm:w-auto">
                <button
                  className="bg-neutral-800 hover:bg-neutral-900 text-amber-500 px-4 py-2 rounded inline-flex items-center gap-1 text-sm font-bold peer focus:outline-none w-full sm:w-auto text-center justify-center sm:min-w-[110px] sm:flex-shrink-0"
                >
                  E-mail <ArrowUpRight size={16} />
                </button>

                <div className="absolute invisible opacity-0 peer-hover:visible peer-hover:opacity-100 peer-focus:visible peer-focus:opacity-100 peer-active:visible peer-active:opacity-100 transition-all duration-100 hover:delay-3000 z-10 mt-2 w-48 bg-neutral-800 rounded shadow-lg py-1">
                  <div className="px-4 py-2 text-sm text-white border-b border-neutral-700">
                    Escolha seu provedor:
                  </div>
                  {emailProviders.map((provider) => (
                    <a
                      key={provider.name}
                      href={provider.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block px-4 py-2 text-sm text-white ${provider.color} transition-colors flex items-center gap-2`}
                    >
                      <span className="w-6 h-6 flex items-center justify-center bg-white text-black rounded-full font-bold">
                        {provider.icon}
                      </span>
                      {provider.name}
                    </a>
                  ))}
                  <div className="px-4 py-2 text-xs text-neutral-400 mt-1">
                    Seu e-mail padrão será aberto
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}