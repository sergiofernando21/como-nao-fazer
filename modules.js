/* Conteúdo dos módulos. Tokens {org},{country},{city},{dom},{cur},{doc},{bank},{pay},{p0}..{p3},{school},{app},{portal} são trocados pelo tema.
   [[pin:id]] vira um marcador clicável na cena. */
window.MODULES = [
/* 1 ------------------------------------------------------------------ */
{ id: 'consent', n: 1, t: 'Consentimento e cookies', en: 'Consent and cookies',
  sum: {
    ini: 'Consentimento é a pessoa dizer “sim” de verdade: sabendo para quê, podendo dizer “não” sem castigo e podendo mudar de ideia depois. Caixinha já marcada não é “sim”.',
    int: 'Consentimento é uma das bases legais (LGPD art. 7º, I; GDPR art. 6(1)(a)). Precisa ser livre, informado e inequívoco (LGPD art. 5º, XII), para finalidade determinada, e pode ser revogado a qualquer tempo de forma gratuita e facilitada (art. 8º, §5º).',
    adv: 'LGPD arts. 5º XII, 8º (§1º cláusula destacada, §4º autorizações genéricas nulas, §5º revogação) e 9º §3º (condicionamento informado com destaque). GDPR arts. 4(11), 7(2)–(4) e Considerando 32 (silêncio e caixas pré-marcadas não são consentimento). EDPB Diretrizes 05/2020 e 03/2022 sobre padrões enganosos. Ônus da prova é do controlador (LGPD art. 8º, §2º; GDPR art. 7(1)).'
  },
  sumEn: 'Consent must be freely given, informed and unambiguous, for a specific purpose, and as easy to withdraw as to give. Pre-ticked boxes are not consent.',
  norms: ['LGPD arts. 5º XII, 7º I, 8º, 9º', 'GDPR arts. 4(11), 6, 7; Considerando 32', 'EDPB Diretrizes 03/2022', 'CDC art. 6º III (informação clara)'],
  scene: `<div class="sc-card"><b>Bem-vindo ao {portal}!</b>
    <div class="sc-wall">[[pin:c2]]<p>Para ver o conteúdo, aceite todos os cookies.</p><button class="sc-big">ACEITAR E CONTINUAR</button></div>
    <div class="sc-form">[[pin:c1]]<label><input type="checkbox" checked disabled> Quero receber ofertas de 847 parceiros</label><label><input type="checkbox" checked disabled> Autorizo o uso da minha localização em tempo real</label></div>
    <div class="sc-fine">[[pin:c3]]Ao criar a conta você concorda com os Termos de Uso, a Política de Privacidade e com o uso dos seus dados para quaisquer fins, incluindo venda a terceiros.</div></div>`,
  errs: [
    { id: 'c1', t: 'Caixas de consentimento pré-marcadas', simple: 'Se já vem marcado, a pessoa não escolheu nada.',
      wrong: 'As opções de marketing e localização já vêm marcadas. Quem não percebe “consente” sem saber.',
      law: ['LGPD art. 5º, XII (manifestação inequívoca)', 'GDPR Considerando 32', 'GDPR art. 4(11)'],
      fix: ['Todas as opções desmarcadas por padrão', 'Uma finalidade por caixa, com texto claro', 'Registrar quando, como e para quê o consentimento foi dado'],
      adv: 'Prova do consentimento é ônus do controlador: guarde versão do texto exibido, data, canal e identificador do titular (LGPD art. 8º, §2º).',
      dev: 'Guarde o consentimento como evento versionado: {titular_id, finalidade, versao_texto, canal, concedido_em, revogado_em}.' },
    { id: 'c2', t: 'Cookie wall: aceitar tudo ou não entrar', simple: 'Se recusar não é possível, aceitar não é livre.',
      wrong: 'O site bloqueia o conteúdo até o visitante aceitar todos os cookies, inclusive os de publicidade. Não há botão de recusar na mesma camada.',
      law: ['LGPD art. 9º, §3º', 'GDPR art. 7(4) (condicionamento)', 'EDPB Diretrizes 03/2022 (deceptive design)'],
      fix: ['“Aceitar” e “Recusar” com o mesmo destaque, na primeira camada', 'Só cookies estritamente necessários sem consentimento', 'Link permanente para mudar a escolha'],
      adv: 'Autoridades europeias consideram ilegal o “cookie wall” na maioria dos casos; no Brasil, o Guia de Cookies da ANPD (2022) recomenda o mesmo equilíbrio entre aceitar e rejeitar.' },
    { id: 'c3', t: 'Consentimento escondido nos termos de uso', simple: 'Concordar com “tudo” não vale para nada específico.',
      wrong: 'O uso dos dados “para quaisquer fins, incluindo venda” vem embutido no aceite dos termos. É uma autorização genérica.',
      law: ['LGPD art. 8º, §1º (cláusula destacada) e §4º (autorizações genéricas são nulas)', 'GDPR art. 7(2)'],
      fix: ['Separar aceite dos termos de consentimento para finalidades opcionais', 'Nomear cada finalidade e cada categoria de destinatário', 'Avaliar se outra base legal é mais adequada que o consentimento'],
      adv: 'Consentimento não é “a” base legal: para executar o contrato, use art. 7º, V; para o que é opcional, consentimento específico.' }
  ],
  quiz: [
    { q: 'Uma caixa “Aceito receber ofertas” vem marcada por padrão. Isso é consentimento válido?', o: ['Sim, o usuário pode desmarcar', 'Não, falta manifestação inequívoca', 'Sim, se estiver na política de privacidade'], a: 1, why: 'Inércia não é manifestação. O GDPR diz isso expressamente no Considerando 32, e a LGPD exige manifestação inequívoca (art. 5º, XII).' },
    { q: 'Como deve ser a revogação do consentimento?', o: ['Por carta registrada', 'Gratuita e tão fácil quanto dar', 'Só após 12 meses'], a: 1, why: 'LGPD art. 8º, §5º: procedimento gratuito e facilitado. GDPR art. 7(3): tão fácil quanto dar.' },
    { q: '“Você concorda com o uso dos dados para quaisquer fins.” Qual o problema?', o: ['Nenhum, está escrito', 'Autorização genérica é nula', 'Só vale com assinatura digital'], a: 1, why: 'LGPD art. 8º, §4º: consentimento deve se referir a finalidades determinadas; autorizações genéricas são nulas.' }
  ],
  aula: { obj: 'Reconhecer consentimento inválido e redesenhar um banner de cookies equilibrado.', dur: '50 min',
    steps: ['5 min — Abrir a cena e pedir que a turma ache os 3 erros sem ler as explicações', '10 min — Revelar os marcadores e discutir LGPD art. 8º e Considerando 32', '20 min — Em grupos, redesenhar o banner no papel: duas camadas, botões equivalentes', '10 min — Quiz do módulo', '5 min — Fechamento: quando NÃO usar consentimento'],
    disc: ['Se um serviço é gratuito, ele pode exigir consentimento para publicidade?', 'Qual base legal faria mais sentido para enviar o boleto do cliente?'] }
},
/* 2 ------------------------------------------------------------------ */
{ id: 'acesso', n: 2, t: 'Controle de acesso e mascaramento', en: 'Access control and masking',
  sum: {
    ini: 'Cada pessoa da equipe deve ver só o que precisa para trabalhar. Atendente não precisa ver o documento inteiro de ninguém: basta um pedaço, o resto fica escondido.',
    int: 'Mínimo privilégio e necessidade de saber: perfis por função, revisão periódica de acessos, autenticação forte e mascaramento de dados exibidos. Base: LGPD arts. 6º III e VII e 46; ISO/IEC 27001 Anexo A.',
    adv: 'ISO/IEC 27001:2022 A.5.15 (controle de acesso), A.5.16 (gestão de identidade), A.5.18 (direitos de acesso), A.8.2 (acesso privilegiado), A.8.3 (restrição de acesso), A.8.5 (autenticação segura), A.8.11 (mascaramento). ISO/IEC 27701 acrescenta controles de PII. GDPR arts. 5(1)(f), 25 e 32.'
  },
  sumEn: 'Least privilege and need-to-know: role-based profiles, periodic access reviews, strong authentication and masking of displayed data.',
  norms: ['LGPD arts. 6º III e VII, 46, 49', 'GDPR arts. 5(1)(f), 25, 32', 'ISO/IEC 27001 A.5.15–A.5.18, A.8.2, A.8.5, A.8.11', 'OWASP Top 10: quebra de controle de acesso'],
  scene: `<div class="sc-card"><b>Painel interno — {org}</b>
    <div class="sc-note">[[pin:a2]]Login da equipe: <code>admin</code> / senha <code>admin</code> (colado no monitor)</div>
    <table class="sc-t"><tr><th>Servidor</th><th>Perfil</th><th>Último acesso</th></tr><tr><td>{p1}</td><td class="sc-bad">Administrador</td><td>hoje</td></tr><tr><td>{p2} (estagiária)</td><td class="sc-bad">Administrador</td><td>hoje</td></tr><tr><td>{p3} (saiu há 8 meses)</td><td class="sc-bad">Administrador</td><td>ontem</td></tr></table>[[pin:a1]]
    <div class="sc-note">[[pin:a3]]Tela de atendimento: {p0} · {doc} completo · renda {cur} 4.800 · condição de saúde · endereço completo</div></div>`,
  errs: [
    { id: 'a1', t: 'Todo mundo é administrador, até quem já saiu', simple: 'Se todo mundo pode tudo, ninguém é responsável por nada.',
      wrong: 'Estagiária e ex-servidor têm perfil de administrador. Nunca houve revisão de acessos nem desligamento de contas.',
      law: ['LGPD art. 46', 'ISO/IEC 27001 A.5.15, A.5.18, A.8.2', 'GDPR art. 32'],
      fix: ['Perfis por função (RBAC) com mínimo privilégio', 'Revisão trimestral de acessos', 'Desligamento de contas integrado ao RH no mesmo dia'],
      adv: 'Contas privilegiadas pedem MFA, registro reforçado e aprovação dupla (A.8.2). Meça “contas órfãs” como indicador.' },
    { id: 'a2', t: 'Credencial compartilhada e senha padrão', simple: 'Senha de todo mundo é senha de ninguém.',
      wrong: 'A equipe divide o mesmo login “admin/admin”, anotado no monitor. Não dá para saber quem fez o quê.',
      law: ['ISO/IEC 27001 A.5.16 e A.5.17', 'LGPD art. 37 (registro das operações)', 'OWASP: falhas de autenticação'],
      fix: ['Uma identidade por pessoa, com MFA', 'Proibir senhas padrão e trocá-las no primeiro uso', 'Cofre de senhas para contas de serviço'],
      adv: 'Sem identidade individual, o log não prova autoria: isso compromete a responsabilização (LGPD art. 6º, X).',
      dev: 'Bloqueie no CI qualquer segredo em código (ex.: gitleaks) e exija SSO/OIDC com MFA nos painéis administrativos.' },
    { id: 'a3', t: 'Tela de atendimento mostra tudo, sem máscara', simple: 'Para confirmar quem é você, basta ver um pedaço do documento.',
      wrong: 'O atendente vê documento inteiro, renda, condição de saúde e endereço, embora só precise confirmar a identidade e o protocolo.',
      law: ['LGPD art. 6º, III (necessidade)', 'LGPD art. 11 (dados sensíveis)', 'ISO/IEC 27001 A.8.11 (mascaramento)'],
      fix: ['Mascarar por padrão (ex.: ***.482.***-**)', 'Botão “revelar” só para perfis autorizados, com justificativa e log', 'Dados sensíveis em tela separada'],
      adv: 'Mascaramento é controle de exibição; pseudonimização e criptografia em repouso protegem a base. Use os três em camadas.',
      dev: 'Aplique a máscara no backend (DTO por perfil), nunca só no CSS ou no frontend.' }
  ],
  quiz: [
    { q: 'O que é o princípio do mínimo privilégio?', o: ['Dar acesso a todos para agilizar', 'Dar só o acesso necessário para a função', 'Dar acesso por antiguidade'], a: 1, why: 'Cada identidade recebe apenas as permissões necessárias à função, revisadas periodicamente (ISO/IEC 27001 A.5.15 e A.5.18).' },
    { q: 'Mascarar o documento só no frontend (CSS) resolve?', o: ['Sim', 'Não: o dado completo continua trafegando e pode ser lido', 'Só em celulares'], a: 1, why: 'O dado completo ainda chega ao navegador. A máscara deve ser aplicada no servidor conforme o perfil.' },
    { q: 'Por que login compartilhado é um problema para a LGPD?', o: ['Porque a senha é curta', 'Porque impede rastrear quem tratou o dado', 'Não é problema'], a: 1, why: 'Sem identidade individual não há trilha confiável (art. 37) nem responsabilização (art. 6º, X).' }
  ],
  aula: { obj: 'Desenhar uma matriz de perfis de acesso e regras de mascaramento.', dur: '60 min',
    steps: ['10 min — Achar os erros na cena', '15 min — Montar matriz função × dado × ação (ver, editar, exportar)', '20 min — Definir máscaras por perfil', '10 min — Quiz', '5 min — Fechamento'],
    disc: ['Quem deveria poder revelar um dado mascarado?', 'Como provar, em uma auditoria, que a revisão de acesso aconteceu?'] }
},
/* 3 ------------------------------------------------------------------ */
{ id: 'social', n: 3, t: 'Engenharia social', en: 'Social engineering',
  sum: {
    ini: 'Golpistas enganam pessoas, não computadores: fingem ser alguém confiável e criam pressa. Desconfie de urgência, nunca passe códigos e procure o canal oficial por conta própria.',
    int: 'Phishing, vishing, smishing e pretexting exploram autoridade, urgência, medo e reciprocidade. A defesa combina conscientização contínua, processos de verificação de identidade e canal de reporte.',
    adv: 'ISO/IEC 27001 A.6.3 (conscientização e treinamento), A.6.8 (reporte de eventos), A.5.17 (informação de autenticação), A.8.7 (proteção contra malware). Verificação fora de banda e MFA resistente a phishing (FIDO2) reduzem a superfície. Dados vazados aumentam a credibilidade do golpe: o incidente de privacidade alimenta a fraude.'
  },
  sumEn: 'Scammers trick people, not machines: they fake authority and create urgency. Never share codes; contact the official channel yourself.',
  norms: ['LGPD arts. 46 e 50', 'ISO/IEC 27001 A.6.3, A.6.8, A.5.17', 'Cartilha de Segurança CERT.br', 'CDC art. 14 (responsabilidade do fornecedor)'],
  scene: `<div class="sc-card"><b>Central de atendimento — transcrição</b>
    <p class="sc-chat"><i>Ligante:</i> Oi, aqui é o {p0}, perdi meu celular. Pode trocar o e-mail da minha conta?</p>
    <p class="sc-chat sc-bad">[[pin:s1]]<i>Atendente:</i> Claro! Já troquei para o e-mail que você falou e mandei uma senha nova.</p>
    <p class="sc-chat sc-bad">[[pin:s2]]<i>Atendente:</i> Só confirmando: seu endereço é {street}, seu {doc} termina em 04 e seu saldo é {cur} 3.200, certo?</p>
    <p class="sc-note">[[pin:s3]]Política interna: “Golpes? Nunca aconteceu aqui. Treinamento é perda de tempo.”</p></div>`,
  errs: [
    { id: 's1', t: 'Troca de e-mail sem verificar identidade', simple: 'Quem pede para trocar o e-mail pode não ser o dono da conta.',
      wrong: 'O atendente troca o e-mail de recuperação e envia nova senha só porque o ligante disse um nome.',
      law: ['ISO/IEC 27001 A.5.17 e A.5.16', 'LGPD art. 46'],
      fix: ['Verificação fora de banda (canal já cadastrado)', 'Período de espera e notificação ao contato antigo', 'Roteiro de atendimento que proíbe exceções'],
      adv: 'A troca de e-mail/telefone de recuperação é o momento de maior risco de tomada de conta (account takeover).' },
    { id: 's2', t: 'Atendente “confirma” dados lendo para o ligante', simple: 'Quem confirma é o cliente, não o atendente.',
      wrong: 'O atendente lê endereço, final do documento e saldo para “confirmar”. Entregou ao golpista o que ele não sabia.',
      law: ['LGPD art. 6º, III e VII', 'LGPD art. 46'],
      fix: ['Pedir que o cliente informe, nunca ler os dados', 'Perguntas de verificação que não estejam em vazamentos comuns', 'Mascarar dados na tela do atendente'],
      adv: 'Perguntas baseadas em dados cadastrais (nome da mãe, data de nascimento) são frágeis: muitos já circulam em vazamentos.' },
    { id: 's3', t: 'Sem treinamento nem canal para reportar', simple: 'Ninguém aprende o golpe que nunca viu.',
      wrong: 'A organização acha que golpe “não acontece aqui” e não treina a equipe nem tem como reportar tentativas.',
      law: ['ISO/IEC 27001 A.6.3 e A.6.8', 'LGPD art. 50 (boas práticas e governança)'],
      fix: ['Campanhas e simulações periódicas', 'Botão ou e-mail único para reportar suspeitas', 'Reconhecer quem reporta, sem punir quem errou'],
      adv: 'Meça taxa de reporte, não só taxa de clique: uma equipe que reporta rápido encurta o incidente.' }
  ],
  quiz: [
    { q: 'Alguém do “suporte” pede o código que chegou por SMS. O que fazer?', o: ['Passar, se for do suporte', 'Nunca passar o código', 'Passar só metade'], a: 1, why: 'O código de verificação serve para provar que é você. Quem pede o código quer entrar no seu lugar.' },
    { q: 'Qual gatilho está em “sua conta será bloqueada em 2 horas”?', o: ['Reciprocidade', 'Urgência e medo', 'Prova social'], a: 1, why: 'Prazo curto e ameaça de perda são clássicos para impedir que a vítima pense e verifique.' },
    { q: 'Qual a melhor forma de verificar uma mensagem do banco?', o: ['Responder a mensagem', 'Ligar no número da mensagem', 'Abrir o app oficial ou ligar no número do cartão'], a: 2, why: 'Use um canal que você já conhece, nunca o que veio na mensagem suspeita.' }
  ],
  aula: { obj: 'Identificar gatilhos de engenharia social e definir um roteiro de verificação de identidade.', dur: '50 min',
    steps: ['10 min — Simulador de golpes (aba Golpes) individualmente', '10 min — Discussão dos gatilhos', '20 min — Grupos escrevem o roteiro de atendimento seguro', '10 min — Quiz'],
    disc: ['Por que um vazamento de dados aumenta golpes?', 'Como reportar sem medo de punição?'] }
},
/* 4 ------------------------------------------------------------------ */
{ id: 'incidente', n: 4, t: 'Incidentes e vazamentos', en: 'Incidents and breaches',
  sum: {
    ini: 'Se dados vazaram e isso pode prejudicar as pessoas, a organização precisa avisar a autoridade e as pessoas afetadas, rápido e com clareza, dizendo o que vazou e como se proteger.',
    int: 'LGPD art. 48: comunicar à ANPD e ao titular incidentes que possam gerar risco ou dano relevante. A Resolução CD/ANPD nº 15/2024 fixa 3 dias úteis, com complementação em até 20 dias úteis. No GDPR, 72 horas para a autoridade (art. 33).',
    adv: 'Res. CD/ANPD nº 15/2024: art. 6º (3 dias úteis à ANPD), comunicação ao titular em 3 dias úteis, registro de todos os incidentes por no mínimo 5 anos (art. 10), inclusive os não comunicados. GDPR arts. 33–34. ISO/IEC 27001 A.5.24–A.5.28 (planejamento, avaliação, resposta, aprendizado e coleta de evidências).'
  },
  sumEn: 'Breaches that may cause relevant risk must be reported to the authority and to affected people. Brazil: 3 business days (ANPD Res. 15/2024). EU: 72 hours.',
  norms: ['LGPD art. 48', 'Resolução CD/ANPD nº 15/2024', 'GDPR arts. 33 e 34', 'ISO/IEC 27001 A.5.24–A.5.28', 'LGPD art. 52 (sanções)'],
  scene: `<div class="sc-card"><b>Chat interno da TI — {org}</b>
    <p class="sc-chat"><i>{p1}:</i> A planilha com 40 mil cadastros ficou pública no drive por 3 semanas 😬</p>
    <p class="sc-chat sc-bad">[[pin:i1]]<i>Chefe:</i> Tira do ar e não fala nada pra ninguém. Se perguntarem, foi manutenção.</p>
    <p class="sc-chat sc-bad">[[pin:i2]]<i>Chefe:</i> E apaga os logs de acesso do drive, pra não dar problema.</p>
    <p class="sc-note">[[pin:i3]]E-mail aos cidadãos, 4 meses depois: “Pode ter havido um evento. Nada a se preocupar.”</p></div>`,
  errs: [
    { id: 'i1', t: 'Esconder o incidente', simple: 'Esconder não apaga o vazamento: só tira das pessoas a chance de se proteger.',
      wrong: 'A chefia decide não comunicar ninguém e mascarar o vazamento como manutenção.',
      law: ['LGPD art. 48', 'Res. CD/ANPD nº 15/2024, art. 6º (3 dias úteis)', 'GDPR art. 33 (72 horas)'],
      fix: ['Acionar o plano de resposta e o encarregado imediatamente', 'Avaliar risco e comunicar dentro do prazo', 'Comunicação preliminar é permitida e pode ser complementada'],
      adv: 'O prazo conta da ciência de que o incidente afetou dados pessoais. Ocultação pesa na dosimetria das sanções (art. 52, §1º).' },
    { id: 'i2', t: 'Apagar evidências', simple: 'Sem registro, ninguém descobre o que aconteceu, nem como evitar de novo.',
      wrong: 'A ordem é apagar os logs de acesso. Sem eles, não dá para saber quem baixou a planilha.',
      law: ['Res. CD/ANPD nº 15/2024, art. 10 (registro por 5 anos)', 'ISO/IEC 27001 A.5.28 (coleta de evidências)', 'LGPD art. 37'],
      fix: ['Preservar logs e cópias forenses', 'Registrar o incidente mesmo se não for comunicado', 'Lições aprendidas documentadas (A.5.27)'],
      adv: 'Destruir evidência pode configurar obstrução e agravar responsabilidade administrativa, civil e até penal.' },
    { id: 'i3', t: 'Comunicação tardia e vaga', simple: '“Pode ter havido um evento” não ajuda ninguém a se proteger.',
      wrong: 'O aviso chega meses depois, sem dizer que dados vazaram, quais os riscos e o que a pessoa deve fazer.',
      law: ['LGPD art. 48, §1º (conteúdo mínimo)', 'GDPR art. 34(2)'],
      fix: ['Linguagem simples: o que aconteceu, que dados, riscos, medidas tomadas', 'Orientação prática (trocar senha, atenção a golpes)', 'Contato do encarregado'],
      adv: 'O §1º do art. 48 lista: natureza dos dados, titulares envolvidos, medidas técnicas, riscos, motivos da demora e medidas de mitigação.' }
  ],
  quiz: [
    { q: 'Qual o prazo de comunicação de incidente à ANPD pela Res. 15/2024?', o: ['72 horas corridas', '3 dias úteis', '30 dias'], a: 1, why: 'Art. 6º do regulamento: 3 dias úteis, com complementação em até 20 dias úteis. As 72 horas são do GDPR.' },
    { q: 'Incidentes que não precisaram ser comunicados devem ser registrados?', o: ['Não', 'Sim, por pelo menos 5 anos', 'Só se a imprensa souber'], a: 1, why: 'O regulamento exige registro de incidentes, comunicados ou não, por no mínimo 5 anos.' },
    { q: 'O que NÃO pode faltar na comunicação ao titular?', o: ['Logotipo da empresa', 'Que dados foram afetados e o que fazer', 'Pedido de desculpas formal'], a: 1, why: 'A pessoa precisa entender o risco e como se proteger (art. 48, §1º).' }
  ],
  aula: { obj: 'Simular a primeira hora de resposta a um incidente.', dur: '60 min',
    steps: ['10 min — Ler a cena e achar os erros', '25 min — Mesa redonda (tabletop): papéis de TI, jurídico, encarregado e comunicação', '15 min — Redigir a comunicação ao titular em linguagem simples', '10 min — Quiz'],
    disc: ['Quando um incidente NÃO precisa ser comunicado?', 'Quem decide e quem assina a comunicação?'] }
},
/* 5 ------------------------------------------------------------------ */
{ id: 'criancas', n: 5, t: 'Dados de crianças e adolescentes', en: 'Children\'s data',
  sum: {
    ini: 'Dados de crianças pedem cuidado extra. Tudo o que um app infantil faz precisa servir ao melhor interesse da criança, e não ao lucro com publicidade.',
    int: 'LGPD art. 14: tratamento no melhor interesse; para crianças, consentimento específico de um dos pais ou responsável (§1º), mas o Enunciado CD/ANPD nº 1/2023 admite outras bases dos arts. 7º e 11 se prevalecer o melhor interesse. Jogos e apps não podem condicionar a participação a dados além do necessário (§4º). O ECA Digital (Lei 15.211/2025) está em vigor desde março de 2026.',
    adv: 'LGPD art. 14 §§1º–6º; Enunciado CD/ANPD nº 1/2023; Lei 15.211/2025 (ECA Digital), que veda perfilamento para publicidade dirigida a crianças e adolescentes; CDC art. 37 §2º (publicidade abusiva); GDPR art. 8 e Considerando 38. Privacidade por padrão é a regra: perfis privados, sem geolocalização pública.'
  },
  sumEn: 'Children\'s data must serve the child\'s best interest. Apps cannot demand more data than needed to play, and profiling for ads aimed at children is off-limits.',
  norms: ['LGPD art. 14', 'Enunciado CD/ANPD nº 1/2023', 'Lei 15.211/2025 (ECA Digital)', 'ECA (Lei 8.069/1990)', 'CDC art. 37 §2º', 'GDPR art. 8; Considerando 38'],
  scene: `<div class="sc-card"><b>App {app} — {school}</b>
    <div class="sc-note">[[pin:k1]]Perfil público: foto, turma 2ºB, “estou no parque agora” 📍 com mapa ao vivo</div>
    <div class="sc-note">[[pin:k2]]Para jogar o “Quiz das Estrelas”, informe: nome e telefone dos pais, renda da família e endereço.</div>
    <div class="sc-note">[[pin:k3]]Anúncio personalizado: “Vimos que você joga muito à noite. Compre 500 gemas!”</div></div>`,
  errs: [
    { id: 'k1', t: 'Perfil infantil público e com localização em tempo real', simple: 'Ninguém precisa saber onde uma criança está agora.',
      wrong: 'O perfil da criança é público por padrão e mostra foto, turma e localização ao vivo.',
      law: ['LGPD art. 14 (melhor interesse)', 'ECA Digital (proteção por padrão)', 'GDPR art. 25'],
      fix: ['Perfil privado por padrão', 'Sem geolocalização pública; no máximo compartilhamento com responsáveis', 'Controles parentais claros'],
      adv: 'Avalie risco de contato indesejado e exposição: essa é a lógica de “privacidade por padrão” que o ECA Digital reforça.' },
    { id: 'k2', t: 'Jogo exige dados que não precisa', simple: 'Para brincar, a criança não deve ter que contar quanto a família ganha.',
      wrong: 'O jogo condiciona a participação a dados dos pais, renda e endereço.',
      law: ['LGPD art. 14, §4º', 'LGPD art. 6º, III (necessidade)'],
      fix: ['Pedir só o estritamente necessário à atividade', 'Linguagem adequada à idade sobre o que é coletado (§6º)', 'Verificação do responsável sem coleta excessiva'],
      adv: 'O §4º proíbe expressamente condicionar jogos e aplicações ao fornecimento de dados além do estritamente necessário.' },
    { id: 'k3', t: 'Publicidade por perfilamento de criança', simple: 'Usar o comportamento da criança para empurrar compras é abusivo.',
      wrong: 'O app usa o hábito noturno da criança para direcionar anúncio de compra.',
      law: ['Lei 15.211/2025 (ECA Digital)', 'CDC art. 37, §2º', 'GDPR Considerando 38'],
      fix: ['Nenhum perfilamento para publicidade', 'Desligar compras sem aprovação do responsável', 'Revisar design que estimula uso compulsivo'],
      adv: 'O ECA Digital proíbe publicidade direcionada por perfilamento de crianças e adolescentes e técnicas de análise emocional para induzir consumo.' }
  ],
  quiz: [
    { q: 'Segundo o Enunciado CD/ANPD nº 1/2023, consentimento parental é a única base possível para dados de crianças?', o: ['Sim, sempre', 'Não: outras bases são possíveis se prevalecer o melhor interesse', 'Não há regra'], a: 1, why: 'O Enunciado admite as bases dos arts. 7º e 11, desde que observado e prevalecente o melhor interesse.' },
    { q: 'Um jogo pode exigir a renda da família para a criança jogar?', o: ['Sim, com consentimento', 'Não: art. 14, §4º', 'Só se for gratuito'], a: 1, why: 'É vedado condicionar a participação a dados além do estritamente necessário.' },
    { q: 'Qual configuração padrão é adequada para perfis infantis?', o: ['Pública', 'Privada', 'Pública com localização aproximada'], a: 1, why: 'Privacidade por padrão: o mais protetivo deve vir ligado.' }
  ],
  aula: { obj: 'Avaliar um app infantil pela lente do melhor interesse.', dur: '50 min',
    steps: ['10 min — Achar os erros', '20 min — Grupos listam o que o app realmente precisa coletar', '10 min — Discutir ECA Digital e publicidade', '10 min — Quiz'],
    disc: ['Quem decide o que é “melhor interesse”?', 'Como verificar o responsável sem coletar ainda mais dados?'] }
},
/* 6 ------------------------------------------------------------------ */
{ id: 'transferencia', n: 6, t: 'Transferência internacional', en: 'International transfers',
  sum: {
    ini: 'Mandar dados para outro país (inclusive guardar na “nuvem” lá fora) exige garantias de que eles serão protegidos como aqui, e a pessoa tem direito de saber.',
    int: 'LGPD arts. 33–36: transferência só nas hipóteses previstas, como decisão de adequação, cláusulas-padrão contratuais, cláusulas específicas ou normas corporativas globais. A Resolução CD/ANPD nº 19/2024 aprovou as cláusulas-padrão e deu 12 meses (até ago/2025) para incorporá-las.',
    adv: 'Res. CD/ANPD nº 19/2024 (regulamento e cláusulas-padrão, Anexo II; equivalência de cláusulas estrangeiras). GDPR Capítulo V (arts. 44–49; SCCs da Comissão Europeia; avaliação de impacto da transferência). Operadores e suboperadores: LGPD art. 39 e GDPR art. 28. Transparência: o titular pode pedir o texto das cláusulas.'
  },
  sumEn: 'Sending data abroad, including foreign cloud hosting, needs a legal mechanism such as adequacy or standard contractual clauses (ANPD Res. 19/2024; GDPR Chapter V).',
  norms: ['LGPD arts. 33–36 e 39', 'Resolução CD/ANPD nº 19/2024', 'GDPR arts. 28, 44–49', 'ISO/IEC 27001 A.5.19–A.5.23 (fornecedores e nuvem)'],
  scene: `<div class="sc-card"><b>Arquitetura do {portal}</b>
    <div class="sc-note">[[pin:t1]]Base de cidadãos hospedada na “NuvemBarata” (país sem acordo), contratada no cartão corporativo, sem contrato de proteção de dados.</div>
    <div class="sc-note">[[pin:t2]]Política de privacidade: “Seus dados ficam guardados com segurança.” (Nada sobre outro país.)</div>
    <div class="sc-note">[[pin:t3]]Atendimento terceirizado no exterior recebe a planilha completa por e-mail toda semana.</div></div>`,
  errs: [
    { id: 't1', t: 'Nuvem no exterior sem mecanismo de transferência', simple: 'Guardar dados em outro país sem garantia é como mandar documento sem envelope.',
      wrong: 'A base foi para um provedor estrangeiro sem contrato, sem cláusulas-padrão e sem avaliação do país de destino.',
      law: ['LGPD art. 33', 'Res. CD/ANPD nº 19/2024', 'GDPR arts. 44–46'],
      fix: ['Mapear todas as transferências', 'Incorporar as cláusulas-padrão da ANPD ao contrato', 'Avaliar riscos do país e controles técnicos (criptografia com chave própria)'],
      adv: 'Hospedagem conta como transferência quando o dado é acessível no exterior. Prazo para incorporar as cláusulas-padrão terminou em agosto de 2025.' },
    { id: 't2', t: 'Titular não é informado', simple: 'A pessoa tem o direito de saber que os dados dela saem do país.',
      wrong: 'A política não menciona transferência internacional nem o mecanismo usado.',
      law: ['LGPD art. 9º (informação)', 'LGPD art. 18, VII', 'GDPR art. 13(1)(f)'],
      fix: ['Informar países, finalidades e mecanismo', 'Disponibilizar cópia das cláusulas a pedido'],
      adv: 'A Res. 19/2024 prevê fornecer a íntegra das cláusulas ao titular que solicitar, em até 15 dias.' },
    { id: 't3', t: 'Terceirizado recebe a base por e-mail', simple: 'Planilha por e-mail sai do controle no primeiro encaminhamento.',
      wrong: 'O fornecedor estrangeiro recebe a base inteira por e-mail, sem contrato de operador, sem limite de finalidade.',
      law: ['LGPD art. 39', 'GDPR art. 28', 'ISO/IEC 27001 A.5.19–A.5.20'],
      fix: ['Contrato de operador com instruções, sigilo e devolução/eliminação', 'Acesso pelo sistema, com perfil, em vez de exportações', 'Auditoria do fornecedor'],
      adv: 'O operador só trata segundo instruções lícitas do controlador; responde solidariamente se descumprir (art. 42, §1º, I).' }
  ],
  quiz: [
    { q: 'Qual resolução da ANPD aprovou as cláusulas-padrão contratuais?', o: ['Res. 2/2022', 'Res. 15/2024', 'Res. 19/2024'], a: 2, why: 'A Resolução CD/ANPD nº 19/2024 aprovou o regulamento de transferência internacional e as cláusulas-padrão.' },
    { q: 'Hospedar a base em nuvem fora do país pode ser transferência internacional?', o: ['Nunca', 'Sim', 'Só se for em outro continente'], a: 1, why: 'Se o dado é tratado ou acessível no exterior, há transferência, e ela precisa de mecanismo legal.' },
    { q: 'Qual instrumento rege a relação com um terceirizado que trata dados por você?', o: ['Contrato de operador', 'Termo de uso', 'Nenhum'], a: 0, why: 'LGPD art. 39 e GDPR art. 28: o operador segue instruções definidas em contrato.' }
  ],
  aula: { obj: 'Mapear fluxos internacionais de dados de um sistema.', dur: '50 min',
    steps: ['10 min — Achar os erros', '20 min — Desenhar o fluxo de dados com países e fornecedores', '10 min — Escolher o mecanismo para cada fluxo', '10 min — Quiz'],
    disc: ['Ferramentas de IA hospedadas fora do país são transferência?', 'O que muda se o dado estiver criptografado com chave sob seu controle?'] }
},
/* 7 ------------------------------------------------------------------ */
{ id: 'direitos', n: 7, t: 'Direitos do titular', en: 'Data subject rights',
  sum: {
    ini: 'Você pode perguntar quais dados uma organização tem sobre você, corrigir, pedir para apagar o que não precisa e levar para outro lugar. De graça e sem burocracia.',
    int: 'LGPD art. 18: confirmação, acesso, correção, anonimização/bloqueio/eliminação, portabilidade, informação sobre compartilhamento, revogação do consentimento. Atendimento sem custos (§5º). Acesso completo em até 15 dias (art. 19, II). GDPR: em regra um mês (art. 12(3)).',
    adv: 'LGPD arts. 18–20 e 22; CDC art. 43 (acesso a cadastros e correção em 5 dias úteis); GDPR arts. 12–22. Organize um fluxo com verificação de identidade proporcional, prazos, registro e respostas modelo. Negativas precisam de motivo (art. 18, §4º).'
  },
  sumEn: 'People can ask what data you hold, correct it, delete what is unnecessary and port it, free of charge and without red tape.',
  norms: ['LGPD arts. 18, 19, 20', 'CDC art. 43', 'GDPR arts. 12–22', 'ISO/IEC 27701 (direitos do titular)'],
  scene: `<div class="sc-card"><b>Fale conosco — {portal}</b>
    <div class="sc-note">[[pin:d1]]Para saber que dados temos sobre você: envie carta com firma reconhecida e taxa de {cur} 150.</div>
    <div class="sc-note">[[pin:d2]]Prazo de resposta: até 180 dias úteis.</div>
    <div class="sc-note">[[pin:d3]]Excluir conta? Só por telefone, de segunda a quarta, das 9h às 9h15.</div></div>`,
  errs: [
    { id: 'd1', t: 'Cobrança e burocracia para exercer direitos', simple: 'Seus direitos são de graça.',
      wrong: 'Exige carta, firma reconhecida e taxa para responder um pedido de acesso.',
      law: ['LGPD art. 18, §5º (sem custos)', 'GDPR art. 12(5)'],
      fix: ['Formulário online simples', 'Verificação de identidade proporcional ao risco', 'Atendimento gratuito'],
      adv: 'Verificação excessiva também é dark pattern: peça apenas o necessário para confirmar a identidade.' },
    { id: 'd2', t: 'Prazo excessivo', simple: '180 dias é tempo demais para responder quem são seus dados.',
      wrong: 'Promete resposta em 180 dias úteis.',
      law: ['LGPD art. 19 (imediato em formato simplificado; 15 dias para declaração completa)', 'GDPR art. 12(3) (um mês)'],
      fix: ['Responder confirmação simplificada de imediato', 'Declaração completa em até 15 dias', 'Painel de acompanhamento do pedido'],
      adv: 'Registre data de entrada, prazo e resposta: é evidência de conformidade em fiscalização.' },
    { id: 'd3', t: 'Eliminação quase impossível', simple: 'Sair deve ser tão fácil quanto entrar.',
      wrong: 'Excluir a conta só por telefone, em 15 minutos de três dias da semana.',
      law: ['LGPD art. 18, IV e VI', 'GDPR art. 17', 'CDC art. 6º, IV'],
      fix: ['Botão de exclusão no próprio app', 'Explicar o que precisa ser mantido por lei e por quanto tempo', 'Confirmar por e-mail a conclusão'],
      adv: 'Eliminação tem exceções (art. 16), como obrigação legal; explique-as em vez de usá-las como desculpa.' }
  ],
  quiz: [
    { q: 'Pode cobrar para responder um pedido de acesso?', o: ['Sim', 'Não, deve ser sem custos', 'Só a partir do segundo pedido'], a: 1, why: 'LGPD art. 18, §5º.' },
    { q: 'Prazo para a declaração completa de acesso na LGPD?', o: ['15 dias', '30 dias úteis', '90 dias'], a: 0, why: 'Art. 19, II: até 15 dias do requerimento.' },
    { q: 'A eliminação dos dados é absoluta?', o: ['Sim, sempre', 'Não, há exceções como obrigação legal (art. 16)', 'Só vale para dados sensíveis'], a: 1, why: 'O art. 16 permite conservar para obrigação legal, estudo por órgão de pesquisa, entre outras hipóteses.' }
  ],
  aula: { obj: 'Desenhar o fluxo de atendimento a direitos do titular.', dur: '50 min',
    steps: ['10 min — Erros da cena', '25 min — Fluxo: recebimento, verificação, análise, resposta, registro', '15 min — Quiz e discussão'],
    disc: ['Como verificar identidade sem coletar dados demais?', 'O que responder quando o dado precisa ser mantido por lei?'] }
},
/* 8 ------------------------------------------------------------------ */
{ id: 'ripd', n: 8, t: 'RIPD e avaliação de impacto', en: 'DPIA / impact assessment',
  sum: {
    ini: 'Antes de lançar algo arriscado com dados pessoais, pare e pense: que mal isso pode causar às pessoas e como evitar? Escreva isso. Esse documento é o RIPD.',
    int: 'RIPD (LGPD arts. 5º XVII e 38) descreve tratamentos que podem gerar riscos às liberdades civis e direitos fundamentais, com medidas de mitigação. No GDPR, a DPIA (art. 35) é obrigatória para alto risco. Deve ser feito antes, com o encarregado.',
    adv: 'LGPD arts. 5º XVII, 10 §3º, 38; Res. CD/ANPD nº 2/2022 (critérios de alto risco); Res. CD/ANPD nº 18/2024 (encarregado). GDPR art. 35 e listas nacionais; ISO/IEC 29134 (metodologia de PIA). Reconhecimento facial, larga escala, dados sensíveis, crianças e vigilância sistemática são gatilhos típicos.'
  },
  sumEn: 'Before launching risky processing, assess the harm to people and how to mitigate it, before go-live, with the DPO. That is the DPIA (LGPD art. 38; GDPR art. 35).',
  norms: ['LGPD arts. 5º XVII, 38', 'Res. CD/ANPD nº 2/2022 e nº 18/2024', 'GDPR art. 35', 'ISO/IEC 29134', 'ISO/IEC 27701'],
  scene: `<div class="sc-card"><b>Ata de kickoff — Reconhecimento facial na {school}</b>
    <div class="sc-note">[[pin:r1]]Item 4 — RIPD: “Não precisa. O sistema é seguro, o fornecedor garantiu.”</div>
    <div class="sc-note">[[pin:r2]]Item 7 — Go-live na segunda. “Se pedirem o RIPD depois, a gente copia um modelo da internet.”</div>
    <div class="sc-note">[[pin:r3]]Participantes: TI, fornecedor, diretoria. Encarregado: “não foi convidado para não atrasar”.</div></div>`,
  errs: [
    { id: 'r1', t: 'Alto risco sem RIPD', simple: 'Câmera que reconhece rosto de criança é alto risco. Precisa de análise antes.',
      wrong: 'Projeto de biometria facial com crianças, em larga escala, sem nenhuma avaliação de impacto.',
      law: ['LGPD art. 38', 'LGPD arts. 11 e 14 (biometria e crianças)', 'GDPR art. 35(3)'],
      fix: ['Fazer o RIPD antes de contratar', 'Avaliar necessidade e alternativas menos invasivas', 'Consultar a comunidade escolar'],
      adv: 'Pergunta central do RIPD: o objetivo (controle de frequência) justifica biometria? Existe meio menos invasivo?' },
    { id: 'r2', t: 'RIPD como papel copiado depois do lançamento', simple: 'RIPD feito depois é só enfeite.',
      wrong: 'A avaliação seria um modelo copiado, feito só se alguém pedir, após o go-live.',
      law: ['LGPD art. 46, §2º (desde a concepção)', 'GDPR art. 25 (privacy by design)'],
      fix: ['RIPD como etapa obrigatória do ciclo de projeto', 'Revisar o RIPD a cada mudança relevante', 'Registrar decisões e riscos aceitos'],
      adv: 'Um bom RIPD vira backlog: cada risco gera um requisito com responsável e prazo.' },
    { id: 'r3', t: 'Encarregado fora da decisão', simple: 'Quem entende de privacidade precisa estar na mesa.',
      wrong: 'O encarregado não foi convidado “para não atrasar”.',
      law: ['LGPD art. 41', 'Res. CD/ANPD nº 18/2024', 'GDPR arts. 35(2) e 38(1)'],
      fix: ['Envolver o encarregado desde o início', 'Garantir autonomia e acesso à alta gestão'],
      adv: 'A Res. 18/2024 detalha atribuições do encarregado, incluindo orientar sobre boas práticas e participar de avaliações.' }
  ],
  quiz: [
    { q: 'Quando fazer o RIPD?', o: ['Depois do lançamento', 'Antes do tratamento de alto risco', 'Só se a ANPD pedir'], a: 1, why: 'Avaliação de impacto é preventiva; no GDPR, obrigatória antes (art. 35).' },
    { q: 'Qual destes é gatilho típico de alto risco?', o: ['Newsletter', 'Biometria de crianças em larga escala', 'Formulário de contato'], a: 1, why: 'Dado sensível, crianças e larga escala combinados.' },
    { q: 'Quem deve participar do RIPD?', o: ['Só a TI', 'Encarregado e áreas envolvidas', 'Só o fornecedor'], a: 1, why: 'O encarregado orienta; negócio, TI e jurídico decidem juntos.' }
  ],
  aula: { obj: 'Esboçar um RIPD de uma página.', dur: '60 min',
    steps: ['10 min — Erros da cena', '30 min — Preencher: descrição, necessidade, riscos, medidas, risco residual', '10 min — Apresentação', '10 min — Quiz'],
    disc: ['Quando a resposta certa do RIPD é “não faça”?', 'Quem aceita o risco residual?'] }
},
/* 9 ------------------------------------------------------------------ */
{ id: 'ia', n: 9, t: 'IA e dados pessoais', en: 'AI and personal data',
  sum: {
    ini: 'Se um robô decidir algo importante sobre você, como negar um benefício, você tem direito de saber por quê e pedir que uma pessoa revise. E seus dados não devem virar “ração” de IA sem avisar.',
    int: 'LGPD art. 20: direito à revisão de decisões automatizadas e a informações sobre critérios. GDPR art. 22 limita decisões exclusivamente automatizadas. O AI Act europeu (Reg. 2024/1689) classifica sistemas por risco; no Brasil, o PL 2338/2023 foi aprovado no Senado e está na Câmara.',
    adv: 'LGPD arts. 6º IX (não discriminação), 20 §§1º–2º; GDPR arts. 13(2)(f), 22, Considerando 71; Regulamento (UE) 2024/1689 (AI Act); PL 2338/2023 em tramitação. ISO/IEC 42001 (sistema de gestão de IA) e ISO/IEC 23894 (risco em IA). Treinar com dados pessoais exige base legal, finalidade compatível e transparência.'
  },
  sumEn: 'You can ask for human review of important automated decisions and for the criteria used. Personal data should not silently become AI training fuel.',
  norms: ['LGPD arts. 6º IX, 20', 'GDPR art. 22', 'Regulamento (UE) 2024/1689 (AI Act)', 'PL 2338/2023 (em tramitação)', 'ISO/IEC 42001'],
  scene: `<div class="sc-card"><b>Benefício social — {org}</b>
    <div class="sc-note">[[pin:ia1]]Resultado: NEGADO. Motivo: “O algoritmo decidiu.” Não cabe recurso.</div>
    <div class="sc-note">[[pin:ia2]]Aviso do chatbot: “Tudo o que você digitar, incluindo seu {doc}, será usado para treinar nossa IA.” (letra 6px)</div>
    <div class="sc-note">[[pin:ia3]]Relatório interno: “Taxa de negação 3x maior no bairro {street}. Normal, é o modelo.”</div></div>`,
  errs: [
    { id: 'ia1', t: 'Decisão automatizada sem explicação nem revisão', simple: 'Você tem direito de saber por quê e de pedir revisão.',
      wrong: 'O benefício é negado por algoritmo, sem critérios informados e sem possibilidade de revisão.',
      law: ['LGPD art. 20', 'GDPR art. 22 e Considerando 71'],
      fix: ['Explicar os principais critérios em linguagem simples', 'Canal de revisão com análise humana qualificada', 'Registrar e auditar decisões'],
      adv: 'Segredo comercial pode limitar detalhes (art. 20, §1º), mas não elimina o dever de informar critérios; a ANPD pode auditar (§2º).' },
    { id: 'ia2', t: 'Dados do usuário viram treino de IA sem base clara', simple: 'Conversa com o atendimento não deveria virar treino de robô escondido.',
      wrong: 'Tudo o que o cidadão digita, inclusive documento, vai para treino, com aviso ilegível.',
      law: ['LGPD art. 6º, I e II (finalidade e adequação)', 'LGPD art. 7º e 9º', 'GDPR arts. 5(1)(b), 6, 13'],
      fix: ['Separar atendimento de treino; treino só com base legal e transparência', 'Filtrar e pseudonimizar dados antes', 'Opção clara de não participar'],
      adv: 'Finalidade compatível é o teste: o titular esperaria esse uso? Se não, a base legal provavelmente falha.' },
    { id: 'ia3', t: 'Viés ignorado', simple: 'Se o robô erra mais com um grupo, é discriminação.',
      wrong: 'A equipe vê taxa de negação três vezes maior em um bairro e considera “normal”.',
      law: ['LGPD art. 6º, IX (não discriminação)', 'AI Act (sistemas de alto risco)', 'ISO/IEC 23894'],
      fix: ['Testes de equidade antes e depois do lançamento', 'Investigar variáveis que funcionam como proxy (ex.: bairro)', 'Governança com responsáveis e métricas'],
      adv: 'Endereço frequentemente funciona como proxy de renda e raça. Monitorar métricas por grupo é parte do dever de não discriminação.' }
  ],
  quiz: [
    { q: 'Qual artigo da LGPD garante revisão de decisões automatizadas?', o: ['Art. 14', 'Art. 20', 'Art. 48'], a: 1, why: 'Art. 20.' },
    { q: 'Taxa de erro maior em um bairro indica o quê?', o: ['Nada', 'Possível viés por proxy', 'Problema de servidor'], a: 1, why: 'Variáveis como bairro podem reproduzir desigualdades e gerar discriminação.' },
    { q: 'Qual a situação do PL 2338/2023 (Marco da IA) no Brasil?', o: ['Já é lei', 'Aprovado no Senado, em análise na Câmara', 'Arquivado'], a: 1, why: 'Aprovado pelo Senado em dez/2024 e enviado à Câmara, onde segue em análise.' }
  ],
  aula: { obj: 'Avaliar um sistema de decisão automatizada quanto a transparência, revisão e viés.', dur: '50 min',
    steps: ['10 min — Erros da cena', '20 min — Grupos escrevem a “explicação ao cidadão” da decisão', '10 min — Discussão sobre proxies', '10 min — Quiz'],
    disc: ['O que é uma revisão humana de verdade?', 'Usar IA generativa no atendimento é transferência internacional?'] }
},
/* 10 ----------------------------------------------------------------- */
{ id: 'publico', n: 10, t: 'Setor público', en: 'Public sector',
  sum: {
    ini: 'O governo deve ser transparente sobre o que faz, mas isso não significa expor a vida das pessoas. Salário de servidor pode ser público; documento completo e endereço, não.',
    int: 'LGPD arts. 23–32: tratamento pelo poder público para executar políticas públicas, com publicidade das hipóteses e encarregado. A LAI (Lei 12.527/2011) garante transparência, mas protege informações pessoais (art. 31). O Marco Civil (Lei 12.965/2014) define guarda de registros de acesso.',
    adv: 'LGPD arts. 7º III, 23 (informar hipóteses, encarregado), 26 (uso compartilhado), 27, 29–32; LAI arts. 6º III e 31; Marco Civil arts. 10, 13 e 15 (registros de acesso a aplicações por 6 meses, sob sigilo); Decreto 10.046/2019 (compartilhamento entre órgãos). Equilibrar transparência ativa com minimização.'
  },
  sumEn: 'Government must be transparent about what it does without exposing people\'s lives. Balance freedom-of-information law with data minimization.',
  norms: ['LGPD arts. 23–32', 'Lei de Acesso à Informação, art. 31', 'Marco Civil da Internet, arts. 10, 13, 15', 'Decreto 10.046/2019'],
  scene: `<div class="sc-card"><b>Portal da Transparência — {org}</b>
    <table class="sc-t"><tr><th>Servidor</th><th>{doc}</th><th>Endereço</th><th>Remuneração</th></tr><tr><td>{p0}</td><td class="sc-bad">{docnum}</td><td class="sc-bad">{street}, 210</td><td>{cur} 6.200</td></tr></table>[[pin:p1]]
    <div class="sc-note">[[pin:p2]]Ofício: “Enviamos a base completa da saúde à secretaria de esportes, para divulgar a maratona.”</div>
    <div class="sc-note">[[pin:p3]]Logs de acesso do portal: guardados para sempre, abertos a qualquer servidor curioso.</div></div>`,
  errs: [
    { id: 'p1', t: 'Transparência que expõe documento e endereço', simple: 'Mostrar o salário pode; mostrar onde a pessoa mora, não.',
      wrong: 'O portal publica documento completo e endereço residencial de servidores junto com a remuneração.',
      law: ['LAI art. 31 (informação pessoal)', 'LGPD arts. 6º III e 23', 'LGPD art. 26'],
      fix: ['Publicar nome, cargo e remuneração, sem documento completo e endereço', 'Mascarar identificadores', 'Revisar cada coluna publicada: qual interesse público ela atende?'],
      adv: 'Transparência ativa é dever, mas cada campo publicado precisa passar no teste de necessidade.' },
    { id: 'p2', t: 'Compartilhamento entre órgãos sem finalidade compatível', simple: 'Dado de saúde não serve para fazer propaganda de maratona.',
      wrong: 'A base da saúde foi enviada a outra secretaria para divulgar evento.',
      law: ['LGPD art. 26 (uso compartilhado para políticas públicas)', 'LGPD art. 11 (dados sensíveis)', 'LGPD art. 6º, I'],
      fix: ['Compartilhar só o necessário e para finalidade compatível', 'Formalizar, publicar e registrar o compartilhamento', 'Nunca dados de saúde para comunicação'],
      adv: 'O uso compartilhado deve atender finalidades específicas de execução de políticas públicas e respeitar os princípios (art. 26).' },
    { id: 'p3', t: 'Logs guardados sem prazo e sem controle', simple: 'Registro de acesso também é dado pessoal e precisa de cuidado.',
      wrong: 'Logs ficam para sempre e qualquer servidor pode consultar.',
      law: ['Marco Civil arts. 10, 13 e 15', 'LGPD arts. 15–16 (término do tratamento)', 'ISO/IEC 27001 A.8.15'],
      fix: ['Definir retenção conforme norma aplicável', 'Acesso restrito, com trilha', 'Eliminação segura ao fim do prazo'],
      adv: 'Logs têm dupla natureza: evidência de segurança e dado pessoal. Retenção e acesso precisam ser justificados.' }
  ],
  quiz: [
    { q: 'Qual artigo da LAI trata de informações pessoais?', o: ['Art. 10', 'Art. 31', 'Art. 50'], a: 1, why: 'A LAI, art. 31, disciplina o tratamento de informações pessoais.' },
    { q: 'Publicar o endereço residencial de servidores no portal da transparência é adequado?', o: ['Sim, é transparência', 'Não, falha no teste de necessidade', 'Só para cargos de chefia'], a: 1, why: 'O interesse público é sobre a função e o gasto, não sobre onde a pessoa mora.' },
    { q: 'O que a LGPD exige do poder público quanto às hipóteses de tratamento?', o: ['Nada', 'Informar publicamente as hipóteses e indicar encarregado', 'Pedir consentimento sempre'], a: 1, why: 'Art. 23, I e III.' }
  ],
  aula: { obj: 'Equilibrar transparência e proteção de dados em um portal público.', dur: '50 min',
    steps: ['10 min — Erros da cena', '20 min — Revisar coluna por coluna de um portal de transparência', '10 min — Discutir compartilhamento entre órgãos', '10 min — Quiz'],
    disc: ['Qual o limite entre fiscalização cidadã e exposição?', 'Quando um órgão pode recusar um pedido de LAI por conter dados pessoais?'] }
}
];

/* Violações do laboratório integrado (portal completo). mod = módulo relacionado. */
window.LAB = [
  { id: 'https', mod: 'acesso', t: 'Site sem HTTPS', simple: 'Sem cadeado, qualquer um na mesma rede lê o que você digita.', wrong: 'Login, documentos e renda trafegam em HTTP puro.', law: ['LGPD art. 46', 'GDPR art. 32', 'ISO/IEC 27001 A.8.24', 'OWASP: falhas criptográficas'], fix: ['TLS em todo o site com HSTS', 'Cookies Secure e HttpOnly', 'Renovação automática de certificados'], adv: 'Cabeçalhos como CSP e HSTS completam a proteção em trânsito.' },
  { id: 'cookie', mod: 'consent', t: 'Banner de cookies enganoso', simple: 'Tudo marcado e um botão gigante de aceitar: isso é empurrão, não escolha.', wrong: 'Finalidades pré-marcadas, “Aceitar tudo” enorme e “recusar” escondido.', law: ['LGPD arts. 5º XII e 8º', 'GDPR art. 7; Considerando 32', 'EDPB Diretrizes 03/2022'], fix: ['Nada pré-marcado', 'Aceitar e recusar com o mesmo destaque', 'Revogação fácil'], adv: 'Consentimento nulo derruba todo o tratamento baseado nele.' },
  { id: 'login', mod: 'acesso', t: 'Login frágil e senha padrão', simple: 'Senha 123456 e visível na tela é convite para invasão.', wrong: 'Senha em texto, senha padrão divulgada e “lembrar senha” em claro no navegador. Sem MFA.', law: ['LGPD arts. 46 e 49', 'ISO/IEC 27001 A.8.5 e A.5.17', 'OWASP: falhas de autenticação'], fix: ['Hash forte (Argon2/bcrypt)', 'MFA e limite de tentativas', 'Sem senha padrão'], adv: 'Prefira MFA resistente a phishing (chaves FIDO2/passkeys).' },
  { id: 'tabela', mod: 'acesso', t: 'Base inteira aberta, sem máscara', simple: 'Qualquer visitante vê tudo de todo mundo, inclusive religião e saúde.', wrong: 'Consulta pública lista documento, endereço, telefone, renda, religião e saúde, e exporta CSV.', law: ['LGPD arts. 6º I e III, 11', 'GDPR arts. 5(1)(c), 9', 'ISO/IEC 27001 A.5.15 e A.8.11'], fix: ['Autenticação e perfil', 'Minimizar e mascarar', 'Dados sensíveis segregados', 'Exportação registrada'], adv: 'Religião e saúde são dados sensíveis: exigem base do art. 11.' },
  { id: 'idor', mod: 'acesso', t: 'ID sequencial na URL (IDOR)', simple: 'Trocar 1042 por 1043 mostra a ficha do vizinho.', wrong: 'A ficha abre por ?id=1042 e o servidor não verifica se é sua.', law: ['LGPD art. 46', 'ISO/IEC 27001 A.8.3', 'OWASP: quebra de controle de acesso'], fix: ['Checar autorização a cada requisição', 'Identificadores não previsíveis', 'Testes automatizados'], adv: 'UUID não substitui autorização; é só defesa adicional.' },
  { id: 'erro', mod: 'acesso', t: 'Erro com SQL e senha do banco', simple: 'A mensagem de erro entregou a chave do cofre.', wrong: 'Erro bruto mostra SQL concatenado, servidor, usuário e senha.', law: ['LGPD art. 46', 'ISO/IEC 27001 A.8.28 e A.8.9', 'OWASP: injeção; configuração insegura'], fix: ['Consultas parametrizadas', 'Mensagem genérica ao usuário', 'Segredos em cofre'], adv: 'Modo debug em produção é uma das configurações inseguras mais comuns.' },
  { id: 'excesso', mod: 'consent', t: 'Formulário pede dados demais', simple: 'Para reservar um livro não precisa dizer sua religião.', wrong: 'Reserva de livro exige religião, renda, nome da mãe, tipo sanguíneo e foto.', law: ['LGPD art. 6º, III', 'GDPR art. 5(1)(c)'], fix: ['Só o indispensável à finalidade', 'Opcionais marcados'], adv: 'Cada campo a mais é risco a mais no próximo vazamento.' },
  { id: 'politica', mod: 'direitos', t: 'Política genérica e sem encarregado', simple: 'Se a política diz “podemos tudo”, ela não diz nada.', wrong: '“Concorda com tudo, compartilhamos com parceiros, guardamos para sempre.” Sem contato do encarregado.', law: ['LGPD arts. 8º §4º, 9º, 18, 41', 'GDPR arts. 12–14, 37'], fix: ['Linguagem clara: dados, finalidades, base legal, prazo', 'Contato do encarregado', 'Canal de direitos'], adv: 'Transparência é princípio (art. 6º, VI) e condição para o titular exercer direitos.' },
  { id: 'log', mod: 'publico', t: 'Atividade pública e sem trilha interna', simple: 'Mostrar quem viu a ficha de quem expõe todo mundo.', wrong: 'A home exibe quem consultou quem, com IP, e não há log interno protegido.', law: ['LGPD arts. 37 e 46', 'ISO/IEC 27001 A.8.15'], fix: ['Logs protegidos e com retenção', 'Nada exposto ao público', 'Alertas de acesso anômalo'], adv: 'O IP mostrado é da faixa de documentação 203.0.113.0/24: fictício por definição.' },
  { id: 'incidente', mod: 'incidente', t: 'Vazamento como nota de rodapé', simple: '“Probleminha, mas tá tudo bem” não é comunicação de incidente.', wrong: 'Vazamento mencionado de passagem, sem comunicar autoridade nem titulares.', law: ['LGPD art. 48', 'Res. CD/ANPD nº 15/2024', 'GDPR arts. 33–34'], fix: ['Plano de resposta testado', 'Comunicar em 3 dias úteis', 'Orientar titulares'], adv: 'Registro do incidente por no mínimo 5 anos, comunicado ou não.' }
];

/* Diagnóstico de maturidade da organização */
window.DIAG = [
  { d: 'Governança', m: 'ripd', q: ['Existe encarregado (DPO) nomeado e com contato público?', 'Há política de privacidade interna aprovada pela direção?'], rec: 'Nomeie o encarregado, publique o contato e aprove uma política interna com papéis claros.' },
  { d: 'Inventário de dados', m: 'ripd', q: ['Vocês têm um registro das operações de tratamento (quais dados, para quê, onde ficam)?', 'Cada tratamento tem base legal definida?'], rec: 'Monte o inventário (art. 37) e associe base legal a cada finalidade.' },
  { d: 'Consentimento e transparência', m: 'consent', q: ['O banner de cookies permite recusar com o mesmo destaque de aceitar?', 'A política de privacidade externa é clara e atualizada?'], rec: 'Revise banner e política: linguagem simples, sem caixas pré-marcadas.' },
  { d: 'Direitos do titular', m: 'direitos', q: ['Existe canal para pedidos de titulares com prazo controlado?', 'Vocês conseguem localizar e exportar os dados de uma pessoa em até 15 dias?'], rec: 'Crie fluxo de atendimento com registro e prazos, e teste uma requisição de ponta a ponta.' },
  { d: 'Controle de acesso', m: 'acesso', q: ['Os acessos seguem perfis por função e são revisados periodicamente?', 'Sistemas críticos usam MFA?'], rec: 'Implante RBAC, revisão trimestral de acessos e MFA nos sistemas críticos.' },
  { d: 'Segurança técnica', m: 'acesso', q: ['Dados pessoais são criptografados em trânsito e em repouso?', 'Há backup testado e gestão de vulnerabilidades?'], rec: 'Priorize TLS, criptografia em repouso, backups testados e varredura de vulnerabilidades.' },
  { d: 'Incidentes', m: 'incidente', q: ['Existe plano de resposta a incidentes com papéis e prazos?', 'A equipe sabe que o prazo de comunicação é de 3 dias úteis?'], rec: 'Escreva o plano, faça um exercício simulado e mantenha registro de incidentes.' },
  { d: 'Fornecedores e transferências', m: 'transferencia', q: ['Contratos com operadores têm cláusulas de proteção de dados?', 'Transferências internacionais estão mapeadas e amparadas (ex.: cláusulas-padrão)?'], rec: 'Revise contratos de operadores e adote as cláusulas-padrão da ANPD onde houver transferência.' },
  { d: 'Pessoas e cultura', m: 'social', q: ['Há treinamento periódico de privacidade e engenharia social?', 'Existe canal para reportar suspeitas sem medo de punição?'], rec: 'Programa contínuo de conscientização com simulações e canal de reporte.' },
  { d: 'Novas tecnologias', m: 'ia', q: ['Projetos com IA ou dados sensíveis passam por avaliação de impacto antes?', 'Decisões automatizadas têm revisão humana disponível?'], rec: 'Inclua RIPD no ciclo de projetos e garanta revisão humana de decisões automatizadas.' }
];
