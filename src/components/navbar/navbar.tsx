'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const [isHomePage, setIsHomePage] = useState(true)

  // Efeito para detectar mudanças de rota
  useEffect(() => {
    setIsHomePage(pathname === '/')
  }, [pathname])

  // Links da navbar
  const navLinks = [
    { label: 'Home', id: 'home', path: '/' },
    { label: 'Clientes', id: 'clients', path: '/#clients' },
    { label: 'Projetos', id: 'projects', path: '/#projects' },
    { label: 'Sobre Mim', id: 'info', path: '/#info' },
    { label: 'Contato', id: 'contact', path: '/#contact' },
  ]

  // Função para scroll suave melhorada
  const handleScrollTo = (id: string) => {
    if (!isHomePage) return
    
    const element = document.getElementById(id)
    if (element) {
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - 120
      const startPosition = window.pageYOffset
      const distance = offsetPosition - startPosition
      const duration = 1200 // Aumentei a duração para mais suavidade
      let start: number | null = null
      // Função de animação para scroll suave
      function smoothScrollAnimation(currentTime: number) {
        if (start === null) start = currentTime
        const timeElapsed = currentTime - start
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration)
        window.scrollTo(0, run)
        if (timeElapsed < duration) requestAnimationFrame(smoothScrollAnimation)
      }

      // Easing function mais suave (cubic)
      function easeInOutCubic(t: number, b: number, c: number, d: number) {
        t /= d / 2
        if (t < 1) return c / 2 * t * t * t + b
        t -= 2
        return c / 2 * (t * t * t + 2) + b
      }

      requestAnimationFrame(smoothScrollAnimation)
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className="bg-[#191919]/95 backdrop-blur-md shadow-lg w-full fixed top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo com hover effect */}
        <Link href="/" className="transition-transform duration-300 hover:scale-105">
          <Image
            src="/assets/images/LogoLightsOn.svg"
            alt="Logo"
            width={123.46}
            height={48}
            className="cursor-pointer"
          />
        </Link>

        {/* Menu Desktop */}
        <ul className="hidden md:flex space-x-8 pr-4">
          {navLinks.map((link, index) => (
            <li key={link.id} className="relative">
              {isHomePage ? (
                <button
                  onClick={() => handleScrollTo(link.id)}
                  className="relative text-white hover:text-yellow-400 transition-all duration-300 font-medium py-2 px-3 rounded hover:bg-white/10 transform hover:scale-105 hover:shadow-lg group"
                >
                  {link.label.toUpperCase()}
                  {/* Linha animada embaixo */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ) : (
                <Link
                  href={link.path}
                  className="relative text-white hover:text-yellow-400 transition-all duration-300 font-medium py-2 px-3 rounded-md hover:bg-white/10 transform hover:scale-105 hover:shadow-lg group"
                >
                  {link.label.toUpperCase()}
                  {/* Linha animada embaixo */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Botão Mobile com animação */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition-all duration-300 transform hover:scale-110"
          aria-label="Toggle menu"
        >
          <div className="relative w-6 h-6">
            <Menu 
              size={24} 
              className={`absolute inset-0 transition-all duration-300 ${
                isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
              }`} 
            />
            <X 
              size={24} 
              className={`absolute inset-0 transition-all duration-300 ${
                isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
              }`} 
            />
          </div>
        </button>
      </div>

      {/* Menu Mobile com animação melhorada */}
      <div className={`md:hidden bg-[#191919]/95 backdrop-blur-md w-full border-t border-gray-700/50 overflow-hidden transition-all duration-500 ease-in-out ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-4 py-6">
          <ul className="flex flex-col space-y-2">
            {navLinks.map((link, index) => (
              <li 
                key={link.id}
                className={`transform transition-all duration-300 ${
                  isMenuOpen 
                    ? 'translate-x-0 opacity-100' 
                    : 'translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {isHomePage ? (
                  <button
                    onClick={() => handleScrollTo(link.id)}
                    className="text-white hover:text-yellow-400 font-medium w-full text-left py-3 px-4 rounded-md hover:bg-white/10 transition-all duration-300 transform hover:translate-x-2"
                  >
                    {link.label.toUpperCase()}
                  </button>
                ) : (
                  <Link
                    href={link.path}
                    className="text-white hover:text-yellow-400 font-medium block py-3 px-4 rounded-md hover:bg-white/10 transition-all duration-300 transform hover:translate-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label.toUpperCase()}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}