import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { contactInfo, socialLinks } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="/escudo-portuguesa.png"
                alt="Portuguesa-RJ"
                className="h-16 w-16 object-contain"
              />
              <div>
                <h3 className="font-bold text-lg">Portuguesa-RJ</h3>
                <p className="text-sm text-gray-400">Desde 1924</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              O Coração de Portugal batendo forte no Brasil há 100 anos. Tradição, paixão e glória esportiva.
            </p>
            <div className="flex space-x-3">
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-green-600 hover:to-red-600 transition-all duration-300 group"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-green-600 hover:to-red-600 transition-all duration-300 group"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-green-600 hover:to-red-600 transition-all duration-300 group"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-green-600 hover:to-red-600 transition-all duration-300 group"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-green-400">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/historia" className="text-gray-400 hover:text-white transition-colors duration-300">
                  História do Clube
                </Link>
              </li>
              <li>
                <Link to="/time" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Elenco
                </Link>
              </li>
              <li>
                <Link to="/noticias" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Notícias
                </Link>
              </li>
              <li>
                <Link to="/seja-socio" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Seja Sócio
                </Link>
              </li>
              <li>
                <Link to="/loja" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Loja Oficial
                </Link>
              </li>
            </ul>
          </div>

          {/* Clube */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-red-400">O Clube</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/estadio" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Estádio Luso-Brasileiro
                </Link>
              </li>
              <li>
                <Link to="/instalacoes" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Instalações
                </Link>
              </li>
              <li>
                <Link to="/escolinhas" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Escolinhas
                </Link>
              </li>
              <li>
                <Link to="/eventos" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Eventos
                </Link>
              </li>
              <li>
                <Link to="/parceiros" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Parceiros
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-green-400">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">{contactInfo.phone}</p>
                  <p className="text-gray-400 text-sm">{contactInfo.landline}</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-400 text-sm break-all">{contactInfo.email}</p>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-400 text-sm">
                  {contactInfo.address}<br />
                  CEP {contactInfo.zipCode}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 Associação Atlética Portuguesa. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacidade" className="text-gray-400 hover:text-white transition-colors duration-300">
                Política de Privacidade
              </Link>
              <Link to="/termos" className="text-gray-400 hover:text-white transition-colors duration-300">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
