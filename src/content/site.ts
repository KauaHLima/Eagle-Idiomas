import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Representa um campo cujo conteúdo depende de confirmação explícita do cliente.
 * Enquanto `needsConfirmation` for `true`, o valor provisório permanece visível
 * para revisão e nunca simula números, preços, horários ou depoimentos reais.
 */
export interface ConfirmableField<T = string> {
  readonly value: T;
  readonly needsConfirmation: boolean;
  readonly confirmationNote?: string;
}

export type ModalitySlug = "presencial" | "online";
export type FrequencySlug = "1x" | "2x";
export type LanguageSlug = "ingles" | "espanhol";

export type NavSectionId =
  | "aulas"
  | "a-escola"
  | "como-comecar"
  | "localizacao";

export interface FooterLinkItem {
  readonly label: string;
  readonly href: `#${string}`;
}

export interface NavItem {
  readonly id: NavSectionId;
  readonly label: string;
  readonly href: `#${NavSectionId}`;
}

export interface InsideClassMedia {
  readonly kind: "image" | "video";
  readonly src: string;
  readonly posterSrc?: string;
  readonly altOrCaption: string;
}

export interface InsideClassStage {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly visualStatement: string;
  /** Rótulo técnico em fonte monoespaçada carregando duração estimada da etapa */
  readonly durationInfo: ConfirmableField<string>;
  readonly description: ConfirmableField<string>;
  readonly practicalExample: ConfirmableField<string>;
}

export interface SelectorOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

export interface AudienceItem {
  readonly id: string;
  readonly label: string;
  readonly detail: ConfirmableField<string>;
}

export interface ClassCombination {
  readonly id: `${ModalitySlug}-${FrequencySlug}`;
  readonly format: ModalitySlug;
  readonly frequency: FrequencySlug;
  readonly howItWorks: string;
  readonly operationalDetail: ConfirmableField<string>;
  readonly whoItIsFor: string;
  /**
   * [CONFIRMAR] Exibido SOMENTE quando `needsConfirmation === false` e `value` possui preço real.
   * Caso contrário, a interface exibe obrigatoriamente "Consulte valores no WhatsApp".
   */
  readonly price: ConfirmableField<string | null>;
}

export type GalleryPaletteTone = "azul-eagle" | "papel" | "azul-escuro" | "tinta";

export interface GalleryItem {
  readonly id: string;
  readonly index: string;
  /** Caminho da foto real (ex.: "/images/sala-de-aula.webp"); `null` renderiza bloco da paleta. */
  readonly photoSrc: string | null;
  /** Dimensões definidas (proporção vertical 4:5) para zero salto de layout no next/image */
  readonly width: number;
  readonly height: number;
  /** Texto alternativo real descritivo da cena */
  readonly alt: string;
  /** Tema curto do card */
  readonly title: string;
  /** Legenda curta exibida abaixo da imagem */
  readonly caption: string;
  /** Legenda exibida no bloco da paleta enquanto a foto real não existir */
  readonly placeholderLegend: string;
  readonly paletteTone: GalleryPaletteTone;
}

export type TestimonialVerificationSource =
  | {
      readonly kind: "google";
      /** Link público ou identificação real da avaliação no Perfil da Empresa no Google */
      readonly sourceRecord: string;
    }
  | {
      readonly kind: "written-authorization";
      /** Identificação do termo de autorização por escrito arquivado pela escola */
      readonly sourceRecord: string;
    };

/**
 * AVISO AO DESENVOLVEDOR:
 * - Depoimentos de menores exigem autorização expressa dos responsáveis legais.
 * - NUNCA invente depoimentos, nomes, estrelas ou períodos cursados.
 * - `verificationSource` só deve ser preenchido quando existir avaliação real no Google
 *   ou autorização por escrito arquivada; caso contrário mantenha `null` (sem selo "Verificado").
 */
export interface TestimonialItem {
  readonly id: string;
  readonly stars: 1 | 2 | 3 | 4 | 5;
  readonly text: string;
  readonly studentName: string;
  readonly initials?: string;
  /** Quando o aluno cursou ou desde quando estuda na escola */
  readonly studiedPeriod: string;
  readonly verificationSource: TestimonialVerificationSource | null;
}

export interface StartStep {
  readonly number: string;
  readonly title: string;
  /** Uma única frase objetiva descrevendo o passo */
  readonly sentence: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  /** Resposta provisória sem inventar valores nem prazos, sinalizada com [CONFIRMAR] */
  readonly answer: ConfirmableField<string>;
}

const WHATSAPP_BASE_HREF = "https://wa.me/5543999093399";
const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Eagle Idiomas e gostaria de falar sobre aulas ou agendar uma aula experimental.";

export const siteContent = {
  seo: {
    // [CONFIRMAR] Substituir siteUrl pelo domínio oficial publicado na Vercel (sem barra no final)
    siteUrl: "https://eagleidiomas.com.br",
    title: "Eagle Idiomas em Londrina | Inglês Presencial e Online",
    description:
      "Escola de idiomas em Londrina-PR há mais de 25 anos. Aulas de inglês presenciais na Av. Santos Dumont, 351 e online, 1 ou 2 vezes por semana.",
    locale: "pt_BR",
    ogImageSrc: "/brand/eagle-logo-full.png",
    ogImageWidth: 596,
    ogImageHeight: 335,
    ogImageAlt: "Logotipo da escola Eagle Idiomas em Londrina-PR",
    // [CONFIRMAR] Domínio definitivo de produção para tag canonical e Open Graph
    canonicalUrl: {
      value: "https://eagleidiomas.com.br [CONFIRMAR domínio oficial]",
      needsConfirmation: true,
      confirmationNote: "Substituir siteUrl pela URL final após apontamento de DNS na Vercel.",
    } satisfies ConfirmableField,
  },

  brand: {
    name: "Eagle Idiomas",
    giantFooterWordmark: "EAGLE IDIOMAS",
    yearsOfHistory: 25,
    historyBadge: "Mais de 25 anos em Londrina",
    coreLanguage: "Inglês",
    // [CONFIRMAR] O logotipo completo histórico traz "Inglês & Espanhol", mas a bio atual destaca Inglês.
    spanishOffer: {
      value: "[CONFIRMAR: Informar se há turmas ativas ou aulas particulares de Espanhol neste semestre]",
      needsConfirmation: true,
      confirmationNote:
        "O logotipo enviado exibe 'Inglês & Espanhol'; confirmar se Espanhol entra nos filtros ativos.",
    } satisfies ConfirmableField,
    // [CONFIRMAR] Ano exato de fundação caso a escola deseje exibir "Desde XXXX"
    foundedYear: {
      value: "[CONFIRMAR: Ano exato de fundação — +25 anos confirmados]",
      needsConfirmation: true,
    } satisfies ConfirmableField,
    // [CONFIRMAR] Razão social e CNPJ para transparência no rodapé institucional
    legalRegistration: {
      value: "[CONFIRMAR: Razão Social e CNPJ da unidade Londrina]",
      needsConfirmation: true,
    } satisfies ConfirmableField,
    assets: {
      /**
       * ATENÇÃO À RESOLUÇÃO DOS ARQUIVOS EM /public/brand:
       * - eagle-symbol.png: 150x150 px (fundo branco opaco). Seguro até ~50x50 px CSS em telas Retina; NÃO ampliar.
       * - eagle-logo-full.png: 596x335 px (fundo branco opaco, vertical). NÃO esticar em banners grandes/rodapé gigante.
       */
      symbolSrc: "/brand/eagle-symbol.png",
      symbolNativeWidth: 150,
      symbolNativeHeight: 150,
      fullLogoSrc: "/brand/eagle-logo-full.png",
      fullLogoNativeWidth: 596,
      fullLogoNativeHeight: 335,
    },
  },

  contact: {
    address: {
      street: "Avenida Santos Dumont, 351",
      // [CONFIRMAR] Bairro comercial/residencial preferido pela escola na comunicação local
      neighborhood: {
        value: "[CONFIRMAR: Bairro — região Av. Santos Dumont, Londrina-PR]",
        needsConfirmation: true,
      } satisfies ConfirmableField,
      city: "Londrina",
      state: "PR",
      postalCode: "86039-090",
      fullLabel: "Avenida Santos Dumont, 351, Londrina-PR, CEP 86039-090",
    },
    whatsapp: {
      /**
       * [CONFIRMAR] Atenção à divergência de 1 dígito nos dados originais:
       * - Texto enviado no briefing: (43) 99909-3339 (final 3339)
       * - Link oficial wa.me e bio do Instagram: 5543999093399 (final 3399)
       */
      display: "(43) 99909-3339",
      displayAuditNote: {
        value:
          "[CONFIRMAR DÍGITO FINAL: texto '(43) 99909-3339' vs. link oficial 'wa.me/5543999093399']",
        needsConfirmation: true,
        confirmationNote:
          "Confirmar com a secretaria se o número correto termina em 3339 ou 3399 antes do lançamento.",
      } satisfies ConfirmableField,
      baseHref: WHATSAPP_BASE_HREF,
      e164Phone: "+5543999093399",
      defaultHref: buildWhatsAppUrl(WHATSAPP_BASE_HREF, DEFAULT_WHATSAPP_MESSAGE),
      menuHref: buildWhatsAppUrl(
        WHATSAPP_BASE_HREF,
        "Olá! Vim pelo menu do site da Eagle Idiomas e gostaria de informações sobre as aulas.",
      ),
      floatingHref: buildWhatsAppUrl(
        WHATSAPP_BASE_HREF,
        "Olá! Estou no site da Eagle Idiomas e gostaria de falar com a secretaria.",
      ),
      footerHref: buildWhatsAppUrl(
        WHATSAPP_BASE_HREF,
        "Olá! Vim pelo site da Eagle Idiomas e gostaria de atendimento sobre cursos em Londrina ou online.",
      ),
      experimentalClassHref: buildWhatsAppUrl(
        WHATSAPP_BASE_HREF,
        "Olá! Vim pelo site da Eagle Idiomas e gostaria de agendar uma aula experimental.",
      ),
    },
    instagram: {
      handle: "@eagleidiomaslondrina",
      href: "https://www.instagram.com/eagleidiomaslondrina/",
    },
    // [CONFIRMAR] Nunca inventar horários de secretaria ou de funcionamento
    openingHours: {
      value: "[CONFIRMAR: Dias e horários reais de atendimento presencial e pelo WhatsApp]",
      needsConfirmation: true,
    } satisfies ConfirmableField,
  },

  navigation: {
    items: [
      { id: "aulas", label: "Aulas", href: "#aulas" },
      { id: "a-escola", label: "A escola", href: "#a-escola" },
      { id: "como-comecar", label: "Como começar", href: "#como-comecar" },
      { id: "localizacao", label: "Localização", href: "#localizacao" },
    ] satisfies readonly NavItem[],
    ctaLabel: "Falar no WhatsApp",
    floatingWhatsappAriaLabel:
      "Falar com a Eagle Idiomas no WhatsApp (abre conversa em nova aba)",
    floatingWhatsappVisibleLabel: "WhatsApp",
  },

  hero: {
    headline: "Especialistas no ensino de inglês há mais de 25\u00A0anos.",
    facts: [
      "Há mais de 25 anos em Londrina",
      "Presencial e online",
      "Matrículas abertas",
    ] as const,
    subheadline:
      "Aulas presenciais em Londrina e online, 1 ou 2 vezes por semana.",
    primaryCtaLabel: "Agendar aula experimental",
    secondaryCtaLabel: "Ver como são as aulas",
    secondaryCtaHref: "#como-sao-as-aulas",
    visual: {
      /**
       * Quando a foto autoral da escola chegar (ex.: "/images/escola-fachada.webp"),
       * preencha `realPhotoSrc` e revise `realPhotoAlt`. Enquanto `null`, exibe
       * o placeholder estrutural da paleta com legenda honesta (zero foto de banco).
       */
      realPhotoSrc: null as string | null,
      realPhotoAlt:
        "Fachada e ambiente de aula da Eagle Idiomas na Avenida Santos Dumont, 351, em Londrina",
      placeholderBadge: "Acervo fotográfico em preparação",
      placeholderTitle: "Unidade Avenida Santos Dumont, 351",
      caption:
        "Espaço reservado para foto real da unidade em Londrina-PR (CEP 86039-090), sem uso de banco de imagens.",
    },
  },

  insideClassSection: {
    eyebrow: "Aula por dentro",
    heading: "O que acontece do início ao fim de cada encontro.",
    intro:
      "Sem fórmulas misteriosas: cada aula combina fala, estrutura em uso, escuta e continuidade para a semana seguinte.",
    // [CONFIRMAR] Duração total de uma aula regular (ex.: 50 min, 60 min ou 90 min)
    totalDurationInfo: {
      value: "DURAÇÃO TOTAL: [CONFIRMAR · ex.: 60 min]",
      needsConfirmation: true,
    } satisfies ConfirmableField,
    confirmationBanner:
      "[CONFIRMAR ETAPAS E TEMPOS: Estrutura base sujeita à validação pedagógica da coordenação da Eagle Idiomas]",
    /**
     * Quando existir foto ou vídeo real gravado em aula na Eagle Idiomas,
     * preencha `realMedia` (ex.: { kind: "image", src: "/images/aula-real.webp", altOrCaption: "..." }).
     * Enquanto `null`, apenas tipografia e estrutura arquitetônica compõem o visual (zero ilustração genérica).
     */
    realMedia: null as InsideClassMedia | null,
    stages: [
      {
        id: "etapa-conversacao",
        number: "01",
        title: "Conversação de abertura",
        visualStatement: "Começar a aula falando sobre a própria semana.",
        // [CONFIRMAR] Tempo médio dedicado à abertura e conversação
        durationInfo: {
          value: "BLOCO 01 · ~15 MIN [CONFIRMAR]",
          needsConfirmation: true,
        },
        description: {
          value:
            "A aula começa em inglês a partir de assuntos reais da rotina dos alunos, retomando o que já foi visto sem pressão.",
          needsConfirmation: true,
        },
        practicalExample: {
          value:
            "[CONFIRMAR exemplo real usado pelos professores na abertura da aula presencial e online]",
          needsConfirmation: true,
        },
      },
      {
        id: "etapa-gramatica-contexto",
        number: "02",
        title: "Gramática e vocabulário em contexto",
        visualStatement: "Estrutura aprendida dentro da frase útil.",
        durationInfo: {
          value: "BLOCO 02 · ~20 MIN [CONFIRMAR]",
          needsConfirmation: true,
        },
        description: {
          value:
            "Em vez de decorar regras soltas, o novo conteúdo entra aplicado em situações de trabalho, viagem ou conversa cotidiana.",
          needsConfirmation: true,
        },
        practicalExample: {
          value:
            "[CONFIRMAR material didático adotado pela escola e dinâmica de explicação]",
          needsConfirmation: true,
        },
      },
      {
        id: "etapa-escuta",
        number: "03",
        title: "Escuta ativa e ajuste de pronúncia",
        visualStatement: "Treinar o ouvido para diferentes ritmos de fala.",
        durationInfo: {
          value: "BLOCO 03 · ~15 MIN [CONFIRMAR]",
          needsConfirmation: true,
        },
        description: {
          value:
            "Prática de compreensão auditiva seguida de repetição natural e correção pontual do professor em sala ou ao vivo.",
          needsConfirmation: true,
        },
        practicalExample: {
          value:
            "[CONFIRMAR recursos de áudio/diálogo utilizados durante os encontros]",
          needsConfirmation: true,
        },
      },
      {
        id: "etapa-tarefa-casa",
        number: "04",
        title: "Síntese e tarefa curta para a semana",
        visualStatement: "Manter contato com o idioma até a próxima aula.",
        durationInfo: {
          value: "BLOCO 04 · ~10 MIN [CONFIRMAR]",
          needsConfirmation: true,
        },
        description: {
          value:
            "Fechamento dos pontos principais do encontro e orientação objetiva de prática para fixar o conteúdo entre 1x ou 2x na semana.",
          needsConfirmation: true,
        },
        practicalExample: {
          value:
            "[CONFIRMAR formato das tarefas/exercícios entre aulas]",
          needsConfirmation: true,
        },
      },
    ] satisfies readonly InsideClassStage[],
    ctaLabel: "Assistir a uma aula experimental",
  },

  classesSection: {
    eyebrow: "Aulas e Rotina",
    heading: "Monte a combinação que cabe na sua semana.",
    intro:
      "Escolha o formato e a frequência semanal para entender como funciona a rotina e falar no WhatsApp já com sua opção preenchida.",
    /**
     * [CONFIRMAR] Altere `spanishConfirmed` para `true` apenas se a escola confirmar
     * oferta ativa de Espanhol. Isso habilita o seletor de Idioma (Inglês / Espanhol)
     * aplicando o token Dourado Espanhol (#C99A2E) exclusivamente ao Espanhol.
     */
    spanishConfirmed: false as boolean,
    defaultSelection: {
      format: "presencial" as ModalitySlug,
      frequency: "2x" as FrequencySlug,
      language: "ingles" as LanguageSlug,
    },
    selectors: {
      formatLabel: "Formato",
      formats: [
        { value: "presencial", label: "Presencial" },
        { value: "online", label: "Online" },
      ] satisfies readonly SelectorOption<ModalitySlug>[],
      frequencyLabel: "Frequência",
      frequencies: [
        { value: "1x", label: "1x por semana" },
        { value: "2x", label: "2x por semana" },
      ] satisfies readonly SelectorOption<FrequencySlug>[],
      languageLabel: "Idioma",
      languages: [
        { value: "ingles", label: "Inglês" },
        { value: "espanhol", label: "Espanhol" },
      ] satisfies readonly SelectorOption<LanguageSlug>[],
      clearLabel: "Limpar seleção",
    },
    audiences: {
      heading: "Públicos atendidos",
      // [CONFIRMAR] Confirmar faixas etárias, níveis e formatos de turma junto à secretaria
      items: [
        {
          id: "adultos",
          label: "Adultos e universitários",
          detail: {
            value: "[CONFIRMAR: do iniciante à conversação para estudo, trabalho e viagens]",
            needsConfirmation: true,
          },
        },
        {
          id: "jovens",
          label: "Adolescentes e jovens",
          detail: {
            value: "[CONFIRMAR: faixa etária mínima atendida nas turmas regulares]",
            needsConfirmation: true,
          },
        },
        {
          id: "infantil-ou-vip",
          label: "Turmas reduzidas ou individual",
          detail: {
            value: "[CONFIRMAR: oferta para crianças (Kids) e aulas individuais sob medida]",
            needsConfirmation: true,
          },
        },
      ] satisfies readonly AudienceItem[],
    },
    combinations: [
      {
        id: "presencial-1x",
        format: "presencial",
        frequency: "1x",
        howItWorks:
          "Um encontro semanal presencial na unidade da Avenida Santos Dumont, 351, concentrando prática guiada e revisão em um único dia fixo da semana.",
        // [CONFIRMAR] Duração exata da aula de 1x/semana e número de alunos por sala
        operationalDetail: {
          value: "[CONFIRMAR: duração da aula de 1x/semana e número máximo de alunos por turma]",
          needsConfirmation: true,
        },
        whoItIsFor:
          "Para quem mora ou trabalha em Londrina, prefere o foco da sala física e tem agenda apertada durante a semana.",
        // [CONFIRMAR] Preencher valor real e mudar needsConfirmation para false SOMENTE quando aprovado
        price: {
          value: null,
          needsConfirmation: true,
          confirmationNote: "[CONFIRMAR: valor mensal Presencial 1x/semana — nunca inventar]",
        },
      },
      {
        id: "presencial-2x",
        format: "presencial",
        frequency: "2x",
        howItWorks:
          "Dois encontros presenciais por semana na unidade da Avenida Santos Dumont, 351, mantendo intervalos curtos entre uma aula e outra para praticar conversação e escuta.",
        operationalDetail: {
          value: "[CONFIRMAR: duração de cada aula em 2x/semana e turnos disponíveis]",
          needsConfirmation: true,
        },
        whoItIsFor:
          "Para quem está em Londrina, rende melhor no contato presencial com professor e turma e quer ritmo mais frequente na semana.",
        price: {
          value: null,
          needsConfirmation: true,
          confirmationNote: "[CONFIRMAR: valor mensal Presencial 2x/semana — nunca inventar]",
        },
      },
      {
        id: "online-1x",
        format: "online",
        frequency: "1x",
        howItWorks:
          "Uma aula online por semana acompanhada diretamente pelos professores da Eagle Idiomas, sem tempo de deslocamento no trânsito.",
        operationalDetail: {
          value: "[CONFIRMAR: plataforma utilizada no online e duração do encontro semanal]",
          needsConfirmation: true,
        },
        whoItIsFor:
          "Para quem viaja, mora fora da região da Av. Santos Dumont ou precisa encaixar o estudo entre trabalho e família uma vez por semana.",
        price: {
          value: null,
          needsConfirmation: true,
          confirmationNote: "[CONFIRMAR: valor mensal Online 1x/semana — nunca inventar]",
        },
      },
      {
        id: "online-2x",
        format: "online",
        frequency: "2x",
        howItWorks:
          "Duas aulas online por semana com acompanhamento direto dos professores da escola, unindo contato constante com o idioma e praticidade de estudar de casa ou do trabalho.",
        operationalDetail: {
          value: "[CONFIRMAR: duração de cada encontro online e opções em grupo/individual]",
          needsConfirmation: true,
        },
        whoItIsFor:
          "Para quem busca constância duas vezes na semana com zero deslocamento, mantendo acompanhamento próximo da equipe de Londrina.",
        price: {
          value: null,
          needsConfirmation: true,
          confirmationNote: "[CONFIRMAR: valor mensal Online 2x/semana — nunca inventar]",
        },
      },
    ] satisfies readonly ClassCombination[],
    priceFallbackText: "Consulte valores no WhatsApp",
    ctaLabel: "Chamar no WhatsApp",
    emptyState: {
      title: "Selecione o formato e a frequência das aulas",
      description:
        "Use as pílulas ao lado para combinar Presencial ou Online com 1x ou 2x por semana. Mostraremos aqui como funciona a aula e prepararemos sua mensagem pronta para o WhatsApp.",
      partialFormatOnly:
        "Agora selecione a frequência (1x por semana ou 2x por semana) para ver o resumo completo desta rotina.",
      partialFrequencyOnly:
        "Agora selecione o formato (Presencial ou Online) para ver o resumo completo desta rotina.",
      fallbackCtaLabel: "Tirar dúvida direto no WhatsApp",
    },
  },

  gallerySection: {
    eyebrow: "Dentro da Eagle",
    heading: "O espaço na Av. Santos Dumont e quem conduz as aulas.",
    intro:
      "Ambiente pensado para conversação próxima, atendimento direto e acompanhamento constante há mais de 25 anos em Londrina.",
    controls: {
      prevAriaLabel: "Ver fotos anteriores da galeria Dentro da Eagle",
      nextAriaLabel: "Ver próximas fotos da galeria Dentro da Eagle",
      carouselAriaLabel: "Galeria de ambientes e rotina da Eagle Idiomas",
    },
    items: [
      {
        id: "galeria-sala-de-aula",
        index: "01",
        photoSrc: null,
        width: 640,
        height: 800,
        alt: "Sala de aula presencial da Eagle Idiomas em Londrina preparada para prática de conversação",
        title: "Sala de aula",
        caption: "Espaço presencial preparado para diálogo próximo e prática guiada.",
        placeholderLegend: "foto da escola aqui",
        paletteTone: "azul-eagle",
      },
      {
        id: "galeria-recepcao",
        index: "02",
        photoSrc: null,
        width: 640,
        height: 800,
        alt: "Recepção e área de acolhimento dos alunos na unidade da Avenida Santos Dumont, 351",
        title: "Recepção",
        caption: "Chegada e atendimento direto com a equipe na Av. Santos Dumont, 351.",
        placeholderLegend: "foto da escola aqui",
        paletteTone: "papel",
      },
      {
        id: "galeria-equipe",
        index: "03",
        photoSrc: null,
        width: 640,
        height: 800,
        alt: "Professores e equipe pedagógica da Eagle Idiomas reunidos na unidade de Londrina",
        title: "Equipe",
        caption: "Professores com experiência em sala que conhecem cada aluno pelo nome.",
        placeholderLegend: "foto da escola aqui",
        paletteTone: "azul-escuro",
      },
      {
        id: "galeria-aulas-em-andamento",
        index: "04",
        photoSrc: null,
        width: 640,
        height: 800,
        alt: "Aula de inglês em andamento com interação entre professor e alunos na Eagle Idiomas",
        title: "Aulas em andamento",
        caption: "Encontros presenciais e online acontecendo 1 ou 2 vezes por semana.",
        placeholderLegend: "foto da escola aqui",
        paletteTone: "tinta",
      },
      {
        id: "galeria-fachada",
        index: "05",
        photoSrc: null,
        width: 640,
        height: 800,
        alt: "Fachada externa da Eagle Idiomas na Avenida Santos Dumont, 351, em Londrina-PR",
        title: "Unidade Londrina",
        caption: "Endereço fixo na Avenida Santos Dumont, 351 (CEP 86039-090).",
        placeholderLegend: "foto da escola aqui",
        paletteTone: "azul-eagle",
      },
    ] satisfies readonly GalleryItem[],
  },

  testimonialsSection: {
    eyebrow: "Depoimentos",
    heading: "O que dizem os alunos que estudam com a Eagle.",
    intro:
      "Histórias de quem pratica inglês presencialmente na Av. Santos Dumont ou online ao longo da semana.",
    /**
     * AVISO AO DESENVOLVEDOR:
     * Depoimentos de menores exigem autorização dos responsáveis por escrito antes de publicar.
     * Mantenha `items` vazio (`[]`) até receber relatos reais da escola — NUNCA invente depoimentos.
     */
    items: [] as readonly TestimonialItem[],
    emptyFallback: {
      title: "Avaliações dos alunos no Google",
      description:
        "Enquanto selecionamos relatos autorizados para esta página, você pode consultar diretamente as avaliações públicas deixadas pelos alunos no perfil da Eagle Idiomas no Google.",
      buttonLabel: "Ver perfil da escola no Google",
      // [CONFIRMAR] Substituir pela URL curta oficial do Perfil da Empresa no Google (Google Meu Negócio)
      googleProfileUrl: {
        value:
          "https://www.google.com/maps/search/?api=1&query=Eagle+Idiomas+Avenida+Santos+Dumont+351+Londrina+PR",
        needsConfirmation: true,
        confirmationNote:
          "[CONFIRMAR: substituir pelo link direto da ficha da Eagle Idiomas no Google]",
      } satisfies ConfirmableField<string>,
    },
  },

  stepsSection: {
    eyebrow: "Como começar",
    heading: "Do primeiro contato até a sua primeira aula.",
    // [CONFIRMAR com a escola] Validar a ordem e condições da aula experimental ou teste de nível
    confirmationBadge: {
      value: "[CONFIRMAR com a escola]",
      needsConfirmation: true,
      confirmationNote:
        "Confirmar com a secretaria detalhes da aula experimental e do teste de nível.",
    } satisfies ConfirmableField<string>,
    steps: [
      {
        number: "01",
        title: "Conversa no WhatsApp",
        sentence:
          "Você chama nossa equipe, conta seu objetivo e diz se já estudou o idioma antes.",
      },
      {
        number: "02",
        title: "Aula experimental ou teste de nível",
        sentence:
          "Agendamos uma aula experimental ou avaliação rápida para indicar a turma adequada.",
      },
      {
        number: "03",
        title: "Escolha do formato e da frequência",
        sentence:
          "Você define entre presencial em Londrina ou online, 1 ou 2 vezes por semana.",
      },
      {
        number: "04",
        title: "Primeira aula",
        sentence:
          "Com o horário combinado na secretaria, você inicia suas aulas com acompanhamento próximo.",
      },
    ] satisfies readonly StartStep[],
    ctaLabel: "Chamar no WhatsApp",
    ctaWhatsappHref: buildWhatsAppUrl(
      WHATSAPP_BASE_HREF,
      "Olá! Quero agendar uma aula experimental na Eagle Idiomas.",
    ),
  },

  locationSection: {
    eyebrow: "Localização",
    heading: "Unidade presencial na Avenida Santos Dumont, 351.",
    cityStateLabel: "Londrina-PR",
    postalCodeLabel: "CEP 86039-090",
    fullAddress: "Avenida Santos Dumont, 351, Londrina-PR, CEP 86039-090",
    // [CONFIRMAR] Dias e horários reais de atendimento presencial e da secretaria
    openingHours: {
      value: "[CONFIRMAR: informar dias da semana e horários de funcionamento da secretaria e aulas]",
      needsConfirmation: true,
    } satisfies ConfirmableField<string>,
    // [CONFIRMAR] Ponto de referência local e estacionamento
    referenceAndAccess: {
      value: "[CONFIRMAR: ponto de referência próximo na Av. Santos Dumont e estacionamento]",
      needsConfirmation: true,
    } satisfies ConfirmableField<string>,
    mapsButtonLabel: "Abrir no Google Maps",
    mapsSearchHref:
      "https://www.google.com/maps/search/?api=1&query=Avenida+Santos+Dumont%2C+351%2C+Londrina+-+PR%2C+86039-090",
    whatsappButtonLabel: "Chamar no WhatsApp",
    whatsappLocationHref: buildWhatsAppUrl(
      WHATSAPP_BASE_HREF,
      "Olá! Gostaria de confirmar como chegar e os horários de atendimento na Avenida Santos Dumont, 351.",
    ),
    privacyMapNote:
      "Sem mapa incorporado de terceiros: abrimos a rota apenas se você clicar, evitando carregamento desnecessário de scripts e rastreadores.",
  },

  faqSection: {
    eyebrow: "Perguntas frequentes",
    heading: "Dúvidas comuns antes de começar.",
    intro:
      "Respostas diretas sobre funcionamento das aulas. Itens marcados com [CONFIRMAR] aguardam validação final da secretaria.",
    items: [
      {
        id: "faq-aula-experimental",
        question: "Como funciona a aula experimental?",
        answer: {
          value:
            "Você entra em contato pelo WhatsApp e combina um horário para conhecer na prática a condução do professor e o ambiente da escola antes da matrícula. [CONFIRMAR: informar se a aula experimental é gratuita e se ocorre individualmente ou em turma]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-teste-nivel",
        question: "Já estudei antes. Tem teste de nível?",
        answer: {
          value:
            "Sim. Para quem já teve contato com o idioma, fazemos uma avaliação de nível para indicar uma turma compatível sem precisar refazer conteúdos básicos sem necessidade. [CONFIRMAR: formato exato da conversa/teste de nivelamento e se há custo]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-duracao-curso",
        question: "Qual é a duração do curso?",
        answer: {
          value:
            "A progressão depende do nível em que você inicia e da escolha entre 1 ou 2 aulas por semana, respeitando o ritmo real de aprendizado sem promessas irreais. [CONFIRMAR: como a escola organiza seus estágios/módulos, sem inventar prazos]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-material-didatico",
        question: "Como funciona o material didático?",
        answer: {
          value:
            "As aulas utilizam material estruturado para apoiar conversação, escuta, leitura e atividades entre os encontros semanais. [CONFIRMAR: qual coleção/material é adotado atualmente e como funciona a aquisição]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-aulas-online",
        question: "Como funcionam as aulas online?",
        answer: {
          value:
            "As aulas online são conduzidas diretamente pelos professores da Eagle Idiomas, mantendo a rotina de 1 ou 2 encontros semanais para quem prefere estudar sem deslocamento. [CONFIRMAR: plataforma utilizada e se todas as aulas online são ao vivo]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-faixa-etaria",
        question: "Qual faixa etária a escola atende?",
        answer: {
          value:
            "As turmas são organizadas de acordo com perfil, faixa etária e nível no idioma para manter o ritmo adequado em sala. [CONFIRMAR: idade mínima atendida e divisão entre crianças, adolescentes e adultos]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-matricula",
        question: "Como fazer a matrícula?",
        answer: {
          value:
            "Basta chamar a secretaria no WhatsApp ou comparecer à unidade na Avenida Santos Dumont, 351, em Londrina, para verificar disponibilidade de horários e efetivar sua vaga. [CONFIRMAR: documentos solicitados e formas de pagamento aceitas]",
          needsConfirmation: true,
        },
      },
      {
        id: "faq-falta-reposicao",
        question: "O que acontece se eu faltar a uma aula?",
        answer: {
          value:
            "Recomendamos avisar a secretaria assim que souber do imprevisto para receber orientação sobre o conteúdo trabalhado no encontro. [CONFIRMAR: política oficial da escola para reposição de aulas e faltas justificadas]",
          needsConfirmation: true,
        },
      },
    ] satisfies readonly FaqItem[],
  },

  quickContactSection: {
    eyebrow: "Contato rápido",
    heading: "Monte sua mensagem e chame no WhatsApp.",
    intro:
      "Preencha os quatro campos para abrir a conversa já com seu perfil e preferência escritos. Nenhum dado é enviado ou salvo em servidor.",
    privacyNotice: "Usamos estes dados apenas para montar sua mensagem de WhatsApp.",
    fields: {
      name: {
        label: "Nome",
        placeholder: "Ex.: Mariana Souza",
      },
      ageRange: {
        label: "Idade ou faixa",
        placeholder: "Selecione a faixa etária",
        options: [
          "Até 11 anos (Infantil)",
          "12 a 17 anos (Adolescente)",
          "18 a 29 anos (Jovem adulto)",
          "30 anos ou mais (Adulto)",
        ] as const,
      },
      language: {
        label: "Idioma de interesse",
        placeholder: "Selecione o idioma",
        options: [
          {
            value: "ingles",
            label: "Inglês",
            messageText: "Inglês",
          },
          {
            value: "espanhol",
            label: "Espanhol (confirmar disponibilidade)",
            messageText: "Espanhol (gostaria de confirmar disponibilidade)",
          },
        ] as const,
      },
      format: {
        label: "Formato preferido",
        placeholder: "Selecione o formato",
        options: [
          "Presencial em Londrina",
          "Online",
          "Presencial ou Online (quero orientação)",
        ] as const,
      },
    },
    validationMessages: {
      nameRequired: "Informe seu nome para montarmos a mensagem.",
      nameMin: "Digite pelo menos 2 caracteres no campo nome.",
      nameMax: "O nome pode ter no máximo 80 caracteres.",
      ageRangeRequired: "Selecione a idade ou faixa etária.",
      languageRequired: "Escolha o idioma de interesse.",
      formatRequired: "Escolha o formato de aula preferido.",
      formSummaryError: "Revise os campos sinalizados para abrir sua conversa no WhatsApp.",
    },
    states: {
      emptyBadge: "Formulário vazio: preencha para gerar a mensagem",
      submitLabel: "Enviar pelo WhatsApp",
      clearLabel: "Limpar campos",
      successTitle: "Mensagem pronta para o WhatsApp",
      successDescription:
        "Abrimos o WhatsApp com sua mensagem preenchida. Caso o navegador tenha bloqueado a nova aba, toque no botão abaixo.",
      reopenWhatsappLabel: "Abrir no WhatsApp",
      editOrNewLabel: "Preencher novamente",
    },
  },

  footerSection: {
    summary:
      "Ensino de inglês com ritmo semanal real em Londrina-PR há mais de 25 anos. Aulas presenciais na Avenida Santos Dumont e online.",
    navigationHeading: "Navegação",
    links: [
      { label: "Início", href: "#topo" },
      { label: "Aula por dentro", href: "#como-sao-as-aulas" },
      { label: "Aulas e formatos", href: "#aulas" },
      { label: "Dentro da Eagle", href: "#a-escola" },
      { label: "Depoimentos", href: "#depoimentos" },
      { label: "Como começar", href: "#como-comecar" },
      { label: "Localização", href: "#localizacao" },
      { label: "Perguntas frequentes", href: "#perguntas-frequentes" },
      { label: "Contato rápido", href: "#contato-rapido" },
    ] satisfies readonly FooterLinkItem[],
    locationHeading: "Endereço em Londrina",
    contactHeading: "Canais oficiais",
    giantWordmark: "Eagle Idiomas",
  },

  privacyAndLgpd: {
    zeroCookiesStatement:
      "Privacidade (LGPD): Este site é 100% estático, não utiliza cookies de rastreamento, pixels publicitários nem coleta dados ocultos.",
    formDataUsageDisclaimer:
      "Se houver preenchimento opcional de mensagem prévia, as informações digitadas ficam apenas no seu dispositivo para abrir a conversa diretamente no WhatsApp oficial da Eagle Idiomas.",
  },
} as const;

export type SiteContent = typeof siteContent;
