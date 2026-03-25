import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FileText } from 'lucide-react';

const TermosPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <FileText className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Termos de Uso</h1>
              <p className="text-gray-600">Última atualização: Março de 2026</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Aceitação dos Termos</h2>
                <p className="text-gray-700">
                  Ao acessar e utilizar o site da Associação Atlética Portuguesa do Rio de Janeiro ("Site"), você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concorda com qualquer parte destes termos, não utilize nosso Site.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Uso do Site</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1 Licença de Uso</h3>
                <p className="text-gray-700 mb-4">
                  Concedemos a você uma licença limitada, não exclusiva e não transferível para acessar e usar o Site para fins pessoais e não comerciais.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2 Restrições</h3>
                <p className="text-gray-700 mb-3">Você concorda em NÃO:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Usar o Site para fins ilegais ou não autorizados</li>
                  <li>Tentar obter acesso não autorizado ao Site ou sistemas relacionados</li>
                  <li>Transmitir vírus, malware ou códigos maliciosos</li>
                  <li>Copiar, modificar ou distribuir conteúdo sem autorização</li>
                  <li>Fazer engenharia reversa de qualquer parte do Site</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Cadastro e Conta</h2>
                <p className="text-gray-700 mb-3">
                  Para acessar determinados recursos do Site, você pode precisar criar uma conta. Você é responsável por:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Manter a confidencialidade de suas credenciais de login</li>
                  <li>Todas as atividades que ocorrem em sua conta</li>
                  <li>Notificar-nos imediatamente sobre uso não autorizado</li>
                  <li>Garantir que suas informações estejam sempre atualizadas</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Compras e Pagamentos</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.1 Produtos e Serviços</h3>
                <p className="text-gray-700 mb-4">
                  Todos os produtos e serviços oferecidos estão sujeitos à disponibilidade. Reservamo-nos o direito de limitar quantidades ou descontinuar produtos sem aviso prévio.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.2 Preços</h3>
                <p className="text-gray-700 mb-4">
                  Os preços estão sujeitos a alterações sem aviso prévio. Nos reservamos o direito de modificar ou descontinuar promoções a qualquer momento.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.3 Pagamento</h3>
                <p className="text-gray-700">
                  Ao fazer uma compra, você garante que tem autorização para usar o método de pagamento fornecido. Todas as transações são processadas de forma segura.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Propriedade Intelectual</h2>
                <p className="text-gray-700 mb-3">
                  Todo o conteúdo do Site, incluindo mas não limitado a:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li>Textos, gráficos, logos, ícones</li>
                  <li>Imagens, áudio e vídeo</li>
                  <li>Software e código</li>
                  <li>Marca "Portuguesa-RJ" e escudo do clube</li>
                </ul>
                <p className="text-gray-700">
                  São propriedade exclusiva da Associação Atlética Portuguesa ou de seus licenciadores e estão protegidos por leis de direitos autorais e propriedade intelectual.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Links de Terceiros</h2>
                <p className="text-gray-700">
                  O Site pode conter links para sites de terceiros. Não somos responsáveis pelo conteúdo, políticas de privacidade ou práticas desses sites. Recomendamos que você leia os termos de uso e políticas de privacidade de cada site que visitar.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Isenção de Garantias</h2>
                <p className="text-gray-700">
                  O Site é fornecido "como está" e "conforme disponível", sem garantias de qualquer tipo, expressas ou implícitas. Não garantimos que o Site estará disponível ininterruptamente ou livre de erros.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Limitação de Responsabilidade</h2>
                <p className="text-gray-700">
                  Em nenhuma circunstância a Portuguesa-RJ, seus diretores, funcionários ou agentes serão responsáveis por danos diretos, indiretos, incidentais, consequenciais ou punitivos resultantes do uso ou incapacidade de usar o Site.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Modificações dos Termos</h2>
                <p className="text-gray-700">
                  Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor imediatamente após a publicação no Site. Seu uso contínuo do Site após as alterações constitui aceitação dos novos termos.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Lei Aplicável</h2>
                <p className="text-gray-700">
                  Estes Termos de Uso serão regidos e interpretados de acordo com as leis da República Federativa do Brasil. Qualquer disputa decorrente destes termos será submetida à jurisdição exclusiva dos tribunais do Rio de Janeiro, RJ.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contato</h2>
                <p className="text-gray-700 mb-3">
                  Para dúvidas sobre estes Termos de Uso, entre em contato:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700"><strong>Email:</strong> juridico@aaportuguesario.com.br</p>
                  <p className="text-gray-700"><strong>Telefone:</strong> (21) 2462-3133</p>
                  <p className="text-gray-700"><strong>Endereço:</strong> Rua Haroldo Lobo, 400 - Ilha do Governador - Rio de Janeiro/RJ - CEP 21.932-580</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TermosPage;