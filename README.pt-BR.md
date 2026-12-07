<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenFinder

Dê a ele uma imagem (uma republicação, uma captura de tela, um recorte, uma cópia editada) e ele encontra a cópia maior e mais nítida na web. Para Windows e Linux.

Gratuito e de código aberto. Os downloads são construídos a partir do código neste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por si mesmo](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e então
verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando disponível, em English caso contrário. **Configurações → Idioma** permite alterá-lo a
qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Localizar</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Configurações (tudo desativado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Histórico (desativado inicialmente)</b></td><td></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo, criadas a partir deste código (o pequeno rótulo *Web* ao lado do nome indica o modo de visualização em que foram tiradas). Não há captura de tela dos resultados da pesquisa propositalmente: elas mostrariam imagens de outras pessoas.</sub>

## Primeira inicialização

Na primeira vez que você abrir o aplicativo (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **Dê uma imagem:** um repost, uma captura de tela, um recorte ou uma cópia editada (escolha um arquivo, cole, arraste ou cole um link). Ele procura a **cópia maior e mais nítida** na web e lista o que corresponde, da maior para a menor, com quantos pixels a mais cada uma tem em relação à sua.
- **Mecanismos de busca que você escolhe:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu e Sogou (Baidu e Sogou têm seu próprio índice: sites de papel de parede e reposts que os outros nunca listam). **Nenhum está ativado inicialmente**: selecione-os em *Configurações → Onde procurar*.
- **Durante uma busca, Também tente + <mecanismo>** ao lado dos resultados dos mecanismos executa um mecanismo que você deixou de fora, apenas para essa busca.
- **Filtros acima das cópias encontradas:** *Mostrar* (Todos, Imagem igual, Mais amplo (sem recorte), Cópias editadas), *Tamanho* (Qualquer, Maior que a sua, 2× ou mais, 4× ou mais), *Tipo* (JPG, PNG, WEBP… do que foi encontrado) e *Ordenar* (Maior primeiro, Correspondência mais próxima, Por site). Um filtro apenas oculta: o título diz quantas são mostradas, e **Limpar os filtros** traz todas de volta. Os filtros duram até o aplicativo ser fechado; a ordem é lembrada neste dispositivo.
- **Ocultar um site:** abaixo de cada cópia, **Ocultar <site>** oculta todas as cópias desse site, agora e em pesquisas posteriores (a lista é mantida nas configurações do aplicativo neste dispositivo). *Configurações → Sites ocultos* lista-os; pressione um para mostrá-lo novamente.
- **Pesquisar mais a fundo:** **Pesquisar novamente a partir desta** (na maior cópia) e **Pesquisar a partir desta** (abaixo de cada cópia) procuram essa cópia em vez da sua imagem, com os mecanismos que você ativou. *Configurações → Pesquisar mais a fundo → Também pesquisar uma cópia espelhada* e *Também pesquisar sua parte do meio* (ambos desativados) pedem a cada mecanismo novamente com sua imagem invertida e com seus 70% do meio: mais uma pesquisa por mecanismo, então leva mais tempo e as verificações de robô vêm mais cedo.
- **Como procurar (opcional, desativado):** procurar dentro das páginas que a mostram, incluir recortes e correspondências editadas, mostrar cópias menores também, começar a pesquisar assim que uma imagem for solta; *Quão longe procurar*: Rápido, Normal ou Profundo.
- **Então:** **Salvar** uma cópia (em `C:\Users\<you>\aGolden\aGoldenFinder\Files` no Windows, `~/aGolden/aGoldenFinder/Files` no Linux), copiar, copiar seu link ou abrir a página de onde veio. *Salvar a melhor sozinha quando a pesquisa terminar* é opcional (desativado).
- **Respostas honestas:** se um mecanismo recusar a pesquisa, pedir uma verificação de robô ou não puder ser alcançado, o aplicativo diz isso (por exemplo *"TinEye recusou a pesquisa (erro 405)"*), nunca "nada encontrado".
- **Histórico (opcional, desativado):** *Manter um histórico das minhas pesquisas*: as últimas 25 imagens que você pesquisou, com a maior cópia encontrada, apenas neste dispositivo. Desativado: nada é mantido após uma pesquisa. Desativá-lo pergunta se você deseja excluir o que já foi mantido.
- **Atualizações:** *Verificar se há atualizações* (o botão na parte superior). *Verificar se há atualizações quando o aplicativo abrir* e *Instalar imediatamente quando eu pressionar Verificar se há atualizações* (Configurações → Atualizações) são opcionais (desativados).
- **Sua aparência:** Temas claro, escuro e AMOLED, tamanho do texto, opções da bandeja e *Iniciar com o Windows* (Linux: *Iniciar quando eu fizer login*), todos desativados. No Linux, o ícone da bandeja precisa de suporte ao AppIndicator (no GNOME, uma extensão).

**Tudo começa desligado.** Todo mecanismo de busca e cada opção em Configurações estão desativados na primeira vez que você abre o aplicativo, e ele não se conecta à internet até que você inicie uma busca ou pressione *Verificar atualizações*. O tema segue a configuração clara/escura do seu dispositivo até que você escolha um.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenFinder.exe`** da [última versão](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Execute-o. Não há necessidade de instalação.
3. O arquivo não é assinado digitalmente (isso custa dinheiro anualmente), então o Windows pode exibir *"O Windows protegeu seu computador"*: clique em **Mais informações → Executar de qualquer forma**. Para ter certeza de que o arquivo foi realmente construído a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenFinder.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar o arquivo como programa*, ou `chmod +x aGoldenFinder.AppImage`.
3. Abra-o. Nada para instalar, sem necessidade de direitos de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais recente: `sudo apt install libfuse2t64`).

Ainda não há versão para Android. Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) quando estiver listado.

O .exe e o AppImage são executados de qualquer pasta que você os colocar e podem ser movidos a qualquer momento: o que o aplicativo mantém está em sua própria pasta (veja [Where it keeps things](#where-it-keeps-things)), nunca ao lado dele.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda está em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (suas configurações; seu histórico de pesquisa apenas se você ativar), `Files` (as cópias que você salva, a menos que escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenFinder`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).

**Configurações → Alterar…** escolhe outra pasta; **Usar o padrão** retorna. Quando você altera, o app pergunta se deve mover o que já foi salvo: nada se move de uma pasta que você escolheu (apenas de sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada de sua própria, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que ele afeta no seu PC

### Windows
| | |
|---|---|
| **Lê** | A imagem que você fornece. Nada mais seu. |
| **Observações do aGoldenHub** | Enquanto o app está rodando, ele verifica cerca de duas vezes por segundo por dois pequenos arquivos de anotação em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então fecha normalmente), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a anotação e não lê nada dela; ele também exclui uma anotação restante quando inicia. Nada é enviado online. |
| **Escreve** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (configurações; seu histórico apenas se você ativar) e as cópias que você salva em `C:\Users\<you>\aGolden\aGoldenFinder\Files` (ou a pasta que você escolher). Enquanto uma atualização que você escolheu é instalada: o novo `.exe` ao lado do antigo, trocado no lugar. |
| **Alterações no Windows** | Apenas se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativar. |
| **Direitos de administrador** | Nunca solicitado. |

### Linux
| | |
|---|---|
| **Lê** | A imagem que você fornece. Nada mais seu. |
| **Grava** | `~/aGolden/aGoldenFinder/Settings` (configurações; seu histórico apenas se você ativar) e as cópias que você salva em `~/aGolden/aGoldenFinder/Files` (ou a pasta que você escolher). Durante uma atualização que você escolher, o novo `.AppImage` é baixado ao lado do que você está executando e o substitui. |
| **Alterações no seu sistema** | Apenas se você ativar *Iniciar ao fazer login*: um arquivo em `~/.config/autostart`, removido quando você desativar. |
| **Privilégios de administrador** | Nunca solicitado. |

## O que ele envia pela internet

**Por si só:** nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Ele só verifica se há atualizações quando você pressiona *Verificar atualizações*, ou toda vez que ele abre se você ativar *Verificar atualizações ao abrir o aplicativo*. Ele nunca instala sozinho: você pressiona Atualizar, a menos que você ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (então uma verificação que você inicia instala o que encontra).

Tudo o mais acontece apenas quando você usa o recurso:

- **Uma pesquisa** (apenas quando você inicia uma, com os mecanismos que você ativou): **sua imagem** (ou seu link, se veio de um link) vai para esses mecanismos: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (seu endereço de resultados, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Com *Pesquisar a partir disso*, é essa cópia em vez de sua imagem; com *Pesquisar mais profundamente* ativado, também uma cópia espelhada e a parte do meio de sua imagem. Cada um abre em sua própria janela oculta dentro do aplicativo e é executado como seria em um navegador, com seus próprios scripts e cookies; **os cookies são mantidos apenas na memória e esquecidos quando o aplicativo é fechado**. Os mecanismos veem seu endereço IP, como em qualquer pesquisa.
- **Comparando:** as imagens em seus resultados são baixadas para serem comparadas com a sua; com *Analisar as páginas que o mostram* ativado, as páginas para as quais apontam também são abertas. Para imagens em alguns sites conhecidos (Twitter/X, Reddit, Imgur, Pinterest, links de imagens do Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniaturas do YouTube, ArtStation, 9GAG), ele também tenta o mesmo endereço em tamanho completo do site.
- **Verificações de robô:** se um mecanismo pedir para você provar que não é um robô, o aplicativo diz isso e você pode abrir sua janela para responder você mesmo.
- **Salvar / Copiar:** baixa a cópia que você escolheu, de onde ela estiver.
- **Verificações de atualização:** `github.com`: onde o endereço de "última versão" deste repositório aponta (ou seja, a versão mais recente) e o link de download simples do arquivo quando você pressiona Atualizar. O GitHub não conta nenhum dos dois contra seu limite horário; se algum dia disser "muitos", o aplicativo informa a hora para tentar novamente.
- **Abrir a página:** abre-a em seu navegador, apenas quando você clicar nela.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão exibe um dos outros aplicativos públicos do aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que percorre todos eles. Ambos são
  links simples: nada é carregado ou enviado até que você clique em um.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análises ou servidor de registro.

## Pop-ups e janelas de comando

Toda pergunta e mensagem é uma pop-up própria do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e uma pop-up interna avisa antes, com o que ela faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização**, ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do .exe antigo, abre o app novamente e fecha a si mesmo), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app for fechado).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma pop-up avisa e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows mostra sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (mostrada quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar ela e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhuma outra pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam toda vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula ao build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a análise do VirusTotal (cerca de 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem suas configurações e seu histórico de pesquisa se você o tiver ativado. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e a inicialização com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Cópias que você salvou permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu sempre permanece. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenFinder.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenFinder`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenFinder.AppImage`, então `~/aGolden/aGoldenFinder`. Se você ativou *Iniciar ao fazer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-bit) e Linux (64-bit). Sem versão Android ainda.
- Os mecanismos de busca têm seus próprios termos de uso; o app abre suas páginas da web normais, da mesma forma que você faria. Suas páginas podem mudar, o que pode impedir que um deles funcione até que o app seja atualizado; o app então informa isso.
- Um projeto hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abrir uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dele). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licence

[MIT](LICENSE).

## About

Encontre a cópia maior e mais nítida de uma imagem na web, com os mecanismos de busca de imagem reversa que você escolher. Windows e Linux. Sem conta, sem rastreamento.
