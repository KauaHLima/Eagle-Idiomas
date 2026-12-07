# Seções e Componentes da Landing Page (`src/components/sections/`)

Todos os blocos da página da **Eagle Idiomas** estão implementados e consomem dados tipados de `src/content/site.ts`:

1. `FloatingPillNav.tsx` — Menu flutuante centralizado em pílula com `IntersectionObserver`, compensação de âncora e painel mobile acessível.
2. `HeroSection.tsx` — Hero principal com diagonal recortada da estrela em escala grande, faixa de fatos reais, dois CTAs (`>= 48px`) e suporte a foto real / placeholder com legenda.
3. `InsideClassSection.tsx` — Seção escura "Aula por dentro" (raio-x) com linhas estruturais da estrela, tipografia em destaque, revelação e indicador de progresso na rolagem, mais modo estático sem JS de animação em `prefers-reduced-motion`.
4. `ClassesSection.tsx` — Seção "Aulas" com seletores em pílulas acessíveis por setas, painel único de resultado, preço condicional e lista simples de públicos `[CONFIRMAR]`.
5. `SchoolGallerySection.tsx` — Galeria escura em carrossel "Dentro da Eagle" com cards altos (`4:5`), setas rotuladas, rolagem por toque/teclado sem autoplay, `next/image` lazy e placeholders da paleta.
6. `TestimonialsSection.tsx` — Seção de Depoimentos com alturas variáveis conforme o texto, avatar de iniciais, selo "Verificado" restrito a fontes reais e estado vazio honesto ("Avaliações dos alunos no Google").
7. `HowToStartSection.tsx` — Seção "Como começar" em linha do tempo vertical (mobile) e horizontal (desktop), 4 passos numerados sem ícones decorativos e CTA final para o WhatsApp.
8. `LocationSection.tsx` — Seção "Localização" na Av. Santos Dumont, 351 com horários `[CONFIRMAR]`, quadro cartográfico estático sem scripts de terceiros e botões Google Maps / WhatsApp.
9. `FaqSection.tsx` — Acordeão acessível ("Perguntas frequentes") com 8 dúvidas reais, navegação por teclado (`aria-expanded`, setas `↑`/`↓`, `Home`/`End`) e respostas provisórias `[CONFIRMAR]`.
10. `QuickContactSection.tsx` — Formulário curto client-side com validação Zod, foco no primeiro campo inválido, estados vazio/erro/sucesso e abertura no WhatsApp via `encodeURIComponent`.
11. `GiantBrandFooter.tsx` — Rodapé escuro com navegação, endereço, canais oficiais, diagonal da estrela repetida uma única vez e wordmark "Eagle Idiomas" ocupando toda a largura.
12. `FloatingWhatsAppButton.tsx` — Botão flutuante de WhatsApp no canto inferior direito com rótulo acessível.
