<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Dê uma imagem (um repost, um screenshot, um recorte, uma cópia editada) e ele encontra a cópia mais grande e nítida da web. Para Windows e Linux.

Gratuito e de código aberto. Os downloads são gerados a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por conta própria](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o inglês, foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, onde cada idioma é escrito em seu próprio nome. Todo o texto está dentro do próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Encontrar"></a><br><b>Encontrar</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Configurações (tudo desligado)"></a><br><b>Configurações (tudo desligado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Histórico (desligado no início)"></a><br><b>Histórico (desligado no início)</b></td><td></td></tr>
</table>

<sub>As capturas de tela são da própria interface do aplicativo, geradas a partir deste código (o pequeno rótulo *Web* ao lado do nome é o modo de pré-visualização em que foram capturadas). Não há, de propósito, nenhuma captura de tela dos resultados de busca: elas mostrariam fotos de outras pessoas.</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre todas as configurações: um caminho de etapas pelo qual você pode pular, com as configurações de cada etapa em cartões grandes mostrando o que você alterou e **Desfazer**, Voltar e Avançar sempre visíveis; se fechado pela metade, ele abre novamente na mesma etapa. Nada muda a menos que você mude; **Manter tudo e começar** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** mostra novamente. **Trazer configurações de outro aplicativo aGolden** (desligado, mostrado apenas quando outro aplicativo aGolden neste computador salvou suas escolhas) copia o tema, o idioma, a barra aGoldenHub e os interruptores de janela daquele aplicativo. **Perguntar antes de sair** (Configurações, desligado) faz com que o X e Sair perguntem primeiro.

Para pesquisar, duas coisas precisam estar ligadas: **Configurações → AI/Internet → Internet** (desligado inicialmente) e pelo menos um mecanismo em **Configurações → Onde procurar** (nenhum inicialmente).

## O que ele faz

- **Dê uma imagem:** uma republicação, uma captura de tela, um recorte ou uma cópia editada (escolha um arquivo, cole, solte ou cole um link). Ele procura a **cópia maior e mais nítida** na web e lista o que corresponde, da maior para a menor, indicando quantos pixels a mais cada uma tem em relação à sua. **Várias imagens ou uma pasta inteira** ficam em uma fila e são pesquisadas uma após a outra. Pressione a pré-visualização da sua imagem, ou de uma cópia, para vê-la maior.
- **A tela Encontrar:** em uma janela larga, os motores e os interruptores *Como procurar* ficam à esquerda, a zona de soltura no meio com como funciona, e suas últimas pesquisas à direita (apenas quando o Histórico está ativado).
- **Comparar:** sua imagem sobreposta a uma cópia encontrada, dividida por um controle que você arrasta; a roda do mouse dá zoom nas duas juntas. **Comparar, janela inteira** na melhor cópia, **Comparar** sob cada cópia.
- **De onde vem:** com *Verificar dentro das páginas que a mostram* ativado, a melhor cópia mostra a **publicação mais antiga** (a página mais antiga que fornece uma data) e o **autor provável** (o nome que a página fornece). Eles vêm das próprias páginas: a página mais antiga encontrada nem sempre é a primeira publicação.
- **Preferir cópias sem marca d'água ou borda (opcional, desativado):** as cópias são comparadas entre si; uma que corresponde às outras em todos os lugares é marcada como **Limpa** e escolhida primeiro, uma com logotipo, texto adicionado ou moldura é marcada como **Marcada?** (nunca oculta). É necessário pelo menos três cópias e pode estar errado.
- **A Biblioteca:** **Manter na Biblioteca** salva uma cópia na sua pasta e a lista na aba Biblioteca com a origem, apenas neste dispositivo (até 400 imagens). Pastas dentro da Biblioteca (rótulos: os arquivos permanecem onde foram salvos), uma caixa de pesquisa e ordenação; em cada imagem: renomear, abrir a página de origem, **Procurar por uma maior**, mover para uma pasta, remover (o arquivo permanece). *Manter a melhor cópia na Biblioteca quando a pesquisa terminar* (Configurações → Salvando) é opcional (desativado).
- **Área de transferência e botão direito (opcional, ambos desativados):** **Oferecer uma pesquisa quando eu copiar uma imagem**: quando você traz o aplicativo para a frente e a área de transferência contém uma imagem, uma linha oferece para procurá-la (a área de transferência é lida apenas então, e nada é pesquisado até você pressionar). **"Encontrar a maior com aGoldenFinder" no menu de botão direito do Windows** (Windows) adiciona uma linha ao menu dos arquivos de imagem, após uma janela pop-up que diz o que ela faz. Uma imagem passada dessa forma, ou solta no arquivo do aplicativo, é pesquisada.
- **✨ Chute da IA (opcional, desativado; Configurações → IA/Internet começa em Desativado):** a IA que você escolher olha para uma pequena cópia da sua imagem, diz o que é e de onde vem, e suas palavras são pesquisadas também no Bing Images: isso frequentemente encontra o original. Quem responde é sua escolha: **Claude** (sua própria chave, `api.anthropic.com`), **OpenRouter** (sua própria chave, `openrouter.ai`; modelos gratuitos são executados por provedores que podem reter o que você envia, e o cartão diz isso), **Outro serviço** (qualquer endereço e chave compatíveis com OpenAI que você digitar) ou **Neste PC (Ollama)** (`127.0.0.1:11434`: nada sai do seu computador). Vários podem ser marcados: cada ✨ então pergunta qual um responde. Cada cartão diz para onde vai e o que é enviado.
- **Motores de pesquisa que você escolhe:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu e Sogou (Baidu e Sogou têm seu próprio índice: sites de papel de parede e republicações que os outros nunca listam). **Nenhum está ativado no início**: escolha-os em *Configurações → Onde procurar*.
- **Durante uma pesquisa, Também tentar + <motor>** ao lado dos resultados dos motores executa um motor que você desativou, apenas para aquela pesquisa.
- **Filtros acima das cópias encontradas:** *Mostrar* (Todas, Mesma imagem, Mais larga (sem recorte), Cópias editadas), *Tamanho* (Qualquer, Maior que a sua, 2× ou mais, 4× ou mais), *Tipo* (JPG, PNG, WEBP… do que foi encontrado) e *Ordenar* (Maior primeiro, Correspondência mais próxima, Por site). Um filtro apenas oculta: o título diz quantas são mostradas, e **Limpar os filtros** traz todas de volta. Os filtros duram até o aplicativo fechar; a ordenação é lembrada neste dispositivo.
- **Ocultar um site:** sob cada cópia, **Ocultar <site>** oculta todas as cópias daquele site, agora e em pesquisas posteriores (a lista é mantida nas configurações do aplicativo neste dispositivo). *Configurações → Sites ocultos* lista-os; pressione um para mostrá-lo novamente.
- **Pesquisar mais a fundo:** **Pesquisar novamente a partir desta** (na cópia maior) e **Pesquisar a partir desta** (sob cada cópia) procuram aquela cópia em vez da sua imagem, com os motores que você ativou. *Configurações → Pesquisar mais a fundo → Também procurar uma cópia espelhada* e *Também procurar a parte central* (ambos desativados) pedem a cada motor novamente com sua imagem invertida, e com seus 70% centrais: uma pesquisa a mais por cada motor, então leva mais tempo e verificações de robô chegam mais cedo.
- **Como procurar (opcional, desativado):** verificar dentro das páginas que a mostram, incluir correspondências recortadas e editadas, mostrar cópias menores também, começar a pesquisar assim que uma imagem é solta; *Quão longe procurar*: Rápido, Normal ou Profundo.
- **Então:** **Salvar** uma cópia (para `C:\Users\<you>\aGolden\aGoldenFinder\Files` no Windows, `~/aGolden/aGoldenFinder/Files` no Linux), mantê-la na Biblioteca, copiá-la, copiar seu link ou abrir a página de onde veio. *Salvar a melhor sozinha quando a pesquisa terminar* é opcional (desativado).
- **Respostas honestas:** se um motor recusar a pesquisa, pedir uma verificação de robô ou não puder ser alcançado, o aplicativo diz isso (por exemplo *"TinEye recusou a pesquisa (erro 405)"*), nunca "nada encontrado".
- **Histórico (opcional, desativado):** *Manter um histórico das minhas pesquisas*: as últimas 25 imagens que você procurou, com a maior cópia encontrada, apenas neste dispositivo. Desativado: nada é mantido após uma pesquisa. Desativar pergunta se deve excluir o que já foi mantido.
- **Atualizações:** *Verificar atualizações* (o botão no topo) abre uma tela com cada etapa; o que está acontecendo agora permanece no topo. Um download de atualização que é interrompido, não é um programa, ou não cabe em um disco cheio é recusado e diz por quê. *Verificar atualizações quando o aplicativo abrir* e *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações) são opcionais (desativados).
- **Seu visual:** temas Claro, Escuro e AMOLED, tamanho do texto, movimento, opções da bandeja e *Iniciar com o Windows* (Linux: *Iniciar quando eu fizer login*), todos desativados. No Linux, o ícone da bandeja precisa de suporte a AppIndicator (no GNOME, uma extensão). As abas (Encontrar, Biblioteca, Histórico) ficam na linha superior ao lado do nome, Configurações à direita. O tamanho do texto é o zoom real da janela: em 150% ou 200% a linha superior permanece uma linha (as coisas do próprio aplicativo encurtam primeiro, depois Verificar atualizações e Configurações se tornam ícones), e janelas pop-up e mensagens permanecem dentro da janela.
- **Telas de toque:** deslize para a esquerda ou para a direita para mudar de aba.

**Tudo começa desligado.** Todo mecanismo de busca e toda chave em Configurações estão desligados na primeira vez que você abre o app, **Internet** (Configurações → AI/Internet) está desligada e **Who answers ✨** está em **Off**, e o app não vai online até você ligar Internet e iniciar uma busca, ou pressionar *Check for updates*. O tema segue a configuração de claro / escuro do seu dispositivo até você escolher um.

## Configurações

- **Em uma janela larga** Configurações é um painel: cada grupo é um cartão, em 2 ou 3 colunas, **AI/Internet** primeiro, uma busca no topo (ela também encontra correspondências próximas), e Updates e a Danger zone na parte inferior. **Onde o app está** mostra o .exe (AppImage) com **Mostrar** e **Mover…** (Iniciar com Windows e os atalhos o seguem).
- **AI/Internet:** **Internet** começa desligada. Enquanto está desligada, nada no app vai para a internet, exceto verificações de atualização (elas têm seus próprios interruptores): nenhuma busca, nenhum link, nenhum backup WebDAV, nenhuma IA exceto On this PC (Ollama). Desligá-la lista primeiro o que para. **Quem responde ✨** começa em **Desligado** (nenhum botão ✨ em lugar nenhum, nada é enviado para uma IA).
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do app (suas chaves apenas em uma cópia bloqueada com senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando está conectada) ou **WebDAV / Nextcloud** (apenas enquanto Internet está ligada), a cada alteração, uma vez por dia ou apenas quando você pressionar. **Bloquear com uma senha** criptografa a cópia (AES-256-GCM, chave derivada da sua senha com scrypt); **Comparar** mostra o que uma cópia alteraria e **Restaurar** a recupera (apenas os nomes das configurações do próprio app são gravados). As cópias são mantidas em `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) e nos lugares que você escolheu.
- **Logs:** o app mantém uma lista curta dos próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, endereços de e-mail e internet, chaves) e a mostra antes de você salvar.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenFinder.exe`** da [última versão](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Execute-o. Nada a instalar.
3. O arquivo não possui assinatura digital (isso custa dinheiro todo ano), então o Windows pode exibir *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar assim mesmo**. Para ter certeza de que o arquivo foi realmente compilado a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenFinder.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar arquivo como programa*, ou `chmod +x aGoldenFinder.AppImage`.
3. Abra-o. Nada para instalar, sem privilégios de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais novo: `sudo apt install libfuse2t64`).

Ainda não há versão para Android. Ou instale-o do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) assim que ele for listado.

O .exe e o AppImage funcionam a partir de qualquer pasta onde você os colocar, e você pode movê-los a qualquer momento: o que o app mantém está
na própria pasta dele (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (suas configurações, a lista da Library com uma pequena pré-visualização de cada imagem, suas chaves de IA, se você adicionar alguma, criptografadas, `logs` com os próprios erros; seu histórico de busca apenas se você ativá-lo), `Files` (as cópias que você salva ou mantém na Library, a menos que escolha outra pasta), `Backups` (apenas se você usar Backup) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenFinder`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  a pasta antiga é removida apenas após a verificação da cópia. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são mantidas criptografadas:** no Windows com a própria proteção do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).

**Configurações → Change…** escolhe outra pasta; **Use the default** volta. Quando você altera, o app pergunta se deve mover o que já está salvo: nada é movido de uma pasta que você escolheu (apenas da própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **This app's folder** → **Open** mostra a própria pasta do app, e **Where the app is** → **Show** mostra o próprio .exe (AppImage); **Move…** copia-o para uma pasta que você escolher e reinicia a partir dela (Iniciar com o Windows e seus atalhos para ele o seguem; o arquivo antigo é excluído assim que o novo for executado; suas configurações e arquivos permanecem onde estão).

## No que ele mexe no seu PC

### Windows
| | |
|---|---|
| **Reads** | As imagens que você fornece (também uma entregue pela entrada do menu de clique direito ou solta no arquivo do aplicativo). A área de transferência apenas quando você pressiona Colar, ou quando você traz o aplicativo para a frente com *Oferecer uma pesquisa quando eu copiar uma imagem* ativado. Na configuração inicial, o `Settings\look.json` de outros aplicativos aGolden neste computador (tema, idioma, barra do aGoldenHub, alternadores de janela), apenas para oferecer **Trazer configurações de outro aplicativo aGolden**. Nada mais seu. |
| **Notes from aGoldenHub** | Enquanto o aplicativo está em execução, ele procura aproximadamente duas vezes por segundo por dois pequenos arquivos de notas na própria pasta `Settings`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o aplicativo, ou por uma segunda cópia deste aplicativo quando você escolhe seu **Forçar fechamento** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no aplicativo lá enquanto ele já está aberto (ele vem para a frente). O aplicativo exclui a nota e não lê nada dela; ele também exclui uma nota restante quando inicia. Nada vai para a internet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (configurações, a lista da Biblioteca, suas chaves de IA criptografadas, `logs\errors.txt`, e `look.json` com o tema, idioma, barra do aGoldenHub e alternadores de janela deste aplicativo para que a configuração inicial de outro aplicativo aGolden possa oferecê-los; seu histórico apenas se você ativá-lo), as cópias que você salva ou mantém em `C:\Users\<you>\aGolden\aGoldenFinder\Files` (ou a pasta que você escolher), e as cópias do Backup em `Backups` e nos locais que você escolheu (apenas se você ativar o Backup). Enquanto uma atualização que você escolheu é instalada: o novo `.exe` ao lado do antigo, trocado no lugar. |
| **Changes to Windows** | Apenas se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativa. Apenas se você ativar a entrada do menu de clique direito: uma chave na parte do registro do seu próprio usuário (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), escrita com o próprio `reg.exe` do Windows e removida quando você desativa, Reinicia ou Desinstala; se você mover o .exe, a entrada o segue. |
| **Administrator rights** | Nunca solicitadas. |

### Linux
| | |
|---|---|
| **Reads** | As imagens que você fornece (também uma solta no arquivo do aplicativo). A área de transferência apenas quando você pressiona Colar, ou quando você traz o aplicativo para a frente com *Oferecer uma busca quando eu copio uma imagem* ativado. Na configuração inicial, o `Settings/look.json` de outros aplicativos aGolden neste computador, apenas para oferecer **Trazer configurações de outro aplicativo aGolden**. Nada mais seu. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (configurações, a lista da Biblioteca, suas chaves de IA no cofre de chaves do sistema, `logs/errors.txt`, `look.json`; seu histórico apenas se você ativá-lo), as cópias que você salva ou mantém em `~/aGolden/aGoldenFinder/Files` (ou a pasta que você escolher), e as cópias do Backup em `Backups` e nos locais que você escolheu (apenas se você ativar o Backup). Durante a instalação de uma atualização que você escolheu: o novo `.AppImage` é baixado ao lado do que você executa e renomeado sobre ele. |
| **Changes to your system** | Apenas se você ativar *Iniciar quando eu fizer login*: um arquivo em `~/.config/autostart`, removido quando você desativá-lo. |
| **Administrator rights** | Nunca solicitado. |

## O que ele envia pela internet

**Por si só:** nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Ele só verifica atualizações quando você pressiona *Verificar atualizações*, ou a cada vez que abre se você ativar *Verificar atualizações quando o aplicativo abrir*. Ele nunca instala por conta própria: você pressiona Atualizar, a menos que ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (nesse caso, uma verificação iniciada por você instala o que encontrar).

**Configurações → AI/Internet → Internet começa desligada.** Enquanto está desligada, nada no aplicativo vai para a internet, exceto as verificações de atualização (elas têm seus próprios interruptores): uma busca, um link que você cola, um backup WebDAV e todas as IAs, exceto *Neste PC (Ollama)*, são recusados com uma mensagem que explica o motivo. Desligar primeiro lista o que para.

**Nunca seu próprio PC ou rede doméstica:** antes do aplicativo buscar uma imagem ou uma página, todos os endereços para os quais seu nome aponta são verificados, inclusive após cada redirecionamento, e endereços neste computador ou na sua rede doméstica são recusados.

Tudo o mais acontece apenas quando a Internet está ligada e você usa o recurso:

- **Uma busca** (apenas quando você inicia uma, com os mecanismos que você ativou): **sua imagem** (ou seu link, se ela veio de um link) é enviada para esses mecanismos: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (o endereço dos seus resultados, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Com *Pesquisar a partir daqui*, é essa cópia em vez da sua imagem; com *Pesquisar mais a fundo* ativado, também uma cópia invertida e a parte central da sua imagem. Cada uma abre em sua própria janela oculta dentro do aplicativo e executa como faria em um navegador, com seus próprios scripts e cookies; **os cookies são mantidos apenas na memória e esquecidos quando o aplicativo fecha**. Os mecanismos veem seu endereço IP, como em qualquer busca.
- **Comparando:** as imagens nos resultados são baixadas para serem comparadas com as suas; com *Verificar dentro das páginas que a mostram* ativado, as páginas para as quais elas apontam também são abertas. Para imagens em alguns sites bem conhecidos (Twitter/X, Reddit, Imgur, Pinterest, links de imagem do Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniaturas do YouTube, ArtStation, 9GAG), ele também tenta o endereço em tamanho completo do mesmo site.
- **Verificações de robô:** se um mecanismo pedir para você provar que não é um robô, o aplicativo informa isso e você pode abrir a janela dele para responder você mesmo.
- **Salvar / Copiar / Manter na Biblioteca:** baixa a cópia que você escolheu, de onde ela está. Ao pressionar a pré-visualização de uma cópia, ela é carregada em tamanho completo de lá também. **Procurar por uma maior** na Biblioteca é uma nova busca, com os mecanismos que você ativou.
- **✨ Chute da IA** (apenas quando você escolheu uma IA e ativou o chute): uma pequena cópia da sua imagem é enviada para a IA que você escolheu, com a sua própria chave: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Outro serviço** o endereço que você digitou; com **Neste PC (Ollama)** (`127.0.0.1:11434`) ela nunca sai do seu computador. As palavras com as quais ela responde são então pesquisadas no Bing Images (`www.bing.com`), mesmo quando o Bing não é um dos seus mecanismos.
- **Backup para WebDAV / Nextcloud** (apenas se você adicionar esse local e a Internet estiver ligada): a cópia das configurações é enviada para o endereço que você digitou, com o nome de usuário e a senha do aplicativo que você forneceu.
- **Verificações de atualização:** `github.com`: para onde o endereço de "última versão" deste repositório aponta (essa é a versão mais recente), e o link de download simples do arquivo quando você pressiona Atualizar. O GitHub não conta nenhum dos dois contra seu limite horário; se ele disser "muitos", o aplicativo informa a hora para tentar novamente.
- **Abrir a página:** abre-a no seu navegador, apenas quando você clica nela.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão exibe um dos outros aplicativos públicos da aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desativada inicialmente) adiciona uma barra que percorre esses aplicativos. Ambos são
  apenas links: nada é carregado ou enviado até você clicar em um deles.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análise ou servidor de logs.

## Pop-ups e janelas de comando

Toda pergunta e mensagem é um pop-up próprio do aplicativo, com sua própria aparência. Uma janela de comando só aparece em dois casos, e um pop-up interno do aplicativo avisa antes, explicando o que ele faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows aguarda o fechamento do aplicativo, substitui o antigo .exe pela nova versão, abre o aplicativo novamente e fecha-se) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ele conclui a tarefa depois que o aplicativo foi fechado).

**Sem janela (Windows):** o próprio `reg.exe` do Windows, uma vez quando o app inicia, para ler se a entrada do menu de clique direito está presente (e, se você moveu o .exe, para apontá-la para o novo local), e quando você ativa ou desativa essa entrada. Nada mais é executado.

**Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a fechá-la, uma janela pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows os direitos de administrador (o Windows exibe sua própria pergunta) e fechar aquela cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) possui uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa **Perguntar antes de sair**, e Configurações a reativa. Nenhum outro pop-up possui tal caixa; a Zona de perigo e qualquer operação que mova ou exclua arquivos perguntam a cada vez.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada release é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada release nomeia o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 and VirusTotal:** cada release lista o SHA-256 de cada arquivo e faz link para a varredura no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de registros:** o aplicativo não possui um endereço para enviar logs ou relatórios. Sua própria lista de erros permanece neste computador (Configurações → Logs).
- **Build it yourself:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo-o

> ⚠️ **Reset the app** and **Uninstall** não podem ser desfeitos: eles apagam as configurações, a lista da Library, suas chaves de IA, o log de erros e seu histórico de pesquisa, se você o ativou. **Os arquivos que você salvou permanecem** (assim como as imagens que você manteve na Library), a menos que você marque a caixa abaixo, e as cópias do Backup também (`Backups`, e os locais que você escolheu): exclua-os você mesmo, se quiser que desapareçam.

**Do aplicativo:** Configurações → **Danger zone** (vermelho escuro, recolhido até você abrir). Pressione um botão 3 vezes, então o aplicativo
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente. Ele também remove a entrada do menu de clique com o botão direito e desativa a inicialização com o Windows.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos, a entrada do menu de clique com o botão direito e a inicialização com o Windows (Linux: ao fazer login), então informa
  onde está o .exe (ele também é excluído apenas quando está dentro da pasta do aplicativo; caso contrário, exclua-o você mesmo).
  **As cópias que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do aplicativo é removida apenas se nada ficar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenFinder.exe` onde quer que você o tenha colocado, depois `C:\Users\<you>\aGolden\aGoldenFinder`
(sua pasta `Files` contém o que você salvou e `Backups` as cópias do Backup: mantenha-os se quiser). Se você ativou *Start with Windows* ou a entrada do menu de clique com o botão direito, desative-os primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenFinder.AppImage`, depois `~/aGolden/aGoldenFinder`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`).

## Notas

- Windows 10 / 11 (64 bits) e Linux (64 bits). Ainda não há versão para Android.
- Os mecanismos de busca têm seus próprios termos de uso; o app abre as páginas web normais deles, da mesma forma que você faria. Suas páginas podem mudar, o que pode impedir que um deles funcione até que o app seja atualizado; o app então informa isso.
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Encontrar a maior, mais nítida cópia de uma imagem na web, com os mecanismos de busca reversa de imagem que você escolher. Windows e Linux. Sem conta, sem rastreamento.
