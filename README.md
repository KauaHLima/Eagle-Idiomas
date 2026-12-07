# Eagle Idiomas — Landing Page Oficial (Londrina-PR)

Landing page estática (SSG) construída com **Next.js 16.5 (App Router)**, **TypeScript estrito**, **Tailwind CSS v4** e **Zod**, desenhada sob medida para levar o visitante a conversar no WhatsApp ou agendar uma aula experimental na **Eagle Idiomas** (`Avenida Santos Dumont, 351, Londrina-PR, CEP 86039-090`).

---

## 1. Como rodar e validar localmente

Requisitos: **Node.js 20.9+** e **npm**.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (http://localhost:3000)
npm run dev

# Validar tipagem estrita TypeScript
npm run typecheck

# Validar regras de lint e acessibilidade JSX
npm run lint

# Gerar build estático de produção (SSG)
npm run build
```

---

## 2. Como editar textos e confirmar dados em `src/content/site.ts`

Todo o texto da página, links de WhatsApp, perguntas frequentes, depoimentos e metadados ficam centralizados em um único arquivo: **`src/content/site.ts`**.

### Localizando pendências `[CONFIRMAR]`
Abra `src/content/site.ts` e pesquise por **`[CONFIRMAR`** (`Ctrl+F`). Nenhum preço, horário, prazo ou depoimento foi inventado. Ao receber cada definição oficial da escola:

1. **Domínio oficial (`seo.siteUrl`):**
   - Substitua `"https://eagleidiomas.com.br"` pelo domínio final publicado (sem barra `/` no final). Isso atualiza automaticamente `canonical`, Open Graph, JSON-LD `LanguageSchool`, `sitemap.xml` e `robots.txt`.
2. **Número de WhatsApp (`contact.whatsapp`):**
   - Confira a observação em `displayAuditNote`: o texto provisório exibe `(43) 99909-3339`, enquanto o link ativo `wa.me` usa `5543999093399`. Ajuste `display`, `WHATSAPP_BASE_HREF` e `e164Phone` caso necessário.
3. **Ativar Espanhol nos filtros (`classesSection.spanishConfirmed`):**
   - Caso a escola confirme oferta ativa de Espanhol, altere `spanishConfirmed: false` para `spanishConfirmed: true`. O seletor de Idioma aparecerá automaticamente na seção **Aulas** aplicando o tom `Dourado Espanhol (#C99A2E)` exclusivamente ao Espanhol.
4. **Exibir preços reais (`classesSection.combinations[i].price`):**
   - Enquanto `needsConfirmation` for `true` ou `value` for `null`, o site exibe `"Consulte valores no WhatsApp"`.
   - Para mostrar um valor real, preencha `value: "R$ ..."` e mude `needsConfirmation: false`.
5. **Cadastrar depoimentos reais (`testimonialsSection.items`):**
   - Enquanto `items` estiver vazio (`[]`), a página exibe o bloco honesto **"Avaliações dos alunos no Google"** (lembre-se de atualizar `emptyFallback.googleProfileUrl.value` com o link curto oficial da ficha no Google).
   - Para publicar depoimentos na página, adicione objetos seguindo `TestimonialItem`.
   - **Atenção legal:** depoimentos de menores de 18 anos exigem autorização expressa por escrito dos pais ou responsáveis. Só preencha `verificationSource` quando existir avaliação pública real no Google ou autorização arquivada (isso controla o selo `"Verificado"`).
6. **Horários, etapas da aula e Perguntas Frequentes:**
   - Substitua os textos provisórios de `insideClassSection.stages`, `stepsSection`, `locationSection.openingHours` e `faqSection.items` e altere `needsConfirmation: false` para remover os avisos visuais `[CONFIRMAR]`.

---

## 3. Como trocar as fotos da escola e atualizar o logotipo

O projeto **não utiliza fotos de banco de imagens**. Enquanto as fotografias autorais não forem cadastradas, cada área mostra placeholders claros da paleta oficial.

### Passo a passo para inserir fotos reais
1. Exporte as fotos reais da escola em formato otimizado **`.webp`** ou **`.avif`** (recomendado até `300 KB` por imagem) e salve-as na pasta **`public/images/`** (por exemplo: `public/images/fachada.webp`, `public/images/sala-01.webp`).
2. Abra `src/content/site.ts` e atualize os campos correspondentes:
   - **Foto do Hero (`hero.visual`):**
     ```ts
     realPhotoSrc: "/images/fachada.webp",
     realPhotoAlt: "Fachada da Eagle Idiomas na Avenida Santos Dumont, 351, em Londrina",
     ```
   - **Foto ou vídeo real na seção "Aula por dentro" (`insideClassSection.realMedia`):**
     ```ts
     realMedia: {
       kind: "image", // ou "video"
       src: "/images/aula-em-andamento.webp",
       altOrCaption: "Professor conduzindo conversação em turma reduzida na Eagle Idiomas",
     },
     ```
   - **Cards da galeria "Dentro da Eagle" (`gallerySection.items`):**
     - Em cada item da lista (`sala-de-aula`, `recepcao`, `equipe`, `aulas-em-andamento`, `fachada`), troque `photoSrc: null` pelo caminho da foto (ex.: `photoSrc: "/images/sala-01.webp"`) e revise os campos `alt` e `caption`. Proporção recomendada de corte: **vertical `4:5`** (ex.: `1200×1500 px` ou `640×800 px`).

### Substituição recomendada dos arquivos em `public/brand/`
- Os arquivos atuais (`eagle-symbol.png` com `150×150 px` e `eagle-logo-full.png` com `596×335 px`, ambos com fundo branco) são exibidos apenas em tamanho reduzido para evitar perda de nitidez.
- Quando disponível, adicione a versão vetorial **`.svg`** com fundo transparente em `public/brand/` e atualize `brand.assets` e `seo.ogImageSrc` (para Open Graph, o formato ideal de prévia no WhatsApp/redes sociais é uma imagem `1200×630 px` em `public/brand/og-eagle.png`).

---

## 4. Como publicar na Vercel

O projeto já está configurado como página estática (SSG), sem banco de dados, sem segredos e sem variáveis obrigatórias de servidor.

### Publicação via GitHub / GitLab / Bitbucket (recomendado)
1. Suba este repositório para sua conta no GitHub, GitLab ou Bitbucket.
2. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório.
3. Mantenha as configurações detectadas automaticamente pelo preset **Next.js**:
   - **Build Command:** `npm run build`
   - **Output Directory:** *(padrão Next.js)*
   - **Install Command:** `npm install`
4. Clique em **Deploy**. A cada novo commit na branch principal, a Vercel publicará automaticamente uma nova versão estática.
5. Em **Settings → Domains** no painel da Vercel, conecte o domínio oficial da escola e depois atualize `seo.siteUrl` em `src/content/site.ts`.
6. Após publicar, valide os endpoints públicos:
   - `https://<seu-dominio>/sitemap.xml`
   - `https://<seu-dominio>/robots.txt`

---

## 5. Privacidade e LGPD
- Nenhum cookie de rastreamento, pixel publicitário ou iframe externo é carregado automaticamente.
- O formulário de **Contato Rápido** valida os dados exclusivamente no navegador do visitante (via Zod) apenas para compor o link `https://wa.me/5543999093399?text=...` com `encodeURIComponent`.
