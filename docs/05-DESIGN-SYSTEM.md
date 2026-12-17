# Design System — Essência & Sabor by Juh Luiz

## 1. Identidade Visual (Inovadora & Humana)

O design prioriza uma atmosfera acolhedora, minimalista e moderna. Evita o visual "robótico/futurista" de IA tradicional (tons escuros neon, roxos violeta e brilhos cibernéticos) em favor de uma paleta escura elegante, focada em culinária, clareza e bem-estar.

---

## 2. Ícones (Lucide Icons)

Utilizamos a biblioteca **Lucide** (`lucide-angular` ou via CDN) para manter a iconografia consistente, moderna e altamente legível.

* **Receitas:** `<BookOpen />`
* **Relógio / Horário:** `<Clock />`
* **Categoria:** `<Tag />`
* **Envio de Mensagem:** `<Send />`
* **Confirmação de Sucesso:** `<CheckCircle2 />`
* **Alertas / Avisos:** `<AlertCircle />`
* **Culinária:** `<ChefHat />`

---

## 3. Tokens de Design

### Tipografia

* **Font Family:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
* **H1 (Títulos):** `clamp(2rem, 5vw, 3.5rem)` / Bold (700)
* **Body / Mensagens:** `0.95rem` (15px) / Regular (400) / Line-height: `1.5`
* **Captions e Badges:** `0.75rem` (12px) / Medium (500)

### Paleta de Cores (Dark Premium)

* **Primary (Brand):** `#9CCC65` (Verde natural)
* **Primary Hover:** `#B8D99C`
* **Background:** `#101411` (Preto esverdeado)
* **Card Base:** `#1C241E` (Verde carvão)
* **Border:** `#344238` (Verde cinza escuro)
* **Text Main:** `#FFFFFF` (Branco para alto contraste)
* **Text Muted:** `#B4BDB5` (Cinza claro)
* **Success Tag:** `#253A28` (Fundo) / `#B8D99C` (Texto)

* **Accent:** `#D4AF77` (Dourado)
* Tema escuro padrão em toda a interface, incluindo inputs, modais e chat. Botões verdes com texto `#101411`; foco visível e contraste acessível.

### Bordas e Arredondamento (Soft Rounded)

Todos os elementos interativos e containers utilizam cantos arredondados pronunciados para transmitir suavidade e proximidade:

* **Cards & Modais:** `border-radius: 20px;` (`rounded-2xl`)
* **Balões de Mensagem:** `border-radius: 18px;` (`rounded-xl`)
* **Botões & Inputs:** `border-radius: 12px;` (`rounded-lg`)
* **Badges & Tags:** `border-radius: 9999px;` (`rounded-full`)

---

## 4. Componentes da Interface (UI Components)

### Componente: `HomePage` (Portal editorial de receitas)

* Marca original Essência & Sabor by Juh Luiz, com ícone ChefHat e assinatura #NutriJuhLuiz. Referência de organização: portal TudoGostoso, sem copiar logotipo, textos, imagens ou identidade visual.
* Cabeçalho horizontal com marca à esquerda e pesquisa ampla ao lado; botão Procurar em dourado com texto escuro. Em celular, pesquisa em linha própria.
* Segunda faixa com menu de categorias: Início, Bolos e tortas, Carnes, Aves, Saladas, Massas, Bebidas, Doces e Saudáveis. Usar filtros existentes, sem criar entidades ou endpoints; permitir rolagem horizontal no celular.
* Conteúdo centralizado com largura máxima de 1200px e espaçamento lateral de 24px (16px no celular).
* Três banners fotográficos compactos para categorias, com texto sobreposto legível e links para filtros existentes.
* Banner editorial principal com fotografia gastronômica e chamada “O sabor de viver bem”, botão Ver receitas e fundo escuro.
* Seção Receitas em destaque com fotografias grandes, duas colunas no desktop e uma no celular. Não alegar popularidade sem métricas reais.
* Fundo escuro #101411, cards #1C241E, detalhes dourados #D4AF77 e verde #9CCC65. Usar dourado no logotipo e na pesquisa.
* Rodapé simples com marca e #NutriJuhLuiz. Não criar espaços de publicidade, login ou novas funcionalidades.
* Usar CSS responsivo e componentes Angular reutilizáveis; sem dependências ou endpoints adicionais.

### Componente: `RecipeCard` (Receita)

* Fotografia 16:9, título, categoria, tempo de preparo e ação Ver receita.
* Usar imagens locais autorizadas, com texto alternativo e fallback visual; não depender de serviços pagos nem alterar o modelo de dados para imagens nesta versão.
* Cards escuros, bordas suaves, sombra discreta e transição de 180ms ao passar o mouse; respeitar prefers-reduced-motion.
* Ao abrir a receita, mostrar ingredientes e modo de preparo conforme a API existente.
* Usar dados reais retornados pela API; não inventar resultados.

### Componente: `ChatLauncher` (Assistente)

* Botão flutuante com ícone MessageCircle para abrir o NutriBot; manter o formulário de cadastro acessível.
* Em telas pequenas, abrir painel adaptado à largura disponível.
* Navegação por teclado, foco visível, contraste legível e estados de carregamento, vazio e erro.


### Componente: `ChatBubble` (Conversa)

* **Mensagem do Usuário:**
  * Alinhada à direita.
  * Fundo `#9CCC65` (Verde natural), texto escuro `#101411`.
  * Arredondamento: `border-radius: 18px 18px 2px 18px;`.
* **Mensagem do NutriBot:**
  * Alinhada à esquerda.
  * Fundo `#1C241E`, borda `1px solid #344238`, sombra suave (`box-shadow: 0 4px 6px -1px rgba(0,0,0,0.25)`).
  * Arredondamento: `border-radius: 18px 18px 18px 2px;`.
  * Ícone no topo/avatar: `<ChefHat size={18} color="#9CCC65" />`.

### Componente: `ActionCard` (Card de Receita Cadastrada)

Exibido dentro da conversa quando a skill `salvarReceita` é executada com sucesso.

* **Estrutura Visual:**
  * Container escuro com `border-radius: 20px`, borda `#344238` e padding largo (`20px`).
  * **Cabeçalho:** Badge verde (`<CheckCircle2 size={16} />` + "Receita Cadastrada").
  * **Detalhamento (Lista com Lucide Icons):**
    * `<Tag size={16} />` **Categoria:** Café da manhã
    * `<BookOpen size={16} />` **Receita:** Panqueca de banana
    * `<Clock size={16} />` **Preparo:** 15 minutos
  * **Ação:** Botão arredondado (`rounded-xl`) com fundo verde e ícone `<BookOpen size={16} />` escrito "Ver receita".

### Componente: `InputContainer` (Barra de Envio)

* Input de texto com canto arredondado `rounded-full` ou `rounded-2xl`.
* Botão de envio circular com o ícone `<Send size={18} />`.

---

## 5. Inclusão dos Ícones no Frontend (Exemplo HTML/JS)

```html
<!-- Importação do Lucide Icons no HTML -->
<script src="https://unpkg.com/lucide@latest"></script>

<!-- Exemplo de uso em HTML/JS -->
<div class="card rounded-2xl bg-[#1C241E] p-5 border border-[#344238] shadow-sm">
  <div class="flex items-center gap-2 text-[#9CCC65] font-medium mb-3">
    <i data-lucide="check-circle-2"></i>
    <span>Receita Cadastrada</span>
  </div>
  
  <div class="space-y-2 text-[#FFFFFF]">
    <p class="flex items-center gap-2"><i data-lucide="tag"></i> Café da manhã</p>
    <p class="flex items-center gap-2"><i data-lucide="book-open"></i> Panqueca de banana</p>
    <p class="flex items-center gap-2"><i data-lucide="clock"></i> 15 minutos</p>
  </div>
</div>

<script>
  // Inicializa os ícones do Lucide no projeto
  lucide.createIcons();
</script>
