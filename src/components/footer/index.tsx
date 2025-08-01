import Image from 'next/image';
import logonexus from '../../../public/assets/images/logo-nexus.png';

export function Footer(){
    const currentYear = new Date().getFullYear();

    return(
        <footer className="w-full bottom-0">
            <div className="text-center py-4 flex items-center justify-center gap-2 mt-auto">
                <Image src={logonexus} alt="Logo da Nexus" width={25}/>
                <p className="text-[#9E9E9E]"> Desenvolvido por Nexus Jr. © {currentYear}. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}