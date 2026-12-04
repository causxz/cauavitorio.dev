import { CONTACT } from './portfolio'

export type LegalDocType = 'privacy' | 'terms'

export interface LegalSection {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export const LEGAL_METADATA = {
  version: '1.0',
  lastUpdated: 'Dezembro de 2026',
  controller: 'Cauã Vitório',
  email: CONTACT.email,
  location: CONTACT.location,
  storageKey: 'cauavitorio_lgpd_consent_v1',
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: '1. Controlador e Canal de Atendimento ao Titular',
    paragraphs: [
      `Este portfólio é mantido por ${LEGAL_METADATA.controller} (${LEGAL_METADATA.location}), atuando como Controlador dos dados pessoais tratados a partir deste site, em conformidade com a Lei Geral de Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018).`,
      `Para exercer qualquer direito previsto na LGPD, tirar dúvidas ou solicitar a exclusão de seus dados, entre em contato pelo e-mail ${LEGAL_METADATA.email}.`,
    ],
  },
  {
    title: '2. Dados Pessoais Coletados e Armazenamento Local',
    paragraphs: [
      'A coleta de dados pessoais ocorre apenas de forma direta e voluntária quando você preenche e envia o formulário de contato:',
      'Não utilizamos cookies de publicidade, pixels de remarketing ou ferramentas invasivas de rastreamento comportamental.',
    ],
    bullets: [
      'Nome completo ou identificação informada no campo "Seu nome".',
      'Endereço de e-mail informado no campo "Seu email".',
      'Conteúdo da mensagem ou escopo de projeto informado no campo "Sua mensagem".',
      'Registro técnico de comprovação do consentimento (data/hora e versão da política) enviado junto ao formulário.',
      'Armazenamento local essencial (localStorage) no seu navegador exclusivamente para lembrar sua escolha de preferências de privacidade.',
    ],
  },
  {
    title: '3. Finalidade e Bases Legais do Tratamento',
    paragraphs: [
      'Os dados informados no formulário são tratados exclusivamente para responder à sua solicitação de contato, elaborar propostas ou discutir projetos solicitados por você.',
    ],
    bullets: [
      'Consentimento expresso do titular (art. 7º, inciso I, da LGPD), manifestado mediante marcação ativa da caixa de aceite antes do envio do formulário.',
      'Procedimentos preliminares relacionados a contrato do qual seja parte o titular, a pedido do titular dos dados (art. 7º, inciso V, da LGPD).',
    ],
  },
  {
    title: '4. Operadores e Serviços de Terceiros',
    paragraphs: [
      'Seus dados nunca são vendidos ou cedidos a terceiros para fins comerciais. Para o funcionamento técnico do site, utilizamos serviços específicos:',
    ],
    bullets: [
      'Formspree: recebe e encaminha as mensagens enviadas pelo formulário de contato diretamente para a caixa de entrada do controlador.',
      'Google Fonts: carregamento de fontes tipográficas usadas na interface visual do portfólio.',
      'Plataformas externas (WhatsApp, LinkedIn, Instagram, GitHub e projetos hospedados na Vercel): ao clicar nesses links, você é direcionado a ambientes externos sujeitos às respectivas políticas de privacidade.',
    ],
  },
  {
    title: '5. Prazo de Retenção e Segurança',
    paragraphs: [
      'As mensagens recebidas são mantidas apenas pelo tempo necessário para o atendimento da solicitação, eventual relacionamento comercial ou cumprimento de obrigação legal.',
      'Adotamos boas práticas de segurança no transporte dos dados (HTTPS/TLS) e restrição de acesso às informações recebidas.',
    ],
  },
  {
    title: '6. Direitos do Titular dos Dados (Art. 18 da LGPD)',
    paragraphs: [
      'A qualquer momento, você pode solicitar gratuitamente através do e-mail ' +
        LEGAL_METADATA.email +
        ':',
    ],
    bullets: [
      'Confirmação da existência de tratamento e acesso aos dados pessoais.',
      'Correção de dados incompletos, inexatos ou desatualizados.',
      'Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a LGPD.',
      'Portabilidade dos dados e informação sobre entidades públicas ou privadas com as quais houve compartilhamento.',
      'Revogação do consentimento a qualquer momento e eliminação dos dados tratados com base nele.',
    ],
  },
]

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: '1. Objeto e Aceitação',
    paragraphs: [
      'Estes Termos de Uso regulam o acesso e a navegação no portfólio profissional de Cauã Vitório. Ao navegar pelo site ou utilizar o formulário de contato, você concorda com estas condições.',
    ],
  },
  {
    title: '2. Propriedade Intelectual',
    paragraphs: [
      'Todo o código-fonte deste portfólio, layout, textos institucionais, animações e a logomarca de Cauã Vitório são protegidos pelas leis de propriedade intelectual e direitos autorais aplicáveis.',
      'Os projetos exibidos na seção de trabalhos selecionados pertencem aos respectivos clientes ou finalidades acadêmicas descritas e são apresentados exclusivamente para demonstração técnica e visual do portfólio.',
    ],
  },
  {
    title: '3. Uso Adequado do Site e do Formulário de Contato',
    paragraphs: [
      'Você se compromete a utilizar este site de maneira lícita e ética, abstendo-se de:',
    ],
    bullets: [
      'Enviar spam, mensagens automatizadas, conteúdo ofensivo, ilícito ou dados pessoais de terceiros sem autorização.',
      'Tentar explorar vulnerabilidades, realizar engenharia reversa abusiva ou sobrecarregar intencionalmente a infraestrutura do site ou do formulário.',
    ],
  },
  {
    title: '4. Links para Sites e Projetos de Terceiros',
    paragraphs: [
      'Este portfólio contém links para demonstrações online e redes sociais externas. Não controlamos nem nos responsabilizamos pela disponibilidade contínua, conteúdos ou práticas de privacidade mantidas por terceiros após a saída deste domínio.',
    ],
  },
  {
    title: '5. Caráter Informativo e Propostas Comerciais',
    paragraphs: [
      'As descrições de serviços e habilidades têm caráter informativo. Prazos, escopos, valores e condições de prestação de serviço são definidos caso a caso mediante proposta formal ou contrato específico entre as partes.',
    ],
  },
  {
    title: '6. Atualizações e Legislação Aplicável',
    paragraphs: [
      'Estes Termos de Uso e a Política de Privacidade podem ser atualizados para refletir melhorias no site ou alterações legais, mantendo a data e versão vigentes indicadas nos documentos.',
      `Estes termos são regidos pelas leis da República Federativa do Brasil, elegendo-se o foro da comarca de ${LEGAL_METADATA.location}, ressalvado o foro de domicílio do consumidor quando aplicável.`,
    ],
  },
]
