import React from 'react';
import {
  Instagram,
  Linkedin,
  Globe,
  BookOpen,
  Contact,
  Phone
} from 'lucide-react';
import { GeometricBackground } from './components/GeometricBackground';
import { ProfileHeader } from './components/ProfileHeader';
import { LinkButton } from './components/LinkButton';
import { Footer } from './components/Footer';
import { generateAndDownloadVCard } from './utils/vcard';
import { LinkItem, ProfileData } from './types';

const App: React.FC = () => {
  const profileData: ProfileData = {
    name: "Hamilton Vinícius",
    subtitle: "Treinamentos em IA para Empresas | Gestão de Tráfego | Educação, Tecnologia e Performance | Mentor e Professor de Matemática | Mestre em TRI",
    avatarUrl: "/hamilton.JPG"
  };

  const links: LinkItem[] = [
    {
      id: 'save-contact',
      label: 'Salvar Contato',
      url: '#',
      icon: Contact,
      isSpecial: true,
      action: generateAndDownloadVCard
    },
    {
      id: 'whatsapp',
      label: 'Fale comigo no WhatsApp',
      url: 'https://wa.me/5538991538392',
      icon: Phone,
    },
    {
      id: 'linkedin',
      label: 'Conecte-se no LinkedIn',
      url: 'https://www.linkedin.com/in/hamilton-vinicius/',
      icon: Linkedin,
    },
    {
      id: 'instagram',
      label: 'Siga no Instagram',
      url: 'https://www.instagram.com/hamiltonviniciuss/?r=nametag',
      icon: Instagram,
    },
    {
      id: 'comunidade',
      label: 'Comunidade Mundo do Brother',
      url: 'https://mundodobrother.com.br/',
      icon: Globe,
    },
    {
      id: 'aurea',
      label: 'Áurea Vestibulares',
      url: 'https://www.instagram.com/aureavestibulares/?r=nametag',
      icon: BookOpen,
    }
  ];

  return (
    <div className="min-h-screen w-full bg-brand-black text-white overflow-x-hidden flex flex-col items-center py-12 px-4 md:px-6 relative">

      {/* Background Layer */}
      <GeometricBackground />

      {/* Content Layer */}
      <main className="w-full max-w-2xl flex flex-col items-center z-10">
        <ProfileHeader data={profileData} />

        <div className="w-full flex flex-col gap-5 items-center mt-6">
          {links.map((link, index) => (
            <LinkButton
              key={link.id}
              item={link}
              delay={index * 100} // Staggered animation effect
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;