# Plano de Design — Eagle Idiomas (Londrina-PR)

**Objetivo Único da Página:** Conduzir o visitante pelo caminho mais curto, claro e confiável até uma conversa no WhatsApp ou o agendamento de uma aula experimental (presencial na Av. Santos Dumont, 351 ou online ao vivo).

---

## 1. Paleta Cromática Oficial (Tokens Bloco 2)

| Token CSS / Tailwind | Nome | HEX | Papel no Sistema |
| :--- | :--- | :--- | :--- |
| `--color-azul-eagle` | **Azul Eagle** | `#232C6B` | Cor institucional primária, realces de navegação e botões secundários/flutuantes. |
| `--color-vermelho-estrela` | **Vermelho Estrela** | `#D2373B` | Cor de conversão primária (CTAs de WhatsApp / Aula Experimental e estado ativo). |
| `--color-dourado-espanhol` | **Dourado Espanhol** | `#C99A2E` | **Uso exclusivo para itens de Espanhol** (com texto em `Tinta #14173A` para contraste AAA). |
| `--color-papel` | **Papel** | `#F6F7FB` | Fundo claro base da página, acompanhado de `--color-papel-degrau` para profundidade em camadas. |
| `--color-tinta` | **Tinta** | `#14173A` | Texto principal sobre fundos claros e fundo das seções escuras / rodapé. |
| `--color-branco` | **Branco** | `#FFFFFF` | Superfície elevada de cards, pílula do menu flutuante e textos sobre fundos escuros. |

> **Profundidade e Raios:** Apenas dois raios (`--radius-surface: 1.25rem` para elementos grandes e `--radius-control: 9999px` para controles). Zero sombras genéricas (`box-shadow`); toda separação espacial usa degraus cromáticos e filetes finos de `1px`/`2px`.

---

## 2. Tipografia e Papéis (`next/font/google`, `display: swap`)

| Família | Categoria | Papel na Interface | Diretrizes Técnicas |
| :--- | :--- | :--- | :--- |
| **`Bricolage Grotesque`** | Display humanista-expressiva | Títulos (`H1`–`H4`), wordmark da barra e destaques estruturais. | Pesos `600` e `700`, `line-height: 1.06–1.25`, `letter-spacing: -0.015em` a `-0.03em`, escala fluida `clamp()`. |
| **`Figtree`** | Sans-serif geométrica amigável | Corpo de texto, menu em pílula, botões, rótulos e metadados. | Pesos `400`, `500`, `600`, `700`; `1rem` base, `line-height: 1.62` e linhas estritamente `< 80ch` (`max-width: 68ch`). |

---

## 3. Conceito de Layout, Princípios & Wireframe em ASCII

### Conceito: *"Tradição Londrinense em Ritmo Real"*
Seguimos estritamente a **arquitetura sequencial de 9 blocos da página Lumar**, mas traduzimos sua linguagem mecânica para uma direção **Editorial-Acadêmica Contemporânea**:
- **Cadência Claro/Escuro com Propósito:** As superfícies claras (`Papel Marfim`) conduzem leitura e tomada de decisão; os dois blocos em `Azul Águia Profundo` funcionam como imersão pedagógica (*Seção Interativa*) e vitrine física/online da escola (*Galeria em Carrossel*).
- **Constância Acima de Promessas Milagrosas:** Nada de *"fluência mágica em 8 semanas"*. A narrativa valoriza **+25 anos ensinando em Londrina** com aulas **1 a 2 vezes por semana**, presenciais na Av. Santos Dumont ou online ao vivo.

### Princípios Inegociáveis
1. **Ponto Focal e Objetivo Único:** Toda seção desemboca sem distração em *Falar no WhatsApp* ou *Agendar Aula Experimental*.
2. **Honestidade Estrutural (`[CONFIRMAR]`):** Nenhum preço, horário, certificação, estatística de aprovação ou depoimento é inventado. Tudo que depende de validação do cliente vive isolado e tipado em `src/content/site.ts` com sinalização explícita, e todas as fotos ausentes usam molduras técnicas de placeholder até o envio do acervo real.
3. **Mobile-First `360px` & Ergonomia de Polegar:** Coluna única limpa em `360px`, zero scroll horizontal (`overflow-x: clip`), alvos clicáveis mínimos de `44x44px` com espaçamento `>= 8px`.
4. **Acessibilidade & Movimento Consciente:** Landmarks semânticos, anel `:focus-visible` de alto contraste, animações exclusivas em `transform`/`opacity` e respeito integral a `@media (prefers-reduced-motion: reduce)`.
5. **Privacidade por Padrão (LGPD):** Zero cookies, zero scripts analíticos e zero iframes de terceiros que rastreiem o visitante sem consentimento.

### Wireframe Estrutural em ASCII (Ordem Exata de 9 Blocos)

```text
DESKTOP (1280px)                                           MOBILE (360px)
========================================================   ==========================
      ( [Logo Eagle]  Método · Turmas · Escola · Local  [Aula Experimental ->] )
                                                           ( [Eagle] [WhatsApp] [=] )
--------------------------------------------------------   --------------------------
[02. HERO — Fundo Papel Marfim #F8F6F1]                    [02. HERO — 1 Coluna]
+-------------------------------+----------------------+   [Badge: +25 anos Londrina]
| [Badge: +25 ANOS EM LONDRINA] | +------------------+ |   H1 em Fraunces (clamp)
| H1: Inglês com ritmo real,    | | PLACEHOLDER CLARO| |   Subtítulo: Presencial e
| presencial ou online.         | | Fachada / Sala   | |   Online · 1 a 2x/semana
| Sub: Av. Santos Dumont, 351   | | Av. S. Dumont 351| |   [CTA: Aula Experimental]
| ou ao vivo, 1 a 2x/semana.    | +------------------+ |   [CTA 2: Ver modalidades]
| [CTA Escarlate: WhatsApp]     | [Selo: Inglês &    |   +------------------------+
| [Link: Ver modalidades ↓]     |  Espanhol* CONF.]  |   | Placeholder Fachada    |
+-------------------------------+----------------------+   +------------------------+

[03. SEÇÃO ESCURA INTERATIVA — Fundo Azul Águia #0B162C]   [03. ESCURA INTERATIVA]
+----------------------+-------------------------------+   Abas em pílulas roláveis /
| Como funciona a aula | Painel Dinâmico do Pilar Ativo|   Acordeão acessível:
| > 01 Conversação     | Detalhe prático da dinâmica,  |   [01 Conversação ativa]
|   02 Ritmo 1-2x/sem  | rotina semanal e acompanha-   |   Painel vivo + CTA curto
|   03 Presencial/Live | mento [CONFIRMAR detalhes].   |   para tirar dúvida no WA
|   04 Nivelamento*    | [Tirar dúvida no WhatsApp ->] |
+----------------------+-------------------------------+

[04. ESCOLHA COM FILTROS — Fundo Papel Marfim #F8F6F1]     [04. ESCOLHA COM FILTROS]
Filtros: [Todos] [Presencial Londrina] [Online ao Vivo]    Chips 44px altura:
         [Inglês] [Espanhol · CONFIRMAR]                   [Todos][Presencial][Online]
+-----------------+-----------------+------------------+   Cards empilhados (1 col)
| Card Modalidade | Card Modalidade | Card Modalidade  |   com link WA pré-preenchido
| Freq: 1-2x/sem  | Freq: 1-2x/sem  | [CONFIRMAR]      |   pelo filtro escolhido
| [Consultar WA]  | [Consultar WA]  | [Consultar WA]   |
+-----------------+-----------------+------------------+

[05. GALERIA ESCURA EM CARROSSEL — Fundo #0B162C]          [05. GALERIA CARROSSEL]
[<-] [Placeholder 01: Fachada] [Placeholder 02: Sala] [->] Scroll-snap horizontal +
     Molduras aspect-[16/10] sem fotos de banco            botões [<-] [->] >= 44px

[06. DEPOIMENTOS — Fundo Areia Calcário #EDE9DF]           [06. DEPOIMENTOS]
+-------------------------+----------------------------+   Slots estruturados com
| [CONFIRMAR DEPOIMENTO]  | [CONFIRMAR DEPOIMENTO]     |   aviso explícito: aguardando
| Slot homologação real   | Slot homologação real      |   relatos reais autorizados
+-------------------------+----------------------------+

[07. PASSOS PARA COMEÇAR — Fundo Papel Marfim #F8F6F1]     [07. PASSOS PARA COMEÇAR]
[01 Mensagem WA] -> [02 Conversa/Nível*] -> [03 Aula Exp.*] -> [04 Início 1-2x/sem]
                    [ CTA Principal: Agendar Aula Experimental ]

[08. LOCALIZAÇÃO — Fundo Areia Calcário #EDE9DF]           [08. LOCALIZAÇÃO]
+-------------------------------+----------------------+   Dados fixos + Cartograma
| Av. Santos Dumont, 351        | Cartograma Vetorial  |   SVG estático (zero cookies
| Londrina-PR · CEP 86039-090   | Estático do Eixo     |   de terceiros / LGPD) +
| WA: (43) 99909-3339*          | Santos Dumont (LGPD: |   CTA falar com recepção
| IG: @eagleidiomaslondrina     | sem iframe/tracker)  |
+-------------------------------+----------------------+

[09. RODAPÉ COM MARCA GIGANTE — Fundo #0B162C]             [09. RODAPÉ GIGANTE]
Links rápidos · Dados fixos · Nota LGPD (sem cookies)      Dados + LGPD + Wordmark
========================================================   responsivo de ponta a ponta:
  E A G L E   I D I O M A S   (Fraunces clamp full-bleed)    E A G L E  I D I O M A S
========================================================   ==========================
```

---

## 4. Revisão Crítica contra o Briefing (O que era genérico e foi trocado)

1. **Tipografia de Startup Genérica -> Editorial de Tradição + Clareza Contemporânea**
   - *O que seria genérico:* Usar `Inter` ou `Space Grotesk` em toda a página, deixando uma escola londrinense de 25 anos com aparência de SaaS recém-lançado.
   - *O que mudou:* Adotamos `Fraunces` nos títulos e na marca monumental do rodapé para transmitir bagagem cultural e permanência local, combinada a `Plus Jakarta Sans` na interface e `JetBrains Mono` nos índices e selos técnicos.
2. **Botão Verde-Limão Padrão de WhatsApp -> Coesão Cromática com o Logo Real**
   - *O que seria genérico:* Pintar todos os CTAs de verde `#25D366` sobre fundo `#FFFFFF` puro, brigando visualmente com o azul-marinho e o vermelho da estrela da Eagle.
   - *O que mudou:* Extraímos `Escarlate Asa (#C82333)` e `Azul Águia Profundo (#0B162C)` diretamente do logotipo enviado pelo cliente sobre `Papel Marfim (#F8F6F1)`, identificando o WhatsApp por ícone vetorial limpo e microcopy explícita.
3. **Estética Escura Automotiva da Referência -> Azul Noturno Institucional**
   - *O que seria genérico:* Copiar junto com a estrutura da Lumar o preto puro (`#000000`), brilhos metálicos ou agressividade visual de concessionária/motos.
   - *O que mudou:* Mantivemos **100% da sequência estrutural das 9 seções**, mas vestimos as duas seções escuras com `Azul Águia Profundo (#0B162C)` e `Cobalto Estrela (#1A3B7A)`, preservando sobriedade educacional e contraste AAA.
4. **Embed Automático do Google Maps -> Cartograma Editorial Estático (Conformidade LGPD)**
   - *O que seria genérico:* Inserir um `<iframe>` do Google Maps na seção de Localização, o que carrega scripts e cookies de rastreamento do Google sem consentimento e cria integração externa além do WhatsApp.
   - *O que mudou:* Projetamos um quadro cartográfico vetorial estático (SVG semântico) destacando a **Av. Santos Dumont, 351 (CEP 86039-090)** acompanhado de ação direta via WhatsApp, garantindo zero cookies e zero requisições externas.
5. **Cards de Cursos e Depoimentos Fictícios -> Modelagem Tipada com `Confirmable` Explícito**
   - *O que seria genérico:* Preencher cards com *"Inglês Fluente em 6 meses"*, valores mensais, selos de proficiência ou depoimentos inventados.
   - *O que mudou:* Todo dado não confirmado no briefing (oferta ativa de Espanhol, faixas etárias atendidas, horários de funcionamento, duração exata da aula experimental, depoimentos reais e divergência de 1 dígito entre o texto `(43) 99909-3339` e o link `wa.me/5543999093399`) foi encapsulado como campo editável sinalizado com `[CONFIRMAR]` em `src/content/site.ts`.
