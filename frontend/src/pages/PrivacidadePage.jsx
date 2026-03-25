import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Shield } from 'lucide-react';

const PrivacidadePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Política de Privacidade</h1>
              <p className="text-gray-600">.última atualização: Março de 2026</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introdução</h2>
                <p className="text-gray-700 mb-4">
                  A Associação Atlética Portuguesa do Rio de Janeiro ("Portuguesa-RJ", "nós" ou "nosso") está comprometida com a proteção da privacidade e segurança dos dados pessoais de nossos sócios, torcedores e visitantes do site.
                </p>
                <p className="text-gray-700">
                  Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Informações que Coletamos</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1 Dados Fornecidos por Você</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li>Nome completo</li>
                  <li>CPF</li>
                  <li>Data de nascimento</li>
                  <li>Endereço de email</li>
                  <li>Número de telefone</li>
                  <li>Endereço residencial</li>
                  <li>Informações de pagamento (cartão de crédito, dados bancários)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2 Dados Coletados Automaticamente</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Endereço IP</li>
                  <li>Tipo de navegador e dispositivo</li>
                  <li>Páginas visitadas e tempo de navegação</li>
                  <li>Cookies e tecnologias similares</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Como Usamos Suas Informações</h2>
                <p className="text-gray-700 mb-3">Utilizamos seus dados pessoais para:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Processar e gerenciar sua associação ao clube</li>
                  <li>Processar pagamentos e transações</li>
                  <li>Enviar comunicações sobre eventos, jogos e novidades</li>
                  <li>Melhorar nossos serviços e experiência do usuário</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                  <li>Prevenir fraudes e garantir segurança</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Compartilhamento de Dados</h2>
                <p className="text-gray-700 mb-3">
                  Não vendemos suas informações pessoais. Podemos compartilhá-las apenas com:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Prestadores de serviços (processamento de pagamentos, hospedagem)</li>
                  <li>Autoridades governamentais quando exigido por lei</li>
                  <li>Parceiros comerciais com seu consentimento explícito</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Seus Direitos</h2>
                <p className="text-gray-700 mb-3">De acordo com a LGPD, você tem direito a:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Confirmar a existência de tratamento de dados</li>
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
                  <li>Solicitar a anonimização, bloqueio ou eliminação de dados</li>
                  <li>Revogar o consentimento</li>
                  <li>Opor-se ao tratamento de dados</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Segurança dos Dados</h2>
                <p className="text-gray-700">
                  Implementamos medidas técnicas e organizacionais apropriadas para proteger seus dados contra acesso não autorizado, perda, destruição ou alteração. Utilizamos criptografia SSL/TLS para proteger dados em trânsito e armazenamos informações sensíveis em servidores seguros.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Retenção de Dados</h2>
                <p className="text-gray-700">
                  Mantemos seus dados pessoais pelo tempo necessário para cumprir as finalidades descritas nesta política, a menos que um período de retenção maior seja exigido ou permitido por lei.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cookies</h2>
                <p className="text-gray-700">
                  Utilizamos cookies para melhorar sua experiência de navegação, analisar o tráfego do site e personalizar conteúdo. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar a funcionalidade do site.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Contato</h2>
                <p className="text-gray-700 mb-3">
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700"><strong>Email:</strong> privacidade@aaportuguesario.com.br</p>
                  <p className="text-gray-700"><strong>Telefone:</strong> (21) 2462-3133</p>
                  <p className="text-gray-700"><strong>Endereço:</strong> Rua Haroldo Lobo, 400 - Ilha do Governador - Rio de Janeiro/RJ - CEP 21.932-580</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Alterações na Política</h2>
                <p className="text-gray-700">
                  Reservamo-nos o direito de atualizar esta Política de Privacidade periodicamente. Recomendamos que você revise esta página regularmente para estar ciente de quaisquer alterações.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacidadePage;