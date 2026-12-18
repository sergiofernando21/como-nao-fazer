/* Banco de questões: 10 casos por módulo, sorteados 5 por rodada.
   s = caso (exemplo concreto), q = pergunta, o = opções, a = índice da certa, why = explicação simples,
   note = nota legal mostrada só depois da resposta, pin = erro da cena a que o caso se refere.
   Tokens {org}, {p0}… são trocados pelo universo escolhido. */
window.QUIZ = {
 "consent": [
  {
   "s": "{p0} vai criar uma conta no {portal}. No formulário, as caixas “Quero receber ofertas de 847 parceiros” e “Autorizo o uso da minha localização em tempo real” já aparecem marcadas. Com pressa, {p0} só clica em “Criar conta”.",
   "q": "{p0} concordou com as ofertas e com a localização?",
   "o": [
    "Sim, porque podia ter desmarcado as caixas",
    "Não, porque não fez escolha nenhuma",
    "Sim, se isso estiver na política de privacidade"
   ],
   "a": 1,
   "why": "Caixa que já vem marcada mostra a escolha de quem fez o site, não a de {p0}. Para valer, a pessoa precisa marcar por conta própria.",
   "note": "LGPD art. 5º, XII: consentimento é manifestação livre, informada e inequívoca. GDPR, Considerando 32: caixas pré-marcadas e silêncio não são consentimento.",
   "pin": "c1"
  },
  {
   "s": "Ao abrir o {portal} para ver o horário do posto de saúde, {p1} encontra uma tela que cobre tudo: “Para ver o conteúdo, aceite todos os cookies”. Só existe o botão “ACEITAR E CONTINUAR”. Não há como recusar.",
   "q": "O que está errado nessa tela?",
   "o": [
    "Nada, cookies são normais em qualquer site",
    "Falta um botão de recusar igual ao de aceitar",
    "O botão deveria ser verde em vez de vermelho"
   ],
   "a": 1,
   "why": "Se a única saída é aceitar, o “sim” não é livre. Recusar o que não é essencial deve ser tão fácil quanto aceitar, e o conteúdo público não pode ficar refém disso.",
   "note": "LGPD art. 9º, §3º; GDPR art. 7(4). O Guia de Cookies da ANPD (2022) recomenda botões de aceitar e rejeitar com o mesmo destaque.",
   "pin": "c2"
  },
  {
   "s": "No rodapé do cadastro do {portal}, em letras miúdas: “Ao criar a conta você concorda com os Termos de Uso e com o uso dos seus dados para quaisquer fins, incluindo venda a terceiros”. {p2} cria a conta para pagar uma taxa.",
   "q": "Esse aviso autoriza {org} a vender os dados de {p2}?",
   "o": [
    "Não, um “sim” para tudo não vale para nada",
    "Sim, porque estava escrito no cadastro",
    "Sim, desde que a venda seja para empresas sérias"
   ],
   "a": 0,
   "why": "Quem concorda precisa saber exatamente com o quê. “Quaisquer fins” não diz nada, e ainda vem escondido no meio dos termos.",
   "note": "LGPD art. 8º, §1º (cláusula destacada) e §4º (autorizações genéricas são nulas). GDPR art. 7(2).",
   "pin": "c3"
  },
  {
   "s": "O {portal} mudou o aviso de cookies. Agora há um botão enorme e colorido “Aceitar tudo” e, no canto, um link cinza e minúsculo “configurar”. Para recusar, {p3} precisa abrir três telas e desmarcar 40 itens.",
   "q": "Esse novo aviso resolve o problema?",
   "o": [
    "Sim, agora existe um jeito claro de recusar",
    "Sim, porque ninguém é obrigado a aceitar",
    "Não, recusar ainda é bem mais difícil"
   ],
   "a": 2,
   "why": "Quando um caminho é um clique e o outro é uma maratona, o site está empurrando a pessoa para o “sim”. Aceitar e recusar devem ter o mesmo peso.",
   "note": "EDPB Diretrizes 03/2022 sobre padrões enganosos (deceptive design) e Guia de Cookies da ANPD (2022).",
   "pin": "c2"
  },
  {
   "s": "{p0} aceitou receber ofertas por e-mail do {portal} e se arrependeu. Para cancelar, o site pede que imprima um formulário, reconheça firma e leve pessoalmente a uma repartição de {city}.",
   "q": "Como deveria ser para cancelar?",
   "o": [
    "Assim mesmo, para evitar cancelamentos por engano",
    "Tão fácil quanto foi aceitar, e de graça",
    "Só depois de um ano inteiro de assinatura"
   ],
   "a": 1,
   "why": "Se aceitar foi um clique, desistir também deve ser. Dificultar a saída é um jeito disfarçado de não deixar a pessoa mudar de ideia.",
   "note": "LGPD art. 8º, §5º: revogação gratuita e facilitada, a qualquer momento. GDPR art. 7(3): tão fácil quanto dar."
  },
  {
   "s": "{org} precisa enviar a cobrança da taxa de lixo para os moradores de {city}. Alguém da equipe sugere: “Antes de mandar, vamos pedir para cada pessoa marcar uma caixa autorizando o uso do endereço”.",
   "q": "{org} precisa dessa autorização para mandar a cobrança?",
   "o": [
    "Não, a cobrança faz parte do serviço",
    "Sim, sem caixa marcada nada pode ser feito",
    "Sim, e quem não marcar fica sem cobrança"
   ],
   "a": 0,
   "why": "Pedir “sim” só faz sentido quando a pessoa pode dizer “não”. Cobrar uma taxa é dever do órgão; fingir que é uma escolha confunde as pessoas.",
   "note": "Consentimento é só uma das bases legais. Aqui cabem cumprimento de obrigação legal e execução de políticas públicas (LGPD arts. 7º, II e III, e 23)."
  },
  {
   "s": "Para reservar um livro na biblioteca pública de {city}, o formulário online exige religião, renda familiar, tipo sanguíneo e uma foto. Sem preencher tudo, o botão “Reservar” não funciona.",
   "q": "O que deveria mudar nesse formulário?",
   "o": [
    "Nada, quanto mais dados, melhor o atendimento",
    "Tornar só a foto opcional e manter o resto",
    "Pedir só o necessário para reservar o livro"
   ],
   "a": 2,
   "why": "Para guardar um livro para alguém, basta saber quem é e como avisar. Cada dado extra é mais coisa para vazar e não melhora a reserva.",
   "note": "Princípio da necessidade: LGPD art. 6º, III; GDPR art. 5(1)(c). Religião e saúde são dados sensíveis (LGPD art. 11)."
  },
  {
   "s": "{p1} deixou o e-mail no {portal} para receber o aviso da campanha de vacinação. Meses depois, começa a chegar no mesmo e-mail propaganda de uma loja parceira de {org}.",
   "q": "{org} podia usar o e-mail assim?",
   "o": [
    "Sim, porque o e-mail já estava no cadastro",
    "Não, o e-mail foi dado só para a vacina",
    "Sim, se a loja for da mesma cidade"
   ],
   "a": 1,
   "why": "O “sim” foi para um uso específico. Usar o dado para outra coisa, ainda mais propaganda de terceiros, exige perguntar de novo.",
   "note": "Princípio da finalidade (LGPD art. 6º, I) e consentimento para finalidade determinada (art. 8º, §4º). Mudança de finalidade exige informar o titular (art. 9º, §2º)."
  },
  {
   "s": "{p2} recebe um e-mail de {org}: “Se você não responder em 7 dias, entenderemos que concorda em compartilhar seus dados com nossos parceiros”. O e-mail cai no spam e ninguém responde.",
   "q": "Depois dos 7 dias, {org} pode compartilhar os dados?",
   "o": [
    "Não, ficar em silêncio não é concordar",
    "Sim, o prazo foi dado e acabou",
    "Sim, mas só com metade dos parceiros"
   ],
   "a": 0,
   "why": "Não responder pode ser esquecimento, spam ou falta de tempo. Concordar exige uma ação clara da pessoa.",
   "note": "GDPR, Considerando 32: silêncio ou inatividade não constituem consentimento. LGPD art. 5º, XII (manifestação inequívoca)."
  },
  {
   "s": "{p3} reclama que nunca autorizou receber mensagens no celular. {org} responde: “Você deve ter clicado em algum lugar, a gente não guarda isso”.",
   "q": "Quem precisa mostrar que a autorização existiu?",
   "o": [
    "{p3}, porque é quem está reclamando",
    "Ninguém, vale a palavra de cada um dos lados",
    "{org}, mostrando o que foi aceito e quando"
   ],
   "a": 2,
   "why": "Quem usa o dado com base no “sim” é quem precisa guardar a prova: data, tela mostrada e o que foi marcado. Sem registro, é como se não houvesse autorização.",
   "note": "LGPD art. 8º, §2º e GDPR art. 7(1): o ônus da prova do consentimento é do controlador."
  }
 ],
 "acesso": [
  {
   "s": "No painel interno de {org}, a lista de acessos mostra {p3} como administrador, com último acesso “ontem”. Só que {p3} saiu da equipe há 8 meses.",
   "q": "O que deveria ter acontecido com essa conta?",
   "o": [
    "Ser desativada no dia da saída",
    "Continuar ativa, caso {p3} volte um dia",
    "Ter só a senha trocada uma vez por ano"
   ],
   "a": 0,
   "why": "Quem saiu não tem mais motivo para entrar. Conta esquecida aberta é uma porta destrancada, e alguém acabou de usá-la ontem.",
   "note": "ISO/IEC 27001 A.5.18 (direitos de acesso) e LGPD art. 46 (medidas de segurança). Integre o desligamento de contas ao RH.",
   "pin": "a1"
  },
  {
   "s": "{p2} faz estágio em {org} e só precisa marcar horários de atendimento. Mesmo assim, recebeu perfil de administrador: pode apagar cadastros, ver salários e mudar senhas de todo mundo.",
   "q": "Qual seria o acesso certo para {p2}?",
   "o": [
    "Administrador, para não precisar pedir ajuda",
    "Só o que é preciso para marcar horários",
    "Nenhum, quem faz estágio não deve usar o sistema"
   ],
   "a": 1,
   "why": "Cada pessoa deve ter só o acesso que a tarefa pede. Assim um erro ou uma senha roubada causa um estrago pequeno.",
   "note": "Mínimo privilégio: ISO/IEC 27001 A.5.15 e A.8.2; LGPD arts. 6º, VII e 46.",
   "pin": "a1"
  },
  {
   "s": "Em {org}, toda a equipe entra no painel com o mesmo login “admin” e senha “admin”, escritos num papel colado no monitor. Numa segunda-feira, 300 cadastros aparecem apagados.",
   "q": "Qual o maior problema nessa situação?",
   "o": [
    "A senha é curta e fácil de adivinhar",
    "O papel com a senha deveria estar numa gaveta",
    "Não dá para saber quem apagou os cadastros"
   ],
   "a": 2,
   "why": "Se todos usam o mesmo login, o sistema só registra “admin”. Cada pessoa precisa do seu próprio acesso para que se saiba quem fez o quê.",
   "note": "ISO/IEC 27001 A.5.16 e A.5.17; LGPD art. 37 (registro das operações) e art. 6º, X (responsabilização).",
   "pin": "a2"
  },
  {
   "s": "{p0} liga para saber do andamento de um pedido. Para confirmar quem é, a tela do atendimento mostra o {doc} inteiro, a renda ({cur} 4.800), uma condição de saúde e o endereço completo.",
   "q": "O que a tela do atendimento precisava mostrar?",
   "o": [
    "Tudo, para o atendimento ser bem completo",
    "Só parte do documento e o número do pedido",
    "Nada, o atendimento deve ser às cegas"
   ],
   "a": 1,
   "why": "Para confirmar identidade e protocolo, um trecho do documento basta. Renda e saúde não ajudam nessa tarefa e ficam expostas a quem passar pela tela.",
   "note": "Princípio da necessidade (LGPD art. 6º, III), dados sensíveis (art. 11) e mascaramento (ISO/IEC 27001 A.8.11).",
   "pin": "a3"
  },
  {
   "s": "{org} passou a esconder o {doc} na tela do atendimento com asteriscos. Mas {p1}, da equipe de TI, mostra que ao copiar o campo e colar no bloco de notas, o número completo aparece.",
   "q": "O que isso mostra?",
   "o": [
    "O número completo nem devia chegar à tela",
    "Basta proibir copiar e colar nessa tela",
    "Está bom, ninguém vai descobrir esse truque"
   ],
   "a": 0,
   "why": "Os asteriscos só disfarçavam: o número inteiro continuava lá. Se a tela não precisa dele, o sistema não deve enviá-lo.",
   "note": "Mascarar no servidor, conforme o perfil de quem acessa, e não só na aparência da página (ISO/IEC 27001 A.8.11; LGPD art. 46)."
  },
  {
   "s": "{p0} abre a própria ficha no {portal}. O endereço da página termina em “ficha=1042”. Por curiosidade, troca para 1043 e aparece a ficha de outra pessoa, com endereço e telefone.",
   "q": "Qual é a falha?",
   "o": [
    "{p0} não deveria mexer no endereço da página",
    "O número 1042 é fácil demais de adivinhar",
    "O site não confere de quem é a ficha"
   ],
   "a": 2,
   "why": "Trocar um número não deveria abrir nada. O sistema precisa checar, a cada pedido, se aquela ficha é de quem está logado.",
   "note": "Falha clássica de controle de acesso (OWASP: IDOR). Números difíceis de adivinhar ajudam, mas não substituem a checagem. LGPD art. 46."
  },
  {
   "s": "{p1} usa no painel de {org} a mesma senha do e-mail pessoal. Essa senha vaza num site de compras, e alguém entra no painel de madrugada com ela.",
   "q": "O que teria barrado o invasor mesmo com a senha certa?",
   "o": [
    "Trocar a senha toda semana, sem falta",
    "Um segundo passo, como um código no celular",
    "Usar uma senha bem maior anotada num caderno"
   ],
   "a": 1,
   "why": "Com um segundo passo, saber a senha não basta: o invasor também precisaria do celular de {p1}. Senhas repetidas vazam juntas.",
   "note": "Autenticação em múltiplos fatores: ISO/IEC 27001 A.8.5; LGPD art. 46. Prefira chaves de acesso (passkeys) resistentes a golpes."
  },
  {
   "s": "{p2} trabalhava no setor de saúde de {org} e mudou para o setor de obras. Três meses depois, ainda consegue abrir prontuários de pacientes pelo sistema.",
   "q": "O que deveria ter sido feito?",
   "o": [
    "Nada, quem já teve acesso segue confiável",
    "Esperar {p2} pedir para remover os acessos",
    "Revisar os acessos na troca de setor"
   ],
   "a": 2,
   "why": "O acesso acompanha a função, não a pessoa. Mudou de tarefa, os acessos antigos devem sair e os novos entrar.",
   "note": "Revisão periódica e em mudanças de função: ISO/IEC 27001 A.5.18. Dados de saúde são sensíveis (LGPD art. 11)."
  },
  {
   "s": "No sistema de {org}, qualquer pessoa da equipe pode clicar em “Exportar tudo” e baixar uma planilha com os 80 mil cadastros da cidade. Ninguém fica sabendo quem baixou nem quando.",
   "q": "Qual seria o jeito mais seguro?",
   "o": [
    "Limitar quem baixa e registrar cada download",
    "Tirar o botão e mandar copiar ficha por ficha",
    "Deixar assim, a equipe é toda de confiança"
   ],
   "a": 0,
   "why": "Baixar a base inteira raramente é necessário. Quando for, deve ser por poucas pessoas e com registro, para dar para rastrear se algo vazar.",
   "note": "LGPD arts. 37 e 46; ISO/IEC 27001 A.8.15 (registros) e A.5.15 (controle de acesso)."
  },
  {
   "s": "{p3}, da equipe de atendimento, fica sabendo que uma pessoa famosa de {city} foi atendida no posto de saúde. Como tem acesso ao sistema, pensa em dar uma olhada na ficha “só por curiosidade”.",
   "q": "{p3} pode abrir a ficha?",
   "o": [
    "Sim, desde que não conte para ninguém",
    "Não, só pode olhar se for para o trabalho",
    "Sim, porque o sistema deixa abrir qualquer ficha"
   ],
   "a": 1,
   "why": "O acesso existe para fazer o trabalho, não para matar curiosidade. Olhar sem motivo já é uso indevido, mesmo que ninguém comente.",
   "note": "Finalidade e necessidade (LGPD art. 6º, I e III). Acessos devem ser registrados e auditados (art. 37; ISO/IEC 27001 A.8.15)."
  }
 ],
 "social": [
  {
   "s": "A central de atendimento de {org} recebe uma ligação: “Oi, aqui é {p0}, perdi meu celular. Pode trocar o e-mail da minha conta para este novo?”. A pessoa do atendimento troca na hora e envia uma senha nova para o e-mail novo.",
   "q": "O que a pessoa do atendimento deveria ter feito?",
   "o": [
    "Confirmar pelo contato já cadastrado antes de trocar",
    "Trocar, já que o nome bate com o cadastro",
    "Trocar só o e-mail e mandar a senha por SMS"
   ],
   "a": 0,
   "why": "Qualquer um pode dizer um nome. Quem controla o e-mail controla a conta, então a troca precisa ser confirmada por um canal que só o dono verdadeiro tem.",
   "note": "Verificação fora de banda e notificação ao contato antigo. ISO/IEC 27001 A.5.16 e A.5.17; LGPD art. 46.",
   "pin": "s1"
  },
  {
   "s": "Para “confirmar” o cadastro, a pessoa do atendimento diz ao telefone: “Seu endereço é {street}, seu {doc} termina em 04 e seu saldo é {cur} 3.200, certo?”. Do outro lado, a pessoa só responde “isso”.",
   "q": "Qual o problema dessa confirmação?",
   "o": [
    "Nenhum, o atendimento foi educado e bem rápido",
    "Quem ligou recebeu os dados sem saber nada",
    "Faltou pedir o {doc} inteiro da pessoa"
   ],
   "a": 1,
   "why": "Quem confirma deve ser quem liga, não o atendimento. Se for um golpista, acabou de ganhar endereço, documento e saldo de presente.",
   "note": "Necessidade e segurança: LGPD art. 6º, III e VII, e art. 46. Peça que o cliente informe; nunca leia os dados para ele.",
   "pin": "s2"
  },
  {
   "s": "Um aviso interno de {org} diz: “Golpes? Nunca aconteceu aqui. Treinamento é perda de tempo”. {p2} recebe um e-mail estranho pedindo a senha do sistema e não sabe se deve contar para alguém, nem para quem.",
   "q": "O que {org} deveria oferecer à equipe?",
   "o": [
    "Nada, cada um se vira com seu próprio e-mail",
    "Um filtro de spam mais forte e pronto",
    "Treino e um jeito fácil de avisar suspeitas"
   ],
   "a": 2,
   "why": "Ninguém reconhece um golpe que nunca viu. E se avisar é complicado, o e-mail suspeito chega a mais gente antes que alguém reaja.",
   "note": "ISO/IEC 27001 A.6.3 (conscientização) e A.6.8 (reporte de eventos); LGPD art. 50 (boas práticas).",
   "pin": "s3"
  },
  {
   "s": "Alguém liga para o atendimento de {org} irritado: “Sou da direção, preciso trocar o e-mail da conta de {p1} agora. Se demorar, você vai se ver comigo!”. Não há como confirmar quem está falando.",
   "q": "Qual a melhor atitude do atendimento?",
   "o": [
    "Seguir a verificação mesmo com a pressão",
    "Fazer a troca, já que é alguém da direção",
    "Trocar e confirmar depois, para não atrasar"
   ],
   "a": 0,
   "why": "Pressa e ameaça são os truques favoritos dos golpistas: servem para a vítima não pensar. Quem é da direção de verdade entende uma verificação.",
   "note": "Engenharia social explora autoridade e urgência. Roteiros de atendimento sem exceções reduzem o risco (ISO/IEC 27001 A.5.17).",
   "pin": "s1"
  },
  {
   "s": "{p3} recebe uma ligação: “Aqui é do {bank}. Detectamos uma compra suspeita. Para cancelar, me diga o código que acabou de chegar por SMS”.",
   "q": "O que {p3} deve fazer?",
   "o": [
    "Passar o código para cancelar a compra",
    "Passar só metade do código, por segurança",
    "Desligar e não passar o código a ninguém"
   ],
   "a": 2,
   "why": "Esse código existe para provar que é você. Quem pede o código quer entrar na sua conta no seu lugar. Na dúvida, ligue você mesmo para o banco.",
   "note": "Cartilha de Segurança para Internet (CERT.br). Bancos e órgãos sérios não pedem códigos de verificação por telefone."
  },
  {
   "s": "{p0} recebe um e-mail: “{portal}: sua inscrição será CANCELADA hoje. Clique aqui para atualizar”. O link leva para “{dom}-atualizacao.net/login”, que parece igual ao site verdadeiro.",
   "q": "Qual é o jeito mais seguro de conferir?",
   "o": [
    "Clicar no link e ver se a página é oficial",
    "Digitar você o endereço do {portal} e ver lá",
    "Responder o e-mail perguntando se é verdade"
   ],
   "a": 1,
   "why": "Uma cópia do site pode ser perfeita. O endereço do link não é o do portal, e a pressa do “hoje” é para você não reparar nisso.",
   "note": "Phishing: urgência e imitação de marca. Use sempre um caminho que você já conhece, nunca o que veio na mensagem."
  },
  {
   "s": "{p1}, que cuida das compras de {org}, recebe uma mensagem de um número novo com a foto da chefia: “Troquei de celular. Preciso que você faça agora um {pay} de {cur} 5.000 para um fornecedor. Depois explico”.",
   "q": "O que {p1} deve fazer antes de qualquer coisa?",
   "o": [
    "Ligar no número antigo da chefia e confirmar",
    "Fazer o pagamento, já que a foto do perfil confere",
    "Pedir mais detalhes pela mesma conversa"
   ],
   "a": 0,
   "why": "Foto e nome qualquer um copia. Confirmar por um canal que você já conhecia é o que separa o pedido real do golpe.",
   "note": "Golpe do “novo número” e fraude do falso executivo. Processos de pagamento devem exigir confirmação por outro canal."
  },
  {
   "s": "No estacionamento de {org}, {p2} encontra um pendrive com a etiqueta “Salários 2026 — confidencial”. Dá vontade de ver de quem é.",
   "q": "Qual a atitude certa?",
   "o": [
    "Ligar no computador do trabalho para achar o dono",
    "Ligar num computador pessoal, para não arriscar",
    "Entregar à TI sem conectar em lugar nenhum"
   ],
   "a": 2,
   "why": "Pendrive “perdido” com etiqueta tentadora é isca clássica: basta conectar para instalar um programa malicioso. A curiosidade é exatamente o que o golpista quer.",
   "note": "ISO/IEC 27001 A.7.10 (mídias de armazenamento) e A.8.7 (proteção contra malware)."
  },
  {
   "s": "Uma pessoa de uniforme, sem crachá, chega à sala dos servidores de {org} com uma caixa de ferramentas: “Vim consertar o ar-condicionado, me deixa entrar rapidinho?”. Ninguém tinha avisado da visita.",
   "q": "O que fazer?",
   "o": [
    "Deixar entrar, o uniforme prova que é da manutenção",
    "Confirmar com a área responsável antes",
    "Deixar entrar e ficar de olho de longe"
   ],
   "a": 1,
   "why": "Uniforme se compra em qualquer loja. Visita não avisada a uma área sensível precisa ser confirmada com quem contratou o serviço.",
   "note": "Pretexting e acesso físico: ISO/IEC 27001 A.7.2 (entrada física) e A.7.4 (monitoramento)."
  },
  {
   "s": "{p3} clicou num link de um e-mail falso e digitou a senha do sistema de {org}. Logo depois percebe o erro, sente vergonha e medo de punição.",
   "q": "Qual a melhor atitude agora?",
   "o": [
    "Ficar quieto e torcer para nada acontecer",
    "Trocar a senha e avisar a TI na hora",
    "Apagar o e-mail para não deixar rastro"
   ],
   "a": 1,
   "why": "Quanto antes a TI souber, menor o estrago: dá para bloquear o acesso e avisar os colegas. Errar acontece; esconder é que agrava.",
   "note": "ISO/IEC 27001 A.6.8 (reporte de eventos). Uma cultura que não pune quem reporta encurta incidentes."
  }
 ],
 "incidente": [
  {
   "s": "No chat da TI de {org}, {p1} avisa: “A planilha com 40 mil cadastros ficou pública no drive por 3 semanas”. A chefia responde: “Tira do ar e não fala nada pra ninguém. Se perguntarem, foi manutenção”.",
   "q": "O que deveria acontecer depois de tirar a planilha do ar?",
   "o": [
    "Seguir a chefia: resolvido, ninguém precisa saber",
    "Avaliar o risco e avisar autoridade e afetados",
    "Esperar para ver se alguém reclama do vazamento"
   ],
   "a": 1,
   "why": "Tirar do ar não desfaz as 3 semanas em que qualquer um podia baixar a planilha. Esconder só impede as pessoas de se protegerem de golpes.",
   "note": "LGPD art. 48: comunicar à ANPD e aos titulares incidentes com risco ou dano relevante. Res. CD/ANPD nº 15/2024: 3 dias úteis. GDPR art. 33: 72 horas.",
   "pin": "i1"
  },
  {
   "s": "Logo depois, a chefia de {org} completa: “E apaga os registros de acesso do drive, pra não dar problema”. Esses registros mostram quem abriu e baixou a planilha nas 3 semanas.",
   "q": "Por que apagar esses registros é uma péssima ideia?",
   "o": [
    "Sem eles, não dá para saber o tamanho do estrago",
    "Não é: registro antigo só ocupa espaço no servidor",
    "Só é ruim se a imprensa descobrir o caso"
   ],
   "a": 0,
   "why": "Os registros são a única forma de saber se a planilha foi copiada e por quem. Apagá-los é jogar fora as pistas e ainda parecer culpado.",
   "note": "Res. CD/ANPD nº 15/2024 exige registrar todo incidente por no mínimo 5 anos. ISO/IEC 27001 A.5.28 (coleta de evidências). Destruir prova agrava a responsabilidade.",
   "pin": "i2"
  },
  {
   "s": "Quatro meses depois do vazamento, os moradores de {city} recebem um e-mail de {org}: “Pode ter havido um evento. Nada a se preocupar”. {p0} lê e fica sem entender nada.",
   "q": "O que mais faz falta nesse aviso?",
   "o": [
    "Um pedido de desculpas mais longo e sincero",
    "O logotipo e a assinatura oficial de {org} no topo",
    "Quais dados vazaram e o que a pessoa deve fazer"
   ],
   "a": 2,
   "why": "Um aviso serve para a pessoa se proteger. Sem saber o que vazou e quais golpes esperar, {p0} não tem o que fazer.",
   "note": "LGPD art. 48, §1º: natureza dos dados, titulares afetados, riscos, medidas tomadas e de mitigação. GDPR art. 34(2).",
   "pin": "i3"
  },
  {
   "s": "A equipe de {org} descobre o vazamento numa segunda-feira. Alguém propõe: “Vamos esperar terminar toda a investigação, uns três meses, e só então avisar, com todos os detalhes”.",
   "q": "Quando as pessoas afetadas devem ser avisadas?",
   "o": [
    "Só quando a investigação estiver completa",
    "Só se o caso aparecer na imprensa ou na TV",
    "Logo, mesmo com informação ainda parcial"
   ],
   "a": 2,
   "why": "Enquanto a equipe investiga, golpistas já podem estar usando os dados. Dá para avisar rápido com o que se sabe e completar depois.",
   "note": "Res. CD/ANPD nº 15/2024: comunicação em 3 dias úteis, com possibilidade de complementar as informações em até 20 dias úteis.",
   "pin": "i3"
  },
  {
   "s": "{p2} esquece num táxi o notebook de trabalho com fichas de 2 mil moradores. O disco estava todo protegido por criptografia, com senha forte, e a conta foi bloqueada à distância em minutos.",
   "q": "O que {org} deve fazer?",
   "o": [
    "Nada, já que ninguém consegue ler os dados",
    "Registrar e avaliar o risco; talvez não precise avisar",
    "Avisar já os 2 mil moradores com urgência, por precaução"
   ],
   "a": 1,
   "why": "Com os dados ilegíveis, o risco às pessoas pode ser baixo e o aviso pode ser dispensado. Mas o caso precisa ficar anotado, com a avaliação feita.",
   "note": "Só incidentes com risco ou dano relevante exigem comunicação (LGPD art. 48). Todos devem ser registrados por 5 anos (Res. CD/ANPD nº 15/2024)."
  },
  {
   "s": "{p1} queria mandar uma planilha com laudos médicos de 300 pacientes para a colega do lado, mas o e-mail foi, por engano, para um fornecedor externo com nome parecido.",
   "q": "Isso é um incidente com dados pessoais?",
   "o": [
    "Sim, mesmo sendo só um engano sem má intenção",
    "Não, porque foi só um descuido da equipe",
    "Não, desde que o fornecedor prometa apagar tudo"
   ],
   "a": 0,
   "why": "O que conta é que dados de saúde chegaram a quem não devia, com ou sem intenção. Pedir ao fornecedor que apague ajuda, mas o caso precisa ser tratado e avaliado.",
   "note": "Incidente inclui acesso não autorizado acidental (LGPD art. 46). Dados de saúde são sensíveis (art. 11) e aumentam o risco."
  },
  {
   "s": "Criminosos invadem os sistemas de {org}, travam os arquivos e mandam um recado: “Paguem {cur} 500 mil ou publicamos os dados de todos os cidadãos”. Alguém diz: “Se pagarmos, resolvemos tudo em silêncio”.",
   "q": "Pagar resolve o problema?",
   "o": [
    "Sim, depois de pagar os dados voltam a estar seguros",
    "Não: nada garante que apaguem, e já vazou",
    "Sim, desde que o pagamento seja feito em sigilo"
   ],
   "a": 1,
   "why": "Os criminosos já têm a cópia e não dão garantia nenhuma. O incidente aconteceu e precisa ser tratado e comunicado como qualquer outro.",
   "note": "Pagar resgate não afasta o dever de comunicar (LGPD art. 48). Backups testados e plano de resposta (ISO/IEC 27001 A.5.24–A.5.26) são a defesa real."
  },
  {
   "s": "Vazaram nome, e-mail, telefone e {doc} dos moradores de {city}. {org} está escrevendo o aviso e precisa incluir uma orientação prática para {p3} e os demais.",
   "q": "Qual a orientação mais útil?",
   "o": [
    "Ficar atento a golpes que usem esses dados",
    "Tirar um {doc} novo o quanto antes, por segurança",
    "Apagar o e-mail e criar outro do zero"
   ],
   "a": 0,
   "why": "Com nome, telefone e documento em mãos, golpistas ligam parecendo convincentes. Saber disso ajuda a pessoa a desconfiar na hora certa.",
   "note": "LGPD art. 48, §1º, VI: medidas para reverter ou reduzir os efeitos do prejuízo. Dados vazados alimentam golpes de engenharia social."
  },
  {
   "s": "Às 3h da manhã, {p2}, de plantão na TI de {org}, vê alguém baixando milhares de fichas com o login de um servidor que está de férias.",
   "q": "Qual o primeiro passo mais sensato?",
   "o": [
    "Esperar a segunda para ver se acontece de novo",
    "Desligar e apagar tudo para limpar os servidores",
    "Bloquear, guardar registros e chamar o responsável"
   ],
   "a": 2,
   "why": "Agir rápido limita o estrago, e guardar os registros permite entender o que aconteceu. Apagar tudo destrói as pistas; esperar deixa o vazamento continuar.",
   "note": "ISO/IEC 27001 A.5.25 e A.5.26 (avaliação e resposta) e A.5.28 (evidências). O prazo de comunicação conta a partir de quando se sabe do incidente."
  },
  {
   "s": "A investigação mostra que a planilha vazou porque qualquer arquivo do drive de {org} podia ser compartilhado com “qualquer pessoa com o link”. A chefia sugere: “Demite quem compartilhou e encerra o assunto”.",
   "q": "O que evita que aconteça de novo?",
   "o": [
    "Demitir quem compartilhou, para servir de exemplo",
    "Proibir a equipe de usar o drive para sempre",
    "Corrigir a configuração e registrar a lição"
   ],
   "a": 2,
   "why": "O problema era o sistema permitir o erro. Trocar a pessoa e manter a falha só espera o próximo vazamento.",
   "note": "Lições aprendidas: ISO/IEC 27001 A.5.27. Segurança por padrão: LGPD art. 46, §2º."
  }
 ],
 "criancas": [
  {
   "s": "No app {app}, da {school}, o perfil de {p0}, de 8 anos, já nasce aberto a qualquer pessoa. Ele mostra foto, turma e um mapa ao vivo com a frase “estou no parque agora”.",
   "q": "Qual é o problema principal dessa tela?",
   "o": [
    "A foto deveria ter uma resolução melhor",
    "Qualquer estranho sabe onde a criança está",
    "O mapa deveria mostrar o endereço de casa também"
   ],
   "a": 1,
   "why": "Mostrar a localização de uma criança em tempo real para qualquer pessoa facilita contato indesejado e até perseguição. O perfil deveria ser fechado e sem localização pública.",
   "note": "LGPD art. 14 (melhor interesse da criança) e ECA Digital (Lei 15.211/2025), que exige proteção por padrão. No GDPR, art. 25 (privacidade por padrão).",
   "pin": "k1"
  },
  {
   "s": "A equipe do {app} vai lançar uma nova versão. Alguém sugere: “Deixa o perfil aberto e quem quiser fecha nas configurações, assim o app cresce mais rápido”.",
   "q": "Qual deveria ser o jeito padrão do perfil de uma criança?",
   "o": [
    "Fechado, e só a família ou a turma veem",
    "Aberto, com aviso de que dá para fechar",
    "Aberto, mas sem foto da criança no perfil"
   ],
   "a": 0,
   "why": "Pouca gente mexe em configuração. Se o padrão é aberto, a maioria das crianças fica exposta. O mais protetor precisa vir ligado desde o início.",
   "note": "Privacidade por padrão: LGPD art. 14 e art. 46, §2º; ECA Digital (Lei 15.211/2025); GDPR art. 25.",
   "pin": "k1"
  },
  {
   "s": "Para jogar o “Quiz das Estrelas” no {app}, {p1}, de 9 anos, precisa preencher nome e telefone dos pais, renda da família e endereço. Sem isso, o botão “Jogar” não funciona.",
   "q": "O jogo pode exigir esses dados para a criança brincar?",
   "o": [
    "Pode, se os pais clicarem em “aceito” antes",
    "Pode, porque o jogo é de graça para todos",
    "Não, um quiz não precisa desses dados"
   ],
   "a": 2,
   "why": "Para responder perguntas num jogo, ninguém precisa saber quanto a família ganha nem onde mora. Exigir isso para liberar o jogo é pedir dado demais de quem não pode dizer não.",
   "note": "LGPD art. 14, §4º: jogos e aplicações não podem condicionar a participação de crianças a dados além do estritamente necessário. Também art. 6º, III (necessidade).",
   "pin": "k2"
  },
  {
   "s": "Às 22h, {p2}, de 10 anos, recebe no {app} a mensagem: “Vimos que você joga muito à noite. Compre 500 gemas!”. O app usou o horário de uso da criança para escolher esse anúncio.",
   "q": "O que está errado nesse anúncio?",
   "o": [
    "Usar o que a criança faz para empurrar compras",
    "O preço das gemas não aparece na mensagem",
    "O anúncio deveria chegar mais cedo, antes de dormir"
   ],
   "a": 0,
   "why": "Observar os hábitos de uma criança para direcionar propaganda se aproveita de quem ainda não sabe se defender de apelos de compra. O problema não é o horário nem o preço.",
   "note": "O ECA Digital (Lei 15.211/2025) proíbe publicidade direcionada por perfilamento de crianças e adolescentes; o CDC art. 37, §2º, considera abusiva a publicidade que se aproveita da deficiência de julgamento da criança.",
   "pin": "k3"
  },
  {
   "s": "No {app}, as “gemas” podem ser compradas com um toque usando o {pay} já salvo da família. {p3} descobre no fim do mês {cur} 600 em compras feitas pelo filho sem perceber.",
   "q": "Qual seria o jeito certo de o app lidar com compras?",
   "o": [
    "Mandar um recibo por e-mail depois da compra",
    "Pedir aprovação do responsável antes de cada compra",
    "Limitar a compras de até {cur} 50 por vez"
   ],
   "a": 1,
   "why": "A criança não deve conseguir gastar sozinha. O recibo chega tarde demais, e um limite baixo ainda deixa o gasto acontecer sem ninguém aprovar.",
   "note": "Medidas recomendadas pelo ECA Digital (Lei 15.211/2025) e pelo CDC: desligar compras sem aprovação do responsável e evitar design que estimule uso compulsivo.",
   "pin": "k3"
  },
  {
   "s": "A {school} quer usar o {app} para enviar a agenda das aulas aos pais. O fornecedor oferece, “de brinde”, ler as mensagens das crianças e montar perfis de interesse para “parceiros comerciais”.",
   "q": "O que a escola deveria fazer?",
   "o": [
    "Aceitar, já que o brinde é de graça",
    "Aceitar, mas avisar os pais depois da entrega",
    "Recusar o brinde e usar o app só para agenda"
   ],
   "a": 2,
   "why": "Tudo o que se faz com dados de crianças deve servir à própria criança. Ler mensagens para vender perfis a parceiros serve ao lucro de outros, não ao aluno.",
   "note": "Princípio do melhor interesse (LGPD art. 14, caput) e finalidade (art. 6º, I). O ECA Digital proíbe perfilamento de crianças para publicidade."
  },
  {
   "s": "Ao criar a conta de {p0} no {app}, o pai recebe um código por mensagem e confirma que é o responsável. Depois disso, o app pede uma foto do {doc} dele, comprovante de renda e certidão de casamento “para garantir”.",
   "q": "O que faz sentido nessa verificação?",
   "o": [
    "O código por mensagem basta; o resto é exagero",
    "Quanto mais documentos, mais segura a criança fica",
    "A certidão é necessária, mas a renda não"
   ],
   "a": 0,
   "why": "Confirmar que um adulto responsável autorizou é importante, mas dá para fazer isso sem juntar uma pasta de documentos. Cada papel a mais vira mais um dado para vazar.",
   "note": "LGPD art. 14, §5º: o controlador deve fazer esforços razoáveis para verificar o consentimento do responsável, “consideradas as tecnologias disponíveis”, sem coleta excessiva (art. 6º, III)."
  },
  {
   "s": "A tela de cadastro do {app} explica o que é coletado num texto de três páginas, cheio de termos jurídicos. As crianças da turma de {p1} clicam em “Li e aceito” sem entender nada.",
   "q": "Como o app deveria explicar o uso dos dados para as crianças?",
   "o": [
    "Com o texto jurídico completo, que é o oficial",
    "Com frases curtas e desenhos que criança entende",
    "Só para os pais, já que criança não precisa saber"
   ],
   "a": 1,
   "why": "Informação que a pessoa não entende não informa. Uma explicação adequada à idade ajuda a criança a saber o que acontece com o que ela compartilha, sem tirar o papel dos pais.",
   "note": "LGPD art. 14, §6º: informações sobre o tratamento devem ser simples, claras e acessíveis, adequadas ao entendimento da criança, com recursos audiovisuais quando adequado."
  },
  {
   "s": "Na festa junina da {school}, alguém da coordenação fotografa as crianças e quer postar no perfil público da escola, com nome completo e turma em cada foto. {p2} pergunta se precisa mesmo dos nomes.",
   "q": "Qual a atitude mais cuidadosa?",
   "o": [
    "Postar com nome e turma, é evento da escola",
    "Sem rosto nem nome, e só se as famílias deixarem",
    "Postar só no grupo de WhatsApp de todos os pais"
   ],
   "a": 1,
   "why": "Foto com nome completo e turma, em perfil público, permite que qualquer pessoa identifique e encontre a criança. Dá para mostrar a festa sem expor quem é quem, e pedindo autorização.",
   "note": "LGPD art. 14 (melhor interesse) e ECA (Lei 8.069/1990), art. 17: direito ao respeito, que inclui a preservação da imagem e da identidade da criança."
  },
  {
   "s": "{p3}, de 15 anos, usa uma rede social de vídeos. Por padrão, qualquer adulto desconhecido pode mandar mensagem direta e ver a lista de amigos do perfil.",
   "q": "Como a configuração padrão deveria ser para adolescentes?",
   "o": [
    "Igual à dos adultos, porque 15 anos já é grande",
    "Aberta, mas com um aviso de “cuidado com estranhos”",
    "Mensagens e amigos fechados para desconhecidos"
   ],
   "a": 2,
   "why": "Adolescentes também merecem proteção extra contra contato de estranhos. Um aviso não substitui uma configuração segura desde o início.",
   "note": "O ECA Digital (Lei 15.211/2025) vale para crianças e adolescentes e exige configurações mais protetivas por padrão. No GDPR, Considerando 38 e art. 25."
  }
 ],
 "transferencia": [
  {
   "s": "Para economizar, a {org} passou toda a base de cidadãos do {portal} para a “NuvemBarata”, um serviço de outro país. A contratação foi feita no cartão corporativo, sem contrato tratando de proteção de dados e sem ninguém avaliar o país de destino.",
   "q": "O que está errado nessa mudança?",
   "o": [
    "Usar nuvem: dado público deve ficar em servidor próprio",
    "Mandar os dados para fora sem nenhuma garantia",
    "Pagar a nuvem no cartão em vez de boleto"
   ],
   "a": 1,
   "why": "Usar nuvem no exterior pode ser permitido, mas só com garantias: contrato com cláusulas de proteção, avaliação do país e controles técnicos. Aqui não houve nenhuma.",
   "note": "LGPD art. 33: transferência internacional só nas hipóteses previstas, como países com nível adequado ou cláusulas-padrão contratuais (Res. CD/ANPD nº 19/2024). No GDPR, arts. 44–46.",
   "pin": "t1"
  },
  {
   "s": "A política de privacidade do {portal} diz apenas: “Seus dados ficam guardados com segurança.” {p0} descobre por uma reportagem que os dados ficam num servidor em outro país.",
   "q": "O que {p0} deveria ter encontrado na política?",
   "o": [
    "Nada a mais: “com segurança” já basta",
    "Só o nome da empresa de nuvem que foi contratada",
    "Para onde os dados vão e com qual garantia"
   ],
   "a": 2,
   "why": "A pessoa tem direito de saber para onde seus dados vão e como estão protegidos lá. “Guardados com segurança” não diz nada sobre isso.",
   "note": "LGPD art. 9º (informação clara) e art. 18, VII. A Res. CD/ANPD nº 19/2024 prevê entregar o texto das cláusulas ao titular que pedir, em até 15 dias. GDPR art. 13(1)(f).",
   "pin": "t2"
  },
  {
   "s": "Toda sexta, alguém da {org} exporta uma planilha com nome, {doc}, endereço e telefone de todos os cidadãos e manda por e-mail para a empresa de atendimento terceirizada, em outro país. Não existe contrato dizendo o que a empresa pode fazer com isso.",
   "q": "Qual seria o jeito mais seguro de a empresa trabalhar?",
   "o": [
    "Usar login próprio e ver só o necessário",
    "Receber a planilha protegida com senha no arquivo",
    "Receber a planilha uma vez por mês, e não toda semana"
   ],
   "a": 0,
   "why": "Planilha por e-mail é copiada, encaminhada e esquecida em caixas de entrada. Acesso controlado ao sistema, mais um contrato com regras claras, mantém o dado sob controle.",
   "note": "LGPD art. 39: o operador (quem trata dados em nome de outro) segue as instruções do controlador. GDPR art. 28 exige contrato. Se descumprir, responde junto (LGPD art. 42, §1º, I).",
   "pin": "t3"
  },
  {
   "s": "A {org} quer contratar uma nuvem estrangeira e pergunta ao fornecedor como os dados serão protegidos. A resposta: “Fique tranquilo, nossos servidores são os melhores do mundo.”",
   "q": "Isso basta para mandar os dados para lá?",
   "o": [
    "Basta, se o fornecedor é grande e conhecido",
    "Não: precisa de garantia por escrito no contrato",
    "Basta, se o fornecedor mandar isso por e-mail"
   ],
   "a": 1,
   "why": "Promessa de vendedor não é garantia. O contrato precisa trazer, por escrito, as regras de proteção que o fornecedor vai cumprir.",
   "note": "A Res. CD/ANPD nº 19/2024 aprovou cláusulas-padrão que devem ser incorporadas ao contrato; o prazo para isso terminou em agosto de 2025.",
   "pin": "t1"
  },
  {
   "s": "{p1}, da equipe da {org}, cola a lista de reclamações dos cidadãos, com nomes e telefones, num site gratuito de tradução para traduzir um relatório. O site é de uma empresa de outro país.",
   "q": "O que aconteceu aqui?",
   "o": [
    "Nada demais, o site só traduziu o texto",
    "Só é problema se o site de tradução for pago",
    "Dados pessoais saíram do país sem garantia"
   ],
   "a": 2,
   "why": "Colar dados num serviço online estrangeiro também é mandar esses dados para fora. Antes de usar, era preciso tirar nomes e telefones ou usar uma ferramenta aprovada pela {org}.",
   "note": "Ferramentas online (tradução, IA, conversão de arquivos) hospedadas fora do país podem configurar transferência internacional (LGPD art. 33)."
  },
  {
   "s": "A {org} guarda o backup do {portal} numa nuvem estrangeira. Os arquivos são embaralhados com uma chave que só a equipe da {org} tem; o fornecedor não consegue ler nada.",
   "q": "Como essa medida ajuda?",
   "o": [
    "Reduz o risco, mas ainda precisa de contrato",
    "Resolve tudo: com isso não precisa de contrato",
    "Não faz diferença nenhuma, o risco é o mesmo"
   ],
   "a": 0,
   "why": "Se só a {org} tem a chave, quem estiver do outro lado vê dados ilegíveis. Isso protege bastante, mas não dispensa as garantias de contrato e a informação às pessoas.",
   "note": "Criptografia com chave sob controle do controlador é medida técnica recomendada na avaliação de risco da transferência (Res. CD/ANPD nº 19/2024; no GDPR, recomendações do EDPB 01/2020)."
  },
  {
   "s": "A empresa estrangeira de atendimento da {org} decide, por conta própria, usar a lista de cidadãos para oferecer um curso de inglês que ela mesma vende.",
   "q": "A empresa pode fazer isso?",
   "o": [
    "Pode, porque os dados já estão com ela",
    "Não, só pode usar para o atendimento combinado",
    "Pode, se oferecer um bom desconto no curso em troca"
   ],
   "a": 1,
   "why": "Quem recebe dados para prestar um serviço só pode usá-los para aquele serviço. Usar para vender outra coisa é desviar a finalidade.",
   "note": "LGPD art. 39: o operador trata dados segundo as instruções do controlador. Se usar para fins próprios, passa a responder como controlador (art. 42). GDPR art. 28(10)."
  },
  {
   "s": "A empresa de nuvem contratada pela {org} subcontrata, sem avisar, outra empresa num terceiro país para fazer a manutenção dos servidores.",
   "q": "O que a {org} deveria ter exigido no contrato?",
   "o": [
    "Nada, a manutenção é problema do fornecedor",
    "Que a subcontratada fosse do mesmo país da {org}",
    "Ser avisada e aprovar antes de subcontratar"
   ],
   "a": 2,
   "why": "Se os dados passam para outra empresa, a {org} precisa saber quem é e se ela segue as mesmas regras. Sem isso, perde o controle de onde os dados estão.",
   "note": "LGPD art. 39 e cláusulas-padrão da Res. CD/ANPD nº 19/2024 (regras para transferências posteriores). GDPR art. 28(2) exige autorização prévia para suboperadores."
  },
  {
   "s": "{p2} pergunta à {org} em quais países seus dados estão guardados. A resposta é: “Essa informação é confidencial por motivos de segurança.”",
   "q": "A resposta está certa?",
   "o": [
    "Não, {p2} pode saber para onde vão seus dados",
    "Sim, segurança vem antes da transparência",
    "Sim, se a {org} garantir que os dados estão protegidos"
   ],
   "a": 0,
   "why": "Dizer em que países os dados estão não coloca o sistema em risco. Detalhes técnicos podem ser reservados, mas o destino dos dados a pessoa pode saber.",
   "note": "LGPD art. 9º e art. 18, VII (informação sobre compartilhamento). A Res. CD/ANPD nº 19/2024 permite ao titular pedir a íntegra das cláusulas usadas."
  },
  {
   "s": "A {org} encerra o contrato com a empresa estrangeira de atendimento. Meses depois, {p3} recebe uma ligação de golpe com dados que só estavam naquela planilha semanal.",
   "q": "O que deveria ter sido previsto no fim do contrato?",
   "o": [
    "Que a empresa guardasse tudo por mais cinco anos",
    "Que a empresa devolvesse ou apagasse os dados e provasse",
    "Nada, depois do fim a culpa é só da empresa"
   ],
   "a": 1,
   "why": "Quando o serviço termina, os dados não podem ficar soltos com quem já não trabalha para a {org}. Devolver ou apagar, com comprovação, fecha a porta.",
   "note": "LGPD art. 16 (eliminação após o fim do tratamento) e art. 39. O contrato de operador deve prever devolução ou eliminação. GDPR art. 28(3)(g)."
  }
 ],
 "direitos": [
  {
   "s": "{p0} quer saber quais dados a {org} guarda sobre si. A página “Fale conosco” do {portal} exige uma carta com firma reconhecida em cartório e o pagamento de uma taxa de {cur} 150.",
   "q": "O que está errado nesse pedido?",
   "o": [
    "Cobrar e complicar algo que devia ser simples e grátis",
    "Nada, a taxa só cobre o trabalho dos servidores",
    "Só a firma reconhecida; a taxa pode ficar"
   ],
   "a": 0,
   "why": "Saber o que uma organização tem sobre você é um direito, e direito não se cobra. A burocracia também afasta quem tem menos tempo ou dinheiro.",
   "note": "LGPD art. 18, §5º: o atendimento aos direitos é sem custos ao titular. GDPR art. 12(5).",
   "pin": "d1"
  },
  {
   "s": "{p1} enviou pelo {portal} um pedido para ver seus dados. A resposta automática diz: “Prazo de resposta: até 180 dias úteis.”",
   "q": "Esse prazo é razoável?",
   "o": [
    "Sim, órgão público tem muito trabalho",
    "Sim, se a resposta vier completa e por escrito",
    "Não, a resposta deveria vir em poucos dias"
   ],
   "a": 2,
   "why": "Quase um ano para dizer que dados você tem sobre alguém é demais. Uma confirmação simples pode sair na hora, e a resposta completa, em cerca de duas semanas.",
   "note": "LGPD art. 19: formato simplificado de imediato; declaração completa em até 15 dias. GDPR art. 12(3): em regra, um mês.",
   "pin": "d2"
  },
  {
   "s": "{p2} criou conta no {portal} em dois cliques. Para excluir, o site diz: “Só por telefone, de segunda a quarta, das 9h às 9h15.”",
   "q": "Qual seria o jeito certo de permitir a exclusão?",
   "o": [
    "Por telefone, mas só em horário comercial",
    "Um botão no site, fácil como criar a conta",
    "Por carta registrada, para ter prova do pedido"
   ],
   "a": 1,
   "why": "Se entrar é fácil, sair também deve ser. Quinze minutos por dia, três dias por semana, é feito para a pessoa desistir.",
   "note": "LGPD art. 18, IV e VI (eliminação). GDPR art. 17. Dificultar de propósito o cancelamento é prática conhecida como “dark pattern”.",
   "pin": "d3"
  },
  {
   "s": "Para responder ao pedido de acesso de {p3}, a {org} exige cópia do {doc}, comprovante de residência, foto segurando o documento, certidão de nascimento e duas testemunhas.",
   "q": "Como a {org} deveria confirmar que é mesmo {p3}?",
   "o": [
    "Com o máximo de documentos, por segurança",
    "Sem pedir nada, para não atrapalhar a pessoa",
    "Só pedindo que entre na conta do {portal}"
   ],
   "a": 2,
   "why": "É preciso ter certeza de quem pede, para não entregar dados ao golpista. Mas exigir uma pilha de papéis é só outro jeito de criar barreira.",
   "note": "A verificação deve ser proporcional ao risco (boa prática ligada à LGPD art. 18, §5º e GDPR art. 12(6)). Exigência excessiva também é “dark pattern”.",
   "pin": "d1"
  },
  {
   "s": "{p0} vê no {portal} que seu endereço está errado: a {org} manda as cartas para a casa antiga. Ao pedir a correção, ouve: “O sistema não deixa alterar.”",
   "q": "O que a {org} deveria fazer?",
   "o": [
    "Corrigir o endereço, como a pessoa pediu",
    "Manter, já que o sistema não permite trocar",
    "Pedir que {p0} volte a morar no endereço antigo"
   ],
   "a": 0,
   "why": "Dado errado prejudica a própria pessoa, como cartas perdidas e cobranças no lugar errado. Limitação do sistema não tira o direito de corrigir.",
   "note": "LGPD art. 18, III: correção de dados incompletos, inexatos ou desatualizados. GDPR art. 16."
  },
  {
   "s": "{p1} pede que a {org} apague todos os seus dados. A {org} precisa guardar por alguns anos os registros de impostos pagos, porque outra lei obriga.",
   "q": "Qual é a melhor resposta da {org}?",
   "o": [
    "Recusar tudo, porque uma parte precisa ser guardada",
    "Apagar o que pode e explicar o que fica e por quê",
    "Apagar tudo, inclusive o que a lei manda guardar"
   ],
   "a": 1,
   "why": "O direito de apagar tem exceções, como uma obrigação legal. Mas a exceção vale só para aquilo, e a pessoa merece uma explicação clara.",
   "note": "LGPD art. 16, I (conservação para obrigação legal) e art. 18, §4º (negativa precisa ser motivada). GDPR art. 17(3)(b)."
  },
  {
   "s": "{p2} quer mudar a conta de {pay} para o {bank} e pede ao banco antigo uma cópia dos seus dados num arquivo que outro sistema consiga ler. O banco manda uma foto borrada de uma tela.",
   "q": "O que {p2} deveria ter recebido?",
   "o": [
    "A mesma foto do extrato, mas com qualidade melhor",
    "Nada, dados do banco pertencem ao banco",
    "Um arquivo que outro serviço consiga importar"
   ],
   "a": 2,
   "why": "A ideia é poder levar seus dados para outro lugar sem recomeçar do zero. Uma foto não serve para isso; um arquivo em formato comum serve.",
   "note": "LGPD art. 18, V (portabilidade, conforme regulamentação) e GDPR art. 20 (formato estruturado, de uso corrente e leitura automática)."
  },
  {
   "s": "{p3} pergunta à {org} com quem seus dados foram compartilhados. A resposta é: “Com parceiros.”",
   "q": "Essa resposta é suficiente?",
   "o": [
    "Não, deveria dizer quem recebeu os dados",
    "Sim, nomes de parceiros são segredo comercial",
    "Sim, desde que os parceiros sejam confiáveis"
   ],
   "a": 0,
   "why": "“Parceiros” pode ser qualquer um. Para a pessoa entender o que aconteceu com seus dados, precisa saber quem os recebeu.",
   "note": "LGPD art. 18, VII: informação das entidades públicas e privadas com as quais o controlador compartilhou dados. GDPR art. 15(1)(c)."
  },
  {
   "s": "{p0} tinha aceitado receber pelo {portal} mensagens sobre eventos culturais. Agora quer parar e clica em “Cancelar”, mas aparece: “Para cancelar, ligue e explique o motivo.”",
   "q": "Como deveria funcionar o cancelamento?",
   "o": [
    "Ligando, para a {org} entender o motivo",
    "Com um clique, tão fácil quanto foi aceitar",
    "Só depois de 12 meses de assinatura"
   ],
   "a": 1,
   "why": "Quem deu permissão pode retirar a qualquer momento, sem dar explicações. Dificultar a saída torna a permissão falsa.",
   "note": "LGPD art. 8º, §5º e art. 18, IX: revogação do consentimento a qualquer momento, por procedimento gratuito e facilitado. GDPR art. 7(3)."
  },
  {
   "s": "A pessoa do atendimento da {org} recebe um pedido de {p1} para ver seus dados. Como não há registro, o pedido fica numa caixa de e-mail e é esquecido. Meses depois, ninguém sabe se foi respondido.",
   "q": "O que ajudaria a {org} a não perder pedidos assim?",
   "o": [
    "Responder só os pedidos que chegarem por carta",
    "Deixar a resposta a critério de cada servidor",
    "Registrar cada pedido com prazo e resposta"
   ],
   "a": 2,
   "why": "Com registro, dá para acompanhar o prazo e provar que a {org} respondeu. Sem ele, pedidos somem e a pessoa fica sem resposta.",
   "note": "Boa prática de conformidade: o registro dos pedidos serve de evidência em fiscalização (LGPD arts. 6º, X — responsabilização — e 19). GDPR art. 5(2).",
   "pin": "d2"
  }
 ],
 "ripd": [
  {
   "s": "A {school} vai instalar câmeras que reconhecem o rosto dos alunos para registrar presença. Na reunião, alguém diz: “Não precisa analisar riscos. O fornecedor garantiu que o sistema é seguro.”",
   "q": "O que está errado nessa decisão?",
   "o": [
    "Nenhum, o fornecedor conhece bem o próprio sistema",
    "Confiar só no vendedor num projeto arriscado",
    "Usar câmeras em vez da lista de chamada em papel"
   ],
   "a": 1,
   "why": "Rosto de criança, coletado todo dia, de muitos alunos, pode causar muito dano se vazar ou for mal usado. Antes de começar, a escola precisa avaliar esses riscos por conta própria, não só ouvir o vendedor.",
   "note": "Esse estudo prévio se chama Relatório de Impacto à Proteção de Dados (RIPD), LGPD art. 38; no GDPR, DPIA (art. 35). Biometria (art. 11) e crianças (art. 14) são gatilhos típicos de alto risco.",
   "pin": "r1"
  },
  {
   "s": "No mesmo projeto das câmeras da {school}, a pergunta que ninguém fez foi: “Precisamos mesmo do rosto das crianças só para saber quem veio à aula?”",
   "q": "Por que essa pergunta importa?",
   "o": [
    "Se der para fazer de modo menos invasivo, prefira",
    "Porque câmera custa mais caro que lista de chamada",
    "Não importa: se a tecnologia existe, pode usar"
   ],
   "a": 0,
   "why": "A chamada pelo professor ou um cartão resolvem o mesmo problema sem guardar o rosto de ninguém. Uma boa análise começa perguntando se o projeto é mesmo necessário.",
   "note": "Necessidade e proporcionalidade: LGPD art. 6º, III. Avaliar alternativas menos invasivas é parte central do RIPD (art. 38) e da DPIA (GDPR art. 35(7)(b)).",
   "pin": "r1"
  },
  {
   "s": "A ata do projeto da {school} diz: “Go-live na segunda. Se pedirem a análise de riscos depois, a gente copia um modelo da internet.”",
   "q": "Qual o problema de fazer a análise só depois?",
   "o": [
    "Nenhum, desde que o documento final fique bem feito",
    "Modelo copiado da internet pode ter direitos autorais",
    "Depois do lançamento, o risco já atingiu as pessoas"
   ],
   "a": 2,
   "why": "A análise serve para mudar o projeto antes que o dano aconteça. Feita depois, e copiada, é só papel para mostrar a quem cobrar.",
   "note": "Privacidade desde a concepção: LGPD art. 46, §2º; GDPR art. 25. A DPIA deve ser feita antes do tratamento (GDPR art. 35(1)).",
   "pin": "r2"
  },
  {
   "s": "Participaram da reunião do projeto: TI, fornecedor e diretoria. A pessoa encarregada de dados da {org}, quem cuida de privacidade e atende as pessoas sobre seus dados, “não foi convidada para não atrasar”.",
   "q": "Por que deixar essa pessoa de fora é ruim?",
   "o": [
    "Ela é quem sabe apontar os riscos às pessoas",
    "Porque é falta de educação deixar alguém de fora",
    "Não é ruim: privacidade é assunto só da equipe de TI"
   ],
   "a": 0,
   "why": "Quem entende de privacidade enxerga problemas que TI e fornecedor costumam ignorar. Deixá-la de fora para “não atrasar” é trocar um atraso pequeno por um problema grande.",
   "note": "LGPD art. 41 e Res. CD/ANPD nº 18/2024 (atribuições do encarregado). No GDPR, o DPO deve ser envolvido desde cedo (art. 38(1)) e consultado na DPIA (art. 35(2)).",
   "pin": "r3"
  },
  {
   "s": "A equipe do {portal} vai mudar a cor dos botões e o texto da página inicial. Alguém sugere fazer uma análise de risco completa de privacidade antes.",
   "q": "Essa análise completa é necessária?",
   "o": [
    "Sim, toda mudança no sistema precisa de análise completa",
    "Sim, porque a nova cor pode afetar os dados guardados",
    "Não, a mudança não altera o uso de dados pessoais"
   ],
   "a": 2,
   "why": "A análise detalhada é para o que pode causar dano real às pessoas. Trocar cor e texto não muda quais dados se coletam nem como são usados.",
   "note": "O RIPD é exigido para tratamentos que possam gerar riscos às liberdades e direitos (LGPD art. 5º, XVII). A Res. CD/ANPD nº 2/2022 traz critérios de alto risco."
  },
  {
   "s": "A {org} quer cruzar a lista de quem recebe auxílio com dados de saúde dos postos e com a conta no {bank} de cada pessoa, para “achar fraudes”. São dados de toda a cidade.",
   "q": "O que faz esse projeto precisar de análise de risco antes?",
   "o": [
    "Muita gente, dados de saúde e de dinheiro juntos",
    "O nome do projeto ser “caça-fraude”, que assusta",
    "O fato de o projeto ser da {org}, um órgão público"
   ],
   "a": 0,
   "why": "Quanto mais gente, mais sensível o dado e mais cruzamentos, maior o estrago se der errado. Uma pessoa pode perder o auxílio por um erro do sistema.",
   "note": "Larga escala, dados sensíveis (saúde) e combinação de bases são critérios de alto risco (Res. CD/ANPD nº 2/2022; GDPR art. 35(3) e listas das autoridades europeias)."
  },
  {
   "s": "A análise de risco das câmeras da {school} mostrou que fotos de rosto ficam guardadas para sempre. A conclusão do documento é: “Risco identificado.” E nada mais acontece.",
   "q": "O que deveria vir depois de achar o risco?",
   "o": [
    "Arquivar o documento para mostrar a quem pedir",
    "Uma ação concreta com responsável e prazo",
    "Esperar alguma reclamação para então decidir o que fazer"
   ],
   "a": 1,
   "why": "Achar o risco é só metade. A análise só protege alguém se cada risco virar uma tarefa com dono e data.",
   "note": "O RIPD deve conter as medidas, salvaguardas e mecanismos de mitigação (LGPD art. 38, parágrafo único). GDPR art. 35(7)(d)."
  },
  {
   "s": "Seis meses depois de lançar as câmeras, a {school} decide usar as mesmas imagens para medir “o humor dos alunos” e avisar os pais. A análise de risco feita no início não fala nada disso.",
   "q": "O que a {school} deveria fazer?",
   "o": [
    "Nada, a análise feita antes continua valendo",
    "Só avisar os pais da novidade pelo aplicativo",
    "Refazer a análise, porque o uso mudou"
   ],
   "a": 2,
   "why": "Ler emoções de crianças é um uso novo, com riscos novos. A análise precisa acompanhar o projeto, não ficar parada no primeiro dia.",
   "note": "O RIPD deve ser revisto a cada mudança relevante (GDPR art. 35(11)). Análise emocional de crianças para induzir comportamento também esbarra no ECA Digital (Lei 15.211/2025)."
  },
  {
   "s": "A análise de risco de um aplicativo da {org} concluiu que, mesmo com todas as proteções, o risco de expor endereços de vítimas de violência continuava alto. A diretoria quer lançar assim mesmo.",
   "q": "Qual é a atitude mais responsável?",
   "o": [
    "Lançar e torcer para não acontecer nada",
    "Não lançar assim e repensar o projeto",
    "Lançar e tirar esse assunto da análise"
   ],
   "a": 1,
   "why": "Às vezes a resposta certa da análise é “não faça assim”. Expor vítimas de violência pode custar vidas.",
   "note": "No GDPR, risco residual alto exige consulta prévia à autoridade antes de começar (art. 36). Na LGPD, a ANPD pode solicitar o RIPD e determinar medidas (art. 38)."
  },
  {
   "s": "Antes de instalar as câmeras, {p0}, da coordenação da {school}, propõe ouvir professores, pais e alunos mais velhos sobre o projeto. {p1}, da TI, acha perda de tempo.",
   "q": "Ouvir a comunidade escolar ajuda em quê?",
   "o": [
    "Em nada, quem decide tudo é a direção da escola",
    "Em achar riscos e saídas que a equipe não viu",
    "Só em deixar todo mundo mais calmo com a mudança"
   ],
   "a": 1,
   "why": "As pessoas afetadas conhecem a rotina e os medos reais, como um pai preocupado com quem vê as imagens. Isso melhora o projeto ou mostra que ele não deve existir.",
   "note": "O GDPR art. 35(9) prevê, quando apropriado, ouvir os titulares ou seus representantes na DPIA. A ISO/IEC 29134 recomenda consulta às partes interessadas."
  }
 ],
 "ia": [
  {
   "s": "{p0} pediu um auxílio da {org} pelo {portal}. Dias depois, a resposta chegou: “NEGADO. O algoritmo decidiu. Não cabe recurso.” Ninguém explicou o que pesou contra.",
   "q": "O que está errado nessa resposta?",
   "o": [
    "Nada: se o sistema decidiu, a decisão é final",
    "Faltou dar os motivos e deixar uma pessoa revisar",
    "Faltou só mandar a resposta por carta registrada"
   ],
   "a": 1,
   "why": "Quando uma máquina decide algo importante sobre alguém, a pessoa tem direito de entender os critérios e de pedir que o caso seja revisto. “O algoritmo decidiu” não é motivo.",
   "note": "LGPD art. 20: direito de pedir revisão de decisões tomadas só com base em tratamento automatizado e de receber informações sobre os critérios. GDPR art. 22 traz regra parecida.",
   "pin": "ia1"
  },
  {
   "s": "Depois do auxílio negado, {p0} liga para a {org} e pede uma revisão. A pessoa do atendimento abre o sistema, clica em “reprocessar” e o mesmo programa devolve o mesmo “NEGADO”.",
   "q": "Isso conta como revisão de verdade?",
   "o": [
    "Sim, o pedido passou de novo pelo sistema",
    "Sim, desde que o novo cálculo seja feito em outro dia",
    "Não: alguém precisa olhar e poder mudar o resultado"
   ],
   "a": 2,
   "why": "Rodar o mesmo programa de novo só repete o erro. Revisão é alguém com conhecimento analisar os fatos e ter poder real de mudar a decisão.",
   "note": "O GDPR (art. 22 e Considerando 71) fala em intervenção humana; na LGPD, o art. 20 garante a revisão e a ANPD pode fazer auditoria quando a empresa se recusa a explicar os critérios (§2º).",
   "pin": "ia1"
  },
  {
   "s": "O chatbot do {portal} mostra, em letras minúsculas no rodapé: “Tudo o que você digitar, incluindo seu {doc}, será usado para treinar nossa IA.” {p1} só queria saber o horário de atendimento e digitou o número do {doc} para se identificar.",
   "q": "Qual é o problema aqui?",
   "o": [
    "Conversas viram treino de IA sem aviso nem escolha",
    "Nenhum: o aviso estava escrito ali na tela, para todos",
    "É só o tamanho da letra; aumentando, fica tudo certo"
   ],
   "a": 0,
   "why": "Quem fala com o atendimento espera ser atendido, não alimentar um robô. Um aviso ilegível não dá chance real de entender nem de recusar; e a letra maior sozinha não resolve a falta de escolha.",
   "note": "Princípios da finalidade e adequação (LGPD art. 6º, I e II) e transparência (art. 9º). Treinar IA com dados pessoais exige base legal e finalidade compatível com o que a pessoa esperava.",
   "pin": "ia2"
  },
  {
   "s": "Um relatório interno da {org} mostra que o sistema nega o auxílio três vezes mais para quem mora na {street}. A equipe responde: “Normal, é o modelo.” O modelo nunca recebe a informação de renda ou cor, só o endereço.",
   "q": "A equipe pode ficar tranquila porque o sistema “não sabe” a renda nem a cor das pessoas?",
   "o": [
    "Sim, sem esses dados não há como discriminar ninguém",
    "Não: o endereço pode indicar renda e cor",
    "Sim, desde que o relatório fique guardado em sigilo"
   ],
   "a": 1,
   "why": "Bairro costuma refletir renda e origem das pessoas. Um sistema pode discriminar mesmo sem ver esses dados, usando outros que andam junto. A diferença tão grande precisa ser investigada.",
   "note": "LGPD art. 6º, IX (não discriminação). Normas como a ISO/IEC 23894 tratam de gestão de riscos em IA, incluindo viés por variáveis substitutas (“proxy”).",
   "pin": "ia3"
  },
  {
   "s": "Antes de colocar no ar um novo sistema que decide quem recebe vaga em creche, a equipe da {org} quer evitar o problema do bairro que aconteceu no auxílio.",
   "q": "Qual é a atitude mais sensata?",
   "o": [
    "Lançar logo e corrigir se alguém reclamar",
    "Esconder o resultado por bairro nos relatórios",
    "Testar se erra mais com algum grupo e acompanhar"
   ],
   "a": 2,
   "why": "Problemas de viés aparecem nos números se alguém olhar. Testar antes e medir depois, por grupo, é a forma de pegar a injustiça antes que ela atinja famílias reais.",
   "note": "Boas práticas de governança de IA (ISO/IEC 42001; AI Act europeu, Reg. 2024/1689, para sistemas de alto risco) pedem testes de equidade e monitoramento contínuo.",
   "pin": "ia3"
  },
  {
   "s": "{p2} trabalha na {org} e, para ganhar tempo, cola num chatbot de IA gratuito da internet uma planilha com nome, {doc} e problemas de saúde de cidadãos, pedindo um resumo.",
   "q": "Qual é o problema dessa atitude?",
   "o": [
    "Nenhum, a ferramenta é famosa e muito confiável",
    "Dados foram a um serviço de fora sem contrato",
    "Só seria problema se a planilha não tivesse senha"
   ],
   "a": 1,
   "why": "Ao colar a planilha, os dados saem da {org} para uma empresa que pode guardá-los, usá-los para treino e levá-los para outro país. Ninguém autorizou nem combinou regras para isso.",
   "note": "Envolve segurança (LGPD art. 46), dados sensíveis de saúde (art. 11) e, muitas vezes, transferência internacional (arts. 33 e seguintes; Res. CD/ANPD 19/2024)."
  },
  {
   "s": "A {org} quer usar uma câmera com reconhecimento facial na entrada da {school} para registrar a presença dos alunos. O fornecedor diz: “é só uma foto, nada demais”.",
   "q": "Como a {org} deveria tratar esse projeto?",
   "o": [
    "Como algo de alto risco, avaliado com cuidado antes",
    "Como algo simples, parecido com uma lista de chamada",
    "Como algo que basta avisar num cartaz na porta da escola"
   ],
   "a": 0,
   "why": "Rosto é um dado que identifica a pessoa para sempre, e aqui são crianças. Um erro ou vazamento não tem volta, então o projeto exige análise séria de riscos, e talvez a conclusão seja não fazer.",
   "note": "Biometria é dado sensível (LGPD art. 5º, II e art. 11) e dados de crianças pedem atenção ao melhor interesse (art. 14). O AI Act europeu restringe fortemente reconhecimento biométrico."
  },
  {
   "s": "{p3} recebe uma ligação de cobrança. Um sistema de pontuação deu nota baixa para seu crédito no {bank}. {p3} pede para saber quais informações levaram à nota, e o banco responde só: “É segredo da empresa.”",
   "q": "O banco pode se recusar a explicar qualquer coisa?",
   "o": [
    "Sim: o segredo da empresa vale mais que tudo",
    "Sim, desde que a nota calculada esteja correta",
    "Não: pode guardar o cálculo, mas dizer o que pesou"
   ],
   "a": 2,
   "why": "A empresa pode guardar a “receita” exata, mas a pessoa tem direito de saber, em linguagem simples, que tipo de informação influenciou a decisão, para poder corrigir um dado errado ou contestar.",
   "note": "LGPD art. 20, §1º: o segredo comercial e industrial limita o detalhamento, mas não elimina o dever de informar critérios; o §2º permite auditoria pela ANPD."
  },
  {
   "s": "Para melhorar o chatbot, a equipe de TI da {org} quer usar as conversas antigas com cidadãos como material de treino da IA.",
   "q": "Qual caminho reduz melhor o risco?",
   "o": [
    "Usar tudo como está, quanto mais dado melhor",
    "Tirar nomes e {doc}, avisar e permitir ficar de fora",
    "Usar só as conversas de quem já reclamou do atendimento"
   ],
   "a": 1,
   "why": "Menos dado identificável significa menos estrago se algo der errado. Avisar e oferecer a saída respeita quem conversou achando que era só atendimento.",
   "note": "Princípios da necessidade e transparência (LGPD art. 6º, III e VI). Pseudonimização e anonimização reduzem riscos (art. 12 e art. 13, §4º)."
  },
  {
   "s": "A {org} instala um sistema que lê currículos e escolhe sozinho quem vai para a entrevista de um concurso temporário. Ninguém da equipe olha os currículos recusados.",
   "q": "O que falta nesse processo?",
   "o": [
    "Conferir as recusas e aceitar pedidos de revisão",
    "Nada, a máquina é imparcial por natureza e não erra",
    "Deixar a máquina decidir também a contratação final"
   ],
   "a": 0,
   "why": "Máquinas aprendem com dados do passado e podem repetir injustiças antigas. Sem ninguém conferir, um erro pode excluir pessoas boas sem que ninguém perceba.",
   "note": "LGPD art. 20 (revisão de decisões automatizadas) e art. 6º, IX (não discriminação). O AI Act europeu classifica IA de recrutamento como alto risco."
  }
 ],
 "publico": [
  {
   "s": "No portal da transparência da {org}, a tabela de servidores mostra o nome de {p0}, o cargo, o salário de {cur} 6.200, o número completo do {doc} e o endereço de casa na {street}.",
   "q": "O que nessa tabela passou do ponto?",
   "o": [
    "Mostrar o salário: isso é assunto particular",
    "Mostrar o {doc} completo e o endereço de casa",
    "Mostrar o nome: a lista deveria ser anônima"
   ],
   "a": 1,
   "why": "A população tem interesse em saber quem trabalha no governo e quanto ganha, porque é dinheiro público. Onde a pessoa mora e o número completo do documento não ajudam a fiscalizar nada e expõem a pessoa a golpes e riscos.",
   "note": "Lei de Acesso à Informação, art. 31 (proteção de informações pessoais) e LGPD art. 6º, III (necessidade). O STF já admitiu a divulgação nominal da remuneração de servidores.",
   "pin": "p1"
  },
  {
   "s": "Um ofício da {org} diz: “Enviamos a base completa da saúde à secretaria de esportes, para divulgar a maratona.” A base tem nome, telefone e doenças de cada paciente.",
   "q": "O que está errado nesse envio?",
   "o": [
    "Nada: tudo faz parte da mesma prefeitura",
    "Faltou só pedir recibo à outra secretaria",
    "Dados de saúde usados para algo fora do tratamento"
   ],
   "a": 2,
   "why": "Quem procurou o posto de saúde deu seus dados para ser atendido, não para receber propaganda de corrida. Estar no mesmo governo não libera qualquer uso: cada uso precisa combinar com o motivo original.",
   "note": "LGPD art. 26 (uso compartilhado entre órgãos exige finalidade específica de política pública), art. 11 (dados sensíveis) e art. 6º, I (finalidade).",
   "pin": "p2"
  },
  {
   "s": "Os registros de acesso do {portal} (quem entrou, quando e de qual conexão) ficam guardados para sempre, e qualquer servidor da {org} pode abrir e consultar por curiosidade.",
   "q": "Qual seria o jeito certo de cuidar desses registros?",
   "o": [
    "Definir prazo de guarda e limitar quem acessa",
    "Apagar todos os registros na hora, para não ter risco",
    "Publicar os registros no site, para ser transparente"
   ],
   "a": 0,
   "why": "Esses registros ajudam a investigar ataques, então apagar tudo é ruim; mas eles também dizem muito sobre as pessoas. O equilíbrio é guardar pelo tempo necessário, com acesso restrito e controlado.",
   "note": "Marco Civil da Internet, arts. 13 e 15 (guarda de registros sob sigilo, por prazo definido); LGPD arts. 15–16 (término do tratamento); ISO/IEC 27001 A.8.15 (registros).",
   "pin": "p3"
  },
  {
   "s": "{p1} trabalha na {org} e tem acesso aos registros do {portal}. Por curiosidade, procura quando o vizinho entrou no site e o que consultou, e comenta isso no grupo da família.",
   "q": "Como a {org} deveria ter evitado isso?",
   "o": [
    "Proibindo grupos de família no celular do trabalho",
    "Limitando quem vê e registrando cada consulta",
    "Confiando que servidor público não faz isso"
   ],
   "a": 1,
   "why": "Se todo mundo pode olhar tudo e ninguém fica sabendo, a curiosidade vira abuso. Acesso só para quem precisa, e com registro de quem olhou, desestimula e permite descobrir o mau uso.",
   "note": "LGPD art. 46 (medidas de segurança) e art. 6º, VII (segurança); ISO/IEC 27001 A.5.15 (controle de acesso) e A.8.15 (registros).",
   "pin": "p3"
  },
  {
   "s": "Um jornalista pede à {org}, pela lei de acesso à informação, a lista de gastos com diárias de viagem. A resposta vem com nome, destino e valor de cada viagem, e também o {doc} e o telefone celular de cada servidor.",
   "q": "Como a {org} deveria ter respondido?",
   "o": [
    "Negando tudo, porque há dados pessoais na lista",
    "Entregando a lista completa, porque o pedido é público",
    "Dando nome, destino e valor, sem {doc} e telefone"
   ],
   "a": 2,
   "why": "Negar tudo esconde o gasto público, que o cidadão tem direito de conhecer. Entregar tudo expõe dados que não ajudam a fiscalizar. O meio-termo é tirar só o que é pessoal e desnecessário.",
   "note": "Lei de Acesso à Informação (Lei 12.527/2011), art. 31, e Decreto 7.724/2012: a parte sigilosa ou pessoal é ocultada e o restante é entregue."
  },
  {
   "s": "Na hora de cadastrar uma família para receber cesta básica, a {org} pede também a religião de cada pessoa e o partido em que votou.",
   "q": "Esses dados deveriam ser pedidos?",
   "o": [
    "Sim, quanto mais o governo souber, melhor ele atende",
    "Não: não servem para a cesta e são muito delicados",
    "Sim, desde que sejam opcionais no formulário"
   ],
   "a": 1,
   "why": "Para dar cesta básica, importa saber quem é a família e se ela precisa de ajuda. Religião e opinião política não mudam isso e podem ser usadas para discriminar.",
   "note": "Religião e opinião política são dados sensíveis (LGPD art. 5º, II); o princípio da necessidade (art. 6º, III) limita a coleta ao mínimo."
  },
  {
   "s": "{p2} vai ao posto da {org} renovar a matrícula do filho na {school} e quer saber o que a prefeitura faz com seus dados. Não há nenhuma informação no {portal} nem no balcão.",
   "q": "O que a {org} deveria oferecer?",
   "o": [
    "Nada, porque o governo não precisa pedir licença a ninguém",
    "Só um telefone geral da prefeitura para dúvidas",
    "Explicar para que usa os dados e um contato responsável"
   ],
   "a": 2,
   "why": "O governo não precisa de autorização para usar dados em serviços públicos, mas precisa ser transparente: dizer o que faz, por quê, e indicar alguém a quem a pessoa possa recorrer (o encarregado de dados, que é o responsável por esse contato).",
   "note": "LGPD art. 23, I e III: órgãos públicos devem informar as hipóteses de tratamento em seus sites e indicar um encarregado (art. 41)."
  },
  {
   "s": "Uma empresa de crédito propõe à {org}: “Nos mandem a lista de quem recebe auxílio, com {doc} e endereço, e em troca damos descontos para a prefeitura.”",
   "q": "A {org} pode aceitar?",
   "o": [
    "Não: dado de cidadão não se troca por vantagem",
    "Sim, se a lista for enviada por um canal seguro",
    "Sim, porque o desconto beneficia todos os moradores"
   ],
   "a": 0,
   "why": "As pessoas deram seus dados para receber um auxílio, não para virar lista de clientes de empresa. Enviar por canal seguro não muda o fato de que o repasse em si é indevido.",
   "note": "LGPD art. 26, §1º: é vedado ao poder público transferir dados a entidades privadas, salvo exceções específicas (como execução descentralizada de política pública), e art. 27 (comunicação à ANPD)."
  },
  {
   "s": "Na sessão pública de uma licitação da {org}, o funcionário lê em voz alta e projeta na tela as propostas, incluindo o endereço de casa e o telefone pessoal do dono de cada pequena empresa.",
   "q": "Qual seria a forma correta?",
   "o": [
    "Fazer a sessão de forma reservada, sem público",
    "Mostrar empresa, preço e proposta, sem dados do dono",
    "Mostrar tudo, sem cortes: licitação é pública"
   ],
   "a": 1,
   "why": "O público precisa ver quem disputa e por quanto, para fiscalizar a compra. Endereço de casa e celular particular não acrescentam nada a isso.",
   "note": "A publicidade da licitação (Lei 14.133/2021) convive com a minimização da LGPD (art. 6º, III): divulga-se o necessário ao controle social."
  },
  {
   "s": "Para escolher onde abrir uma nova creche, a secretaria de educação pede à secretaria de saúde informações sobre nascimentos na cidade.",
   "q": "Qual é a forma mais adequada de atender esse pedido?",
   "o": [
    "Mandar a base completa, com nomes das mães e bebês",
    "Recusar: secretarias não podem trocar informações",
    "Mandar nascimentos por bairro, sem identificar ninguém"
   ],
   "a": 2,
   "why": "Para decidir onde abrir a creche basta saber quantas crianças nasceram em cada região. Ninguém precisa dos nomes. Números agregados resolvem o problema sem expor as famílias.",
   "note": "O uso compartilhado para políticas públicas é permitido (LGPD art. 26), mas deve respeitar a necessidade (art. 6º, III); dados anonimizados ou agregados reduzem o risco (art. 12)."
  }
 ],
 "retencao": [
  {
   "s": "No servidor da {org} há uma pasta chamada “BACKUP_FINAL_v2_AGORA_VAI” com cadastros de cidadãos desde 1998. Ninguém sabe para que servem. A justificativa é: “vai que precisa”.",
   "q": "O que a {org} deveria fazer com esses dados?",
   "o": [
    "Guardar tudo para sempre, por precaução",
    "Ver para que serve cada dado; o resto, apagar",
    "Copiar tudo para um pen drive antes de mexer"
   ],
   "a": 1,
   "why": "Dado guardado sem motivo é só risco: se vazar, expõe pessoas sem trazer benefício nenhum. Cada tipo de dado precisa de um motivo e de um prazo; acabou o prazo, sai da base.",
   "note": "LGPD art. 6º, III (necessidade), arts. 15 e 16 (término do tratamento e eliminação); GDPR art. 5(1)(e) (limitação da conservação).",
   "pin": "rt1"
  },
  {
   "s": "A {org} doou HDs antigos para a {school}. Antes, alguém fez uma “formatação rápida” de 40 segundos. Um aluno curioso instalou um programa gratuito e recuperou planilhas com {doc} e endereço de moradores.",
   "q": "Por que isso aconteceu?",
   "o": [
    "Porque o aluno tinha conhecimento de hacker avançado",
    "Porque doar computadores para escolas é proibido",
    "Porque formatar rápido só esconde os arquivos"
   ],
   "a": 2,
   "why": "A formatação rápida apaga o “índice” do disco, mas o conteúdo continua lá até ser sobrescrito. Qualquer programa gratuito consegue trazer de volta.",
   "note": "ISO/IEC 27001 A.7.14 (descarte seguro de equipamentos) e NIST SP 800-88 (sanitização de mídias); LGPD art. 46 (segurança).",
   "pin": "rt2"
  },
  {
   "s": "{p0} clicou em “Excluir minha conta” no {portal}. Meses depois, recebeu um e-mail da {org} com seu nome e endereço. Descobriu que o botão só marca o cadastro como “inativo”; os dados continuam na base, nos backups e em 14 planilhas.",
   "q": "O que a {org} deveria ter feito ao receber o pedido?",
   "o": [
    "Apagar de vez, exceto o que a lei manda guardar",
    "Só esconder o cadastro da tela, como já tinha feito",
    "Pedir que {p0} faça o pedido de novo, por escrito"
   ],
   "a": 0,
   "why": "“Inativo” continua lá, e as 14 planilhas mostram que ninguém sabia onde os dados estavam. Apagar de verdade exige saber todas as cópias e contar à pessoa o que saiu e o que precisou ficar.",
   "note": "LGPD art. 18, VI (direito à eliminação) e art. 16 (exceções, como obrigação legal); GDPR art. 17 (direito ao apagamento); ISO/IEC 27001 A.8.10.",
   "pin": "rt3"
  },
  {
   "s": "Depois de apagar a conta de {p0} do sistema principal, a equipe de TI da {org} lembra que existem backups do último mês que ainda guardam essa conta. Apagar uma pessoa de dentro de um backup é quase impossível.",
   "q": "Qual é a saída razoável?",
   "o": [
    "Guardar os backups para sempre, sem mexer em nada",
    "Esperar o backup vencer, sem deixar o dado voltar",
    "Apagar na hora todos os backups da {org}"
   ],
   "a": 1,
   "why": "Apagar todos os backups deixa a {org} sem proteção contra falhas. O meio-termo é deixar o backup vencer no ciclo normal e ter um controle para que, se houver restauração, o dado apagado não volte.",
   "note": "Prática aceita por autoridades europeias e alinhada à ISO/IEC 27001 A.8.10 e A.8.13: o backup fica fora de uso até expirar.",
   "pin": "rt3"
  },
  {
   "s": "A {org} vai jogar no lixo uma caixa de fichas de inscrição em papel de um curso que acabou há cinco anos. As fichas têm nome, {doc}, endereço e telefone dos alunos.",
   "q": "Qual é o jeito certo de descartar?",
   "o": [
    "Pôr no lixo reciclável, bem amarrado",
    "Doar como papel de rascunho para a {school}",
    "Triturar ou destruir antes de descartar"
   ],
   "a": 2,
   "why": "Papel no lixo ou usado como rascunho continua legível por qualquer pessoa. Dado pessoal em papel precisa ser destruído, igual ao digital.",
   "note": "A LGPD vale para dados em qualquer meio, inclusive papel (art. 1º). Segurança no descarte: art. 46 e ISO/IEC 27001 A.7.10 e A.7.14."
  },
  {
   "s": "{p1} participou de um processo seletivo da {org} e não foi aprovado. Três anos depois, o currículo completo de {p1}, com foto e endereço, ainda está na pasta compartilhada do setor.",
   "q": "O que a {org} deveria ter combinado desde o início?",
   "o": [
    "Prazo para guardar currículo de quem não passou",
    "Guardar todos para sempre, para futuras vagas",
    "Imprimir os currículos e apagar os arquivos digitais"
   ],
   "a": 0,
   "why": "Depois que a seleção acaba, o currículo de quem não passou perde a utilidade, a não ser por um prazo curto e combinado. Guardar sem prazo é risco sem motivo.",
   "note": "LGPD arts. 6º, III e 15: encerrada a finalidade, os dados devem ser eliminados; se a pessoa autorizou um banco de talentos, vale o prazo informado a ela."
  },
  {
   "s": "A {org} quer saber quantos cidadãos usaram o {portal} por bairro nos últimos dez anos, para planejar serviços. Para isso, mantém nome, {doc} e endereço de todo mundo.",
   "q": "Existe um jeito de guardar menos e ainda ter essa informação?",
   "o": [
    "Não: sem nome e {doc} não dá para contar ninguém",
    "Sim: guardar só contagens por bairro, sem nomes",
    "Sim: guardar tudo, mas num prédio mais seguro"
   ],
   "a": 1,
   "why": "Para planejar por bairro basta saber “quantos”, e não “quem”. Transformar os dados em números que não apontam para ninguém mantém a utilidade e elimina o risco para as pessoas.",
   "note": "LGPD art. 16, IV e art. 12: dados anonimizados podem ser conservados porque deixam de ser dados pessoais, desde que a anonimização não possa ser revertida com esforços razoáveis."
  },
  {
   "s": "Num órgão da {org}, as notas fiscais de compras antigas ocupam espaço. Alguém sugere: “Já que a regra é apagar o que não serve, vamos destruir tudo agora.”",
   "q": "Pode destruir tudo de uma vez?",
   "o": [
    "Sim, quanto antes apagar tudo, melhor e mais seguro",
    "Sim, desde que o servidor esteja cheio de arquivos",
    "Não: alguns papéis têm prazo de guarda obrigatório"
   ],
   "a": 2,
   "why": "Apagar cedo demais também é erro: há documentos que o governo precisa guardar por um tempo para prestar contas. O certo é ter uma tabela dizendo o prazo de cada tipo de documento.",
   "note": "LGPD art. 16, I (conservação para cumprir obrigação legal). No setor público, valem a Lei de Arquivos (Lei 8.159/1991) e as tabelas de temporalidade aprovadas pelo arquivo."
  },
  {
   "s": "O SSD de um notebook da {org} vai ser vendido em leilão. Desde a compra, o disco foi protegido com criptografia, e a chave fica guardada no setor de TI.",
   "q": "Qual é um jeito eficaz de deixar os dados inacessíveis antes do leilão?",
   "o": [
    "Apagar a pasta “Documentos” e esvaziar a lixeira",
    "Destruir com segurança a chave da criptografia",
    "Trocar a senha do usuário do Windows de cada máquina"
   ],
   "a": 1,
   "why": "Sem a chave, o que ficou no disco vira um embaralhado impossível de ler. Apagar pastas ou trocar senha não remove nada do disco.",
   "note": "NIST SP 800-88 reconhece o apagamento criptográfico (crypto erase) como técnica de sanitização, especialmente útil em SSDs, onde sobrescrever nem sempre alcança todas as áreas."
  },
  {
   "s": "O aplicativo {app} da {school} guarda fotos dos alunos em atividades. {p2} terminou o ensino na escola há quatro anos, mas as fotos continuam no app, visíveis para pais de turmas novas.",
   "q": "Qual é a atitude certa da escola?",
   "o": [
    "Definir até quando ficam e tirar as de quem saiu",
    "Manter as fotos: elas são da escola, não do aluno",
    "Pedir à família de {p2} que apague as fotos sozinha"
   ],
   "a": 0,
   "why": "As fotos tinham um propósito: mostrar a rotina da turma enquanto a criança estudava ali. Terminada a escola, o propósito acabou, e as imagens de uma criança não deveriam continuar expostas a estranhos.",
   "note": "LGPD arts. 14 (melhor interesse da criança), 15 e 16 (término do tratamento); o ECA Digital (Lei 15.211/2025) reforça a proteção de crianças em serviços digitais."
  }
 ],
 "devseguro": [
  {
   "s": "{p0} estava com pressa e escreveu a senha do banco de dados do {portal} direto no código do sistema. Esse código fica guardado num repositório que qualquer pessoa na internet pode abrir.",
   "q": "Qual é o problema?",
   "o": [
    "Quem lê o código pode usar a senha também",
    "Nenhum, porque a senha é difícil de adivinhar",
    "Só fica feio no código, mas não traz risco real"
   ],
   "a": 0,
   "why": "Senha escrita no código é senha publicada: quem abre o repositório entra no banco com os dados de todo mundo. Senha forte não adianta se ela está à vista.",
   "note": "Boa prática: segredos ficam em cofre de segredos ou variáveis protegidas, fora do código (ISO/IEC 27001 A.5.17 e A.8.28). A LGPD (art. 46) exige medidas de segurança aptas a proteger os dados.",
   "pin": "ds1"
  },
  {
   "s": "A equipe descobriu que a chave usada para cobrar pagamentos no {portal} ficou publicada no código por duas semanas. {p1} sugere apagar o arquivo e seguir a vida, “ninguém deve ter visto”.",
   "q": "Qual deve ser a primeira providência?",
   "o": [
    "Apagar o arquivo e não comentar com ninguém",
    "Esperar para ver se alguém já usou a chave",
    "Cancelar a chave e gerar uma nova"
   ],
   "a": 2,
   "why": "Em duas semanas alguém pode ter copiado a chave; apagar o arquivo não apaga essas cópias. Só trocar a chave tira o poder de quem a copiou.",
   "note": "Prática recomendada: revogar e rotacionar primeiro, depois limpar o histórico e ativar varredura de segredos. Se houve uso indevido com dados pessoais, avalia-se comunicar o incidente (LGPD art. 48; ANPD Res. 15/2024, prazo de 3 dias úteis).",
   "pin": "ds1"
  },
  {
   "s": "Para entender um erro no login do {portal}, alguém da TI fez o sistema anotar num registro interno o usuário, a senha e o {doc} de cada pessoa que entra. “Depois eu tiro”, disse. Três anos depois, o registro continua lá, lido pelo suporte e por uma ferramenta de monitoramento de outra empresa.",
   "q": "O que deveria ter sido feito?",
   "o": [
    "Manter tudo, mas apagar o registro uma vez por ano",
    "Registrar o erro sem a senha e sem o documento",
    "Manter, porque só o pessoal técnico lê o registro"
   ],
   "a": 1,
   "why": "Para achar o erro basta saber que ele aconteceu e quando; a senha e o documento não ajudam e viram um vazamento esperando para acontecer. Muita gente e até outra empresa leem esse registro.",
   "note": "Necessidade (LGPD art. 6º, III) e segurança (art. 46). ISO/IEC 27001 A.8.15 (registros) e A.8.11 (mascaramento de dados).",
   "pin": "ds2"
  },
  {
   "s": "A equipe vai testar uma nova versão do {portal} antes de lançar. Para ganhar tempo, copiou o banco inteiro, com dados reais de milhares de moradores de {city}, para o ambiente de testes. Quarenta pessoas terceirizadas acessam esse ambiente.",
   "q": "Qual seria o jeito certo de testar?",
   "o": [
    "Usar os dados reais, mas pedir sigilo de boca",
    "Usar só os dados dos próprios funcionários",
    "Usar dados inventados que pareçam reais"
   ],
   "a": 2,
   "why": "O teste funciona igual com nomes e números inventados, e ninguém de verdade fica exposto. Funcionários também são pessoas com direito à privacidade, então usar os dados deles não resolve.",
   "note": "ISO/IEC 27001 A.8.31 (separação de ambientes) e A.8.33 (informação de teste); LGPD art. 6º, III (necessidade). Se o dado real for inevitável, anonimize ou mascare antes de copiar.",
   "pin": "ds3"
  },
  {
   "s": "No campo de busca do {portal}, alguém digitou um texto cheio de aspas e símbolos, e a tela passou a mostrar a lista de todos os cadastros. A equipe descobriu que o sistema junta o que a pessoa digita direto no comando enviado ao banco de dados.",
   "q": "Qual é a correção certa?",
   "o": [
    "Pedir para as pessoas não digitarem símbolos",
    "Tratar o que é digitado só como texto",
    "Tirar o campo de busca do ar durante a noite"
   ],
   "a": 1,
   "why": "O problema é o sistema obedecer ao que o visitante digita. Separar o texto digitado do comando fecha a porta; pedir boa vontade ao visitante não fecha nada.",
   "note": "É a chamada injeção de SQL, corrigida com consultas parametrizadas (OWASP Top 10, “Injection”). LGPD art. 46: medidas técnicas de segurança."
  },
  {
   "s": "{p2} vai pedir à equipe um novo formulário de inscrição para os cursos gratuitos do {org}. Na reunião de planejamento, ninguém discute quais dados pedir nem quem vai poder vê-los: “isso a gente vê depois que estiver no ar”.",
   "q": "Qual é a melhor atitude?",
   "o": [
    "Lançar logo e ajustar se alguém reclamar",
    "Deixar o jurídico decidir depois do lançamento",
    "Decidir no planejamento o que pedir e quem acessa"
   ],
   "a": 2,
   "why": "Corrigir depois sai mais caro e os dados já terão sido coletados. Decidir no começo evita pedir o que não precisa e evita retrabalho.",
   "note": "Privacidade desde a concepção e por padrão: LGPD art. 46, §2º; GDPR art. 25."
  },
  {
   "s": "O {portal} usa um componente pronto, baixado da internet, para receber arquivos enviados pelos moradores. Há seis meses o fabricante avisou que havia uma falha grave e lançou uma versão corrigida. Ninguém atualizou, porque “está funcionando”.",
   "q": "O que a equipe deveria fazer?",
   "o": [
    "Atualizar logo e acompanhar os avisos de falha",
    "Nada, enquanto ainda não houver nenhum ataque",
    "Esperar a próxima reforma completa do sistema"
   ],
   "a": 0,
   "why": "Quando o fabricante divulga uma falha, os atacantes também ficam sabendo. “Funcionando” não quer dizer “seguro”.",
   "note": "Componentes vulneráveis e desatualizados estão no OWASP Top 10. Ferramentas de análise de dependências (SCA) no processo de publicação ajudam (NIST SP 800-218)."
  },
  {
   "s": "No painel interno do {org}, a pessoa do suporte consegue ver a senha de cada morador cadastrado no {portal}. Quando alguém esquece a senha, ela simplesmente lê na tela e informa por telefone.",
   "q": "O que está errado?",
   "o": [
    "Nada, assim o atendimento fica mais rápido",
    "Nem o sistema devia conseguir ler a senha",
    "Só o canal: deveria mandar a senha por e-mail"
   ],
   "a": 1,
   "why": "Se o suporte consegue ler a senha, quem invadir o sistema também consegue. O certo é guardar a senha de um jeito que ninguém leia e oferecer um link para criar uma nova.",
   "note": "Senhas devem ser guardadas com hash forte e sal (ex.: bcrypt, Argon2), conforme OWASP ASVS. LGPD art. 46."
  },
  {
   "s": "O app do {portal} mostra só o primeiro nome do morador na tela inicial. Ao investigar, {p3} viu que o servidor manda para o celular o cadastro completo: {doc}, endereço na {street}, renda e telefone. O app apenas esconde o resto.",
   "q": "Isso é um problema?",
   "o": [
    "Sim: o servidor devia mandar só o que a tela usa",
    "Não, porque a tela só mostra o nome da pessoa",
    "Não, se o aplicativo usado for o oficial"
   ],
   "a": 0,
   "why": "Esconder na tela não é proteger: os dados viajaram e qualquer pessoa com um pouco de conhecimento consegue vê-los. Se a tela só usa o nome, só o nome deveria sair do servidor.",
   "note": "Exposição excessiva de dados é um risco clássico de APIs (OWASP API Security Top 10). Necessidade: LGPD art. 6º, III."
  },
  {
   "s": "Quando algo dá errado no {portal}, aparece para o visitante uma mensagem enorme com o endereço interno do servidor, o nome das tabelas do banco e trechos do código.",
   "q": "Qual é a melhor atitude?",
   "o": [
    "Aviso simples na tela; detalhe só no registro interno",
    "Deixar assim, porque ajuda quem quer relatar o erro",
    "Mostrar o detalhe completo só para quem estiver logado"
   ],
   "a": 0,
   "why": "Esses detalhes são um mapa para quem quer atacar o sistema. O visitante só precisa saber que deu erro; a equipe consulta o detalhe no registro interno.",
   "note": "Tratamento seguro de erros: OWASP ASVS (seção de erros e registros); ISO/IEC 27001 A.8.28 (codificação segura)."
  }
 ],
 "saude": [
  {
   "s": "Na sala de espera da unidade de saúde de {city}, a TV anuncia: “Próximo: {p0} — consulta de retorno, exame positivo”. Vizinhos e conhecidos estão sentados ali.",
   "q": "Como a chamada deveria ser feita?",
   "o": [
    "Igual, mas com o volume do alto-falante mais baixo",
    "Por senha ou primeiro nome, sem falar do exame",
    "Igual, porque marcar consulta já é uma autorização"
   ],
   "a": 1,
   "why": "Para chamar alguém basta uma senha ou o primeiro nome; o resultado do exame só interessa ao paciente e a quem cuida dele. Marcar consulta não é aceitar ter a saúde anunciada em público.",
   "note": "Dado de saúde é sensível (LGPD art. 5º, II) e só pode ser tratado nas hipóteses do art. 11, com necessidade (art. 6º, III). Há também o sigilo profissional.",
   "pin": "sa1"
  },
  {
   "s": "Para agilizar, a recepção deixa no balcão a lista dos atendimentos do dia, com nome e motivo da consulta, como “teste de HIV” e “pré-natal”. Quem chega para pedir informação consegue ler tudo.",
   "q": "Qual é o problema?",
   "o": [
    "Nenhum, a lista à vista ajuda o atendimento",
    "Só falta organizar a lista por ordem alfabética",
    "Quem passa no balcão lê dados de saúde alheios"
   ],
   "a": 2,
   "why": "A lista pode existir, mas longe dos olhos de quem não trabalha ali. Informação sobre saúde exposta em público pode gerar fofoca, preconceito e até discriminação no emprego.",
   "note": "Exposição de dado sensível em local público é um incidente de confidencialidade mesmo sem invasão de sistema (LGPD arts. 11 e 46).",
   "pin": "sa1"
  },
  {
   "s": "A unidade de saúde enviou a uma farmácia a lista de pacientes com doenças crônicas, como diabetes e pressão alta, para a farmácia oferecer “descontos exclusivos”. Os pacientes não sabiam de nada.",
   "q": "Isso pode?",
   "o": [
    "Pode, porque o desconto ajuda o próprio paciente",
    "Pode, se a farmácia ficar perto da unidade de saúde",
    "Não: o dado foi dado para tratar, não para vender"
   ],
   "a": 2,
   "why": "O paciente contou da doença para ser tratado, não para virar alvo de propaganda. O “desconto” é a isca: quem ganha clientes é a farmácia.",
   "note": "LGPD art. 11, §4º: é vedado compartilhar dados de saúde com objetivo de obter vantagem econômica, salvo exceções específicas em benefício do titular. Também fere a finalidade (art. 6º, I).",
   "pin": "sa2"
  },
  {
   "s": "No sistema de prontuários, os 60 funcionários usam a mesma senha, do médico ao vigia. Um dia, descobre-se que o prontuário de uma pessoa conhecida da cidade foi aberto dezenas de vezes, mas não há como saber por quem.",
   "q": "Que mudança resolve o problema?",
   "o": [
    "Login próprio e acesso só ao que a função exige",
    "Trocar a senha comum de todos uma vez por mês",
    "Proibir o uso de celular dentro da unidade"
   ],
   "a": 0,
   "why": "Com login individual dá para limitar o que cada função vê e saber quem abriu cada prontuário. Trocar a senha compartilhada só muda qual senha todo mundo sabe.",
   "note": "Controle de acesso por função e registro de acessos: ISO 27799 e ISO/IEC 27001 A.5.15 e A.8.5; LGPD art. 46.",
   "pin": "sa3"
  },
  {
   "s": "{p1} chega ao pronto-socorro sem conseguir falar. Quem está de plantão não faz parte da equipe que acompanha {p1}, mas precisa saber com urgência se há alergia a algum remédio.",
   "q": "O que fazer?",
   "o": [
    "Esperar a equipe de sempre voltar amanhã cedo",
    "Abrir no modo de emergência, que fica registrado",
    "Pedir emprestada a senha de um colega da equipe"
   ],
   "a": 1,
   "why": "Proteger dados não pode custar uma vida: o acesso de emergência existe para isso. Ele fica registrado e é revisado depois, ao contrário da senha emprestada, que esconde quem acessou.",
   "note": "Acesso emergencial registrado (“quebra-vidro”) é prática aceita em saúde (ISO 27799). Bases legais: proteção da vida e tutela da saúde (LGPD art. 11, II, “e” e “f”)."
  },
  {
   "s": "Uma operadora de plano de saúde quer usar o histórico de consultas de {p2} para decidir se aceita um novo contrato e quanto vai cobrar.",
   "q": "Isso é permitido?",
   "o": [
    "Pode, se o preço final cobrado for justo",
    "Pode, desde que avise a pessoa por carta antes",
    "Não: saúde não serve para recusar ou cobrar mais"
   ],
   "a": 2,
   "why": "Usar a doença de alguém para recusar ou encarecer o plano é justamente o tipo de discriminação que a proteção de dados quer impedir. Avisar não torna o uso aceitável.",
   "note": "LGPD art. 11, §5º: operadoras não podem tratar dados de saúde para seleção de riscos na contratação ou na exclusão de beneficiários."
  },
  {
   "s": "{p3} trabalha no faturamento do hospital. Por curiosidade, abriu o prontuário de um ex-colega de escola que foi internado. O sistema deixou.",
   "q": "Isso é aceitável?",
   "o": [
    "Não: ter acesso não dá direito de olhar sem motivo",
    "Sim, porque o próprio sistema permitiu o acesso",
    "Sim, se não contar o que viu para ninguém"
   ],
   "a": 0,
   "why": "O acesso existe para fazer o trabalho, não para matar a curiosidade. Mesmo sem contar a ninguém, a intimidade do paciente já foi invadida.",
   "note": "Uso fora da finalidade (LGPD art. 6º, I) e quebra de sigilo. Por isso se registra quem abre cada prontuário e se revisam esses registros."
  },
  {
   "s": "Alguém da enfermagem fotografou o exame de um paciente e mandou no grupo de mensagens da equipe, com 80 pessoas, para pedir uma opinião rápida a um especialista.",
   "q": "Qual seria o jeito certo?",
   "o": [
    "Só ao especialista, por canal da unidade",
    "Mandar no grupo mesmo, todos ali são da saúde",
    "Mandar no grupo e apagar depois de uma hora"
   ],
   "a": 0,
   "why": "Só o especialista precisava ver o exame; as outras 79 pessoas não. Apagar depois não adianta: a foto pode já ter sido salva em vários celulares.",
   "note": "Necessidade (LGPD art. 6º, III) e segurança (art. 46). Canais institucionais permitem controle e registro; grupos pessoais não."
  },
  {
   "s": "A secretaria de saúde de {city} quer estudar quais bairros têm mais casos de dengue. Alguém da equipe sugere entregar aos pesquisadores a planilha completa, com nome, {doc} e endereço de cada paciente.",
   "q": "Qual é a melhor atitude?",
   "o": [
    "Entregar tudo, a pesquisa é para o bem comum",
    "Desistir do estudo para não correr nenhum risco",
    "Dar só bairro e data, sem identificar ninguém"
   ],
   "a": 2,
   "why": "Para contar casos por bairro, ninguém precisa saber quem é quem. Dá para fazer a pesquisa sem expor os pacientes.",
   "note": "LGPD art. 13: em estudos de saúde pública, os dados devem ficar em ambiente controlado e, sempre que possível, anonimizados ou pseudonimizados."
  },
  {
   "s": "Uma pessoa liga para a unidade de saúde dizendo ser parente de {p2}, que tem 30 anos, e pede o resultado do exame. Ela sabe dizer o {doc} de {p2} de cabeça.",
   "q": "A recepção deve informar o resultado?",
   "o": [
    "Sim, parente próximo tem direito de saber",
    "Não, a menos que {p2} tenha autorizado",
    "Sim, porque a pessoa sabe o documento"
   ],
   "a": 1,
   "why": "Paciente adulto decide com quem divide sua saúde. Saber o número do documento não prova nada: muita gente sabe o documento de outra pessoa.",
   "note": "Sigilo profissional e dado sensível (LGPD arts. 5º, II e 11). O titular tem direito de acesso aos próprios dados (art. 18, II); terceiros, só com autorização ou base legal."
  }
 ],
 "rh": [
  {
   "s": "A ficha de candidatos do {org} pergunta a religião, se a pessoa pretende ter filhos, se é filiada a sindicato e pede a senha das redes sociais “para conhecer melhor”.",
   "q": "O que deveria constar numa ficha de seleção?",
   "o": [
    "Tudo isso, quanto mais informação melhor",
    "Só o ligado à vaga, como experiência",
    "Tudo isso, se o candidato puder deixar em branco"
   ],
   "a": 1,
   "why": "Religião, planos de ter filhos e sindicato não dizem nada sobre a capacidade de fazer o trabalho, mas podem levar a discriminação. Senha é pessoal e nunca se pede. Deixar “opcional” não resolve: quem não responde fica marcado.",
   "note": "Necessidade e não discriminação (LGPD art. 6º, III e IX). Religião e filiação sindical são dados sensíveis (art. 5º, II). A Lei 9.029/1995 proíbe práticas discriminatórias no acesso ao emprego.",
   "pin": "rh1"
  },
  {
   "s": "Na entrevista para uma vaga no {org}, {p0} ouviu: “Pretende engravidar nos próximos anos? Em caso de contratação, traga um exame de gravidez”.",
   "q": "Isso pode?",
   "o": [
    "Não: é discriminação e o exame é proibido",
    "Pode, se for só uma pergunta informal na conversa",
    "Pode, se a vaga exigir muitas viagens"
   ],
   "a": 0,
   "why": "Planos de família não têm relação com a capacidade de trabalhar, e usá-los para decidir quem contratar é discriminação. Não existe vaga que justifique exigir o exame.",
   "note": "Lei 9.029/1995: exigir teste, exame ou atestado de gravidez para admissão ou permanência no emprego é crime. LGPD art. 6º, IX (não discriminação).",
   "pin": "rh1"
  },
  {
   "s": "A planilha com salários e atestados médicos de todo o {org} foi compartilhada com “qualquer pessoa da organização que tiver o link”. {p1} achou o link num e-mail antigo e abriu sem dificuldade.",
   "q": "Qual é a correção?",
   "o": [
    "Pedir que ninguém repasse o link da planilha",
    "Dar um nome menos chamativo à planilha",
    "Só o RH e a saúde do trabalho acessam"
   ],
   "a": 2,
   "why": "Link circula: está em e-mails antigos, conversas e históricos. Só fechar o acesso para quem precisa impede que qualquer colega veja salário e atestado dos outros.",
   "note": "Atestados com diagnóstico são dados de saúde, sensíveis (LGPD art. 11). Controle de acesso: LGPD art. 46; ISO/IEC 27001 A.5.15.",
   "pin": "rh2"
  },
  {
   "s": "Os notebooks do {org} gravam a tela e a webcam de todos os empregados o dia inteiro. Ninguém foi avisado e não existe regra sobre quem pode ver as gravações. “Confiança é tudo”, diz a chefia.",
   "q": "Qual seria um caminho mais adequado?",
   "o": [
    "Avisar o motivo e controlar só o necessário",
    "Manter, porque o notebook pertence à empresa",
    "Manter, só desligando a webcam no almoço"
   ],
   "a": 0,
   "why": "A empresa pode proteger seus equipamentos, mas filmar as pessoas o dia todo, escondido, é invasivo demais. Primeiro defina o que se quer evitar e escolha o meio menos invasivo, avisando a todos.",
   "note": "Finalidade, necessidade e transparência (LGPD art. 6º, I, III e VI; art. 9º). GDPR art. 88 trata do contexto laboral. Recomenda-se relatório de impacto antes de monitorar.",
   "pin": "rh3"
  },
  {
   "s": "{p2} saiu do {org} numa sexta-feira. Meses depois, uma auditoria descobriu que o login de {p2} ainda abria o sistema de cadastro de moradores.",
   "q": "O que deveria ter acontecido?",
   "o": [
    "Revisar os acessos no fim de cada ano",
    "Bloquear os acessos no dia da saída",
    "Bloquear só se a saída tivesse sido conflituosa"
   ],
   "a": 1,
   "why": "Quem saiu não precisa mais de acesso, e um login esquecido pode ser usado por quem saiu ou por quem descobrir a senha. Não importa se a saída foi amigável.",
   "note": "ISO/IEC 27001 A.5.18 (direitos de acesso) e A.6.5 (responsabilidades após o desligamento); LGPD art. 46."
  },
  {
   "s": "O RH do {org} manda a todos um termo: “Autorizo a empresa a usar meus dados como achar melhor”. Quem não assinar, avisam, “pode ter problemas na avaliação”.",
   "q": "Essa assinatura vale como autorização?",
   "o": [
    "Vale, porque a pessoa assinou o papel",
    "Não vale: não é livre e é vaga demais",
    "Vale, se for assinada à caneta azul"
   ],
   "a": 1,
   "why": "Assinar com medo de ser prejudicado não é escolha livre, e “como achar melhor” não diz para quê. A empresa precisa usar cada dado para um fim claro, e muitos já têm justificativa no próprio contrato ou em obrigações legais.",
   "note": "Autorizações genéricas são nulas (LGPD art. 8º, §4º). Na relação de emprego, o consentimento é frágil; bases típicas são obrigação legal e execução de contrato (art. 7º, II e V)."
  },
  {
   "s": "O {org} guarda há oito anos, numa pasta compartilhada, os currículos de quem não foi aprovado nas seleções, “para alguma vaga futura”. Os candidatos nunca foram avisados.",
   "q": "O que fazer?",
   "o": [
    "Guardar para sempre, pode ser útil um dia",
    "Imprimir tudo e guardar no arquivo morto",
    "Definir um prazo, avisar e apagar depois"
   ],
   "a": 2,
   "why": "Currículo tem endereço, telefone e histórico da pessoa; guardar sem prazo e sem avisar é acumular risco sem motivo. Papel no arquivo é o mesmo problema em outro lugar.",
   "note": "Necessidade e término do tratamento (LGPD art. 6º, III; arts. 15 e 16). Transparência sobre o prazo de guarda (art. 9º)."
  },
  {
   "s": "O {org} trocou o ponto em papel por leitor de impressão digital. O arquivo com as digitais de todos fica num computador comum, sem senha, junto com as fotos da festa de fim de ano.",
   "q": "Qual é o principal problema?",
   "o": [
    "Digital é dado delicado e está sem proteção",
    "Nenhum, digital sozinha não identifica ninguém",
    "Só que as fotos da festa deviam ficar em outra pasta"
   ],
   "a": 0,
   "why": "A digital identifica a pessoa para sempre: senha vazada se troca, dedo não. Por isso precisa de proteção reforçada, e não de um computador sem senha.",
   "note": "Biometria é dado sensível (LGPD art. 5º, II; art. 11). Segurança reforçada: art. 46; ISO/IEC 27001 A.8.24 (criptografia)."
  },
  {
   "s": "{p3} está de licença médica. Na reunião da equipe, a chefia leu em voz alta o atestado, incluindo o código da doença, “para todo mundo entender a ausência”.",
   "q": "Qual seria a atitude correta?",
   "o": [
    "Contar, para a equipe entender a ausência",
    "Dizer só que {p3} está de licença",
    "Contar só aos colegas mais próximos do time"
   ],
   "a": 1,
   "why": "A equipe precisa saber que {p3} não está, não por quê. O código no atestado revela a doença, e isso pode gerar fofoca e preconceito.",
   "note": "Atestado com diagnóstico é dado de saúde (LGPD art. 11), com acesso restrito ao RH e à medicina do trabalho. Necessidade: art. 6º, III."
  },
  {
   "s": "Uma empresa de empréstimos liga para o RH do {org} pedindo o salário e o endereço de {p1}, “para oferecer uma taxa especial”.",
   "q": "O RH deve passar essas informações?",
   "o": [
    "Sim, se for para ajudar {p1} de algum jeito",
    "Sim, se a empresa disser que é parceira",
    "Não: dado de empregado não vai a terceiros"
   ],
   "a": 2,
   "why": "O RH tem esses dados para pagar e registrar o trabalho, não para abastecer vendedores. Se {p1} quiser a oferta, procura a empresa por conta própria.",
   "note": "Finalidade (LGPD art. 6º, I): compartilhar com terceiros exige base legal (art. 7º) e transparência ao titular."
  }
 ]
};
for (const m of MODULES) m.quiz = QUIZ[m.id] || [];
