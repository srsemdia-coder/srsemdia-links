# Página de links — @srsemdia

Criada em 27/12/2026. Publicada na Cloudflare em https://srsemdia.srsemdia.workers.dev/ a partir do repositório https://github.com/srsemdia-coder/srsemdia-links. Não alterar o link da bio sem aprovação explícita do SRS na conversa principal.

## O que é

Página única para a bio do Instagram, na identidade Manchete Quente. Republicar cada post que tenha ação ou fonte, com resumo curto, data, editoria, prazo visível e botões oficiais de cadastro/inscrição, edital/documento e fonte.

Começa com as 3 primeiras pautas de utilidade:

1. Câmara em recesso — retorno em 04/01/2027.
2. Carnaval para comerciantes — pré-cadastro no Sympla de 11 a 14/01/2027.
3. Concurso da Câmara — inscrições de 22/02 a 23/03/2027.

A ordem na página é automática pelo prazo mais próximo (`prazoISO`).

## Arquivos

- `index.html` — estrutura da página.
- `styles.css` — visual Manchete Quente, mobile-first.
- `dados.js` — **itens editáveis**. É aqui que a redação mexe a cada novo post.
- `app.js` — monta os cards a partir de `dados.js` e ordena por prazo.
- `wrangler.jsonc` e `.assetsignore` — configuração da publicação estática na Cloudflare.
- `assets/perfil.svg` — versão vetorial da foto de perfil aprovada, para o repositório ficar só com arquivos de texto.

Sem anúncio, sem rastreamento e sem fonte externa. Só HTML, CSS e JavaScript simples.

## Como atualizar a cada pauta

1. Abrir `dados.js`.
2. Copiar um bloco inteiro de item, colar no topo da lista e trocar os campos:
   - `id`: nome curto sem espaço/acento.
   - `editoria` e `cor`: selo do card.
   - `titulo`, `resumo`, `dataPost`.
   - `prazoTexto`: prazo como o morador lê.
   - `prazoISO`: data final no formato `AAAA-MM-DD`, para ordenar.
   - `fonte`: órgão/documento oficial.
   - `botoes`: lista com `rotulo`, `url`, `tipo` (`acao`, `documento` ou `fonte`) e `nota` opcional.
3. Só incluir botão com **link oficial confirmado na apuração**. Se não confirmar, deixar o item sem botão e sinalizar na conversa principal.
4. Quando o prazo passar, remover o item ou trocar por um aviso de encerrado, conforme decisão editorial.
5. Republicar a pasta na hospedagem escolhida.

## Links verificados nesta versão

Verificação em 27/12/2026, a partir das apurações e das fontes primárias:

- Recesso da Câmara: post oficial @camarasrs de 24/12/2026.
- Carnaval: página oficial da Prefeitura, link do Sympla publicado nela e mapa do evento publicado nela.
- Concurso: página oficial do Instituto IDEAP com edital e retificações.

Nenhuma URL foi inventada. O botão de pré-cadastro do Carnaval aponta para o Sympla oficial, com nota de abertura em 11/01/2027. O botão do concurso aponta para edital/documentos, com nota de abertura das inscrições em 22/02/2027.

## Opções de hospedagem para decidir

Não publicar nem escolher sozinho. Opções para aprovação do SRS:

1. **Linktree ou similar**
   - Prós: rápido, conhecido, fácil de editar pelo celular.
   - Contras: visual limitado, menos controle, pode empurrar plano pago e métricas/rastreamento da plataforma.
2. **Página própria em hospedagem estática gratuita** (por exemplo, Netlify, Vercel ou GitHub Pages)
   - Prós: visual 100% Manchete Quente, rápida, sem anúncio, itens editáveis em `dados.js`.
   - Contras: exige conta/serviço escolhido e um passo de publicação a cada atualização.
3. **Domínio próprio + página própria** (por exemplo, um domínio curto do SRS em dia)
   - Prós: endereço memorável, profissional, independente de plataforma.
   - Contras: custo anual do domínio e configuração inicial de DNS/hospedagem.
4. **Começar simples e migrar depois**
   - Prós: entra no ar rápido para os primeiros posts.
   - Contras: trocar o link da bio depois pode confundir quem salvou o endereço antigo.

Recomendação de trabalho, sujeita à aprovação: página própria estática, porque a identidade já está pronta e o conteúdo é simples de atualizar. Domínio próprio pode vir quando o perfil ganhar tração.

## Uso do emoji de olhos

Usar com moderação. Na página de links, os olhos ficam só na bio aprovada (“A SRS em dia com você 👀”), não no título, rodapé ou em todos os cards. O gesto visual de olhos é reservado para bastidores/story pontual.

## Regra de entrada de item

Item só entra na página de links quando a matéria sair ou estiver agendada com legenda prometendo o link. Atualizar a página de links faz parte do fluxo de agendamento/publicação, nunca antes de a matéria existir para o público. Correção do SRS em 27/12/2026.
