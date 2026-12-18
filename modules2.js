/* Novos módulos (11–14), banco de questões (10 por módulo) e domínio extra do diagnóstico. */
MODULES.push(
{ id: 'retencao', n: 11, t: 'Retenção e descarte', en: 'Retention and disposal',
  sum: {
    ini: 'Guardar dado para sempre é acumular risco. Cada dado tem prazo: acabou a finalidade, apague ou anonimize, de um jeito que não dê para recuperar.',
    int: 'O tratamento termina quando a finalidade é alcançada ou os dados deixam de ser necessários (LGPD art. 15), e então os dados devem ser eliminados, salvo as exceções do art. 16. Isso pede tabela de temporalidade, rotinas de exclusão, backups com expiração e descarte seguro de mídias.',
    adv: 'LGPD arts. 15–16; GDPR arts. 5(1)(e) e 17; ISO/IEC 27001 A.5.33 (proteção de registros), A.7.14 (descarte e reutilização seguros de equipamentos), A.8.10 (exclusão de informação); NIST SP 800-88 (sanitização de mídias); no setor público, Lei 8.159/1991 e as tabelas de temporalidade do arquivo.'
  },
  sumEn: 'Keeping data forever piles up risk. Every record needs a retention period and secure deletion or anonymization at the end.',
  norms: ['LGPD arts. 15–16', 'GDPR arts. 5(1)(e) e 17', 'ISO/IEC 27001 A.5.33, A.7.14, A.8.10', 'NIST SP 800-88', 'Lei 8.159/1991 (arquivos públicos)'],
  scene: `<div class="sc-card"><b>Almoxarifado digital — {org}</b>
    <div class="sc-note">[[pin:rt1]]Servidor “BACKUP_FINAL_v2_AGORA_VAI” com cadastros desde 1998. Justificativa: “vai que precisa”.</div>
    <div class="sc-note">[[pin:rt2]]HDs antigos doados à {school} depois de uma “formatação rápida” de 40 segundos.</div>
    <div class="sc-note">[[pin:rt3]]Botão “Excluir minha conta”: marca o cadastro como inativo. Os dados seguem na base, nos backups e em 14 planilhas.</div></div>`,
  errs: [
    { id: 'rt1', t: 'Guarda eterna “por precaução”', simple: '“Vai que precisa” não é finalidade.', wrong: 'Cadastros de décadas atrás seguem guardados sem finalidade nem prazo definidos.', law: ['LGPD art. 6º, III (necessidade)', 'LGPD art. 15', 'GDPR art. 5(1)(e)'], fix: ['Tabela de temporalidade por tipo de dado', 'Rotina automática de eliminação ou anonimização', 'Revisão anual dos prazos'], adv: 'Prazos vêm de obrigações legais (fiscais, trabalhistas, arquivísticas) ou da finalidade; sem um dos dois, o dado não deveria estar ali.' },
    { id: 'rt2', t: 'Descarte inseguro de mídias', simple: 'Formatação rápida não apaga: só esconde.', wrong: 'Discos foram doados após formatação rápida; os dados podem ser recuperados com ferramentas gratuitas.', law: ['ISO/IEC 27001 A.7.14', 'NIST SP 800-88', 'LGPD art. 46'], fix: ['Sanitização adequada à mídia (sobrescrita, apagamento criptográfico, destruição física)', 'Certificado de descarte', 'Inventário de mídias'], adv: 'Em SSDs, sobrescrever não garante; prefira criptografia de disco desde o início e apagamento criptográfico (destruir a chave).' },
    { id: 'rt3', t: 'Exclusão de fachada', simple: 'Marcar como “inativo” não é apagar.', wrong: 'O pedido de exclusão só muda um status; os dados continuam em produção, backups e cópias paralelas.', law: ['LGPD art. 16 e art. 18, VI', 'GDPR art. 17', 'ISO/IEC 27001 A.8.10'], fix: ['Mapear todas as cópias do dado', 'Excluir em produção e expirar em backups', 'Confirmar ao titular o que foi apagado e o que a lei manda manter'], adv: 'Backups podem manter o dado até expirarem, desde que haja controle para não restaurar o que foi eliminado.' }
  ],
  quiz: [
    { q: 'Quando o tratamento de dados deve terminar?', o: ['Nunca', 'Quando a finalidade for alcançada ou os dados deixarem de ser necessários', 'Quando o servidor encher'], a: 1, why: 'LGPD art. 15.' },
    { q: 'Qual exceção permite conservar dados após o término do tratamento?', o: ['Cumprimento de obrigação legal ou regulatória', '“Vai que precisa”', 'Marketing futuro'], a: 0, why: 'LGPD art. 16, I.' },
    { q: 'Formatação rápida antes de doar um disco basta?', o: ['Sim', 'Não: é preciso sanitização adequada à mídia', 'Só em SSD'], a: 1, why: 'A formatação rápida não apaga o conteúdo; veja NIST SP 800-88.' },
    { q: 'Para que serve uma tabela de temporalidade?', o: ['Definir prazos de guarda e destinação', 'Listar senhas', 'Medir a temperatura do servidor'], a: 0, why: 'Ela diz por quanto tempo cada tipo de registro fica e o que acontece depois.' },
    { q: 'Marcar a conta como “inativa” equivale a eliminar?', o: ['Sim', 'Não', 'Só depois de 1 dia'], a: 1, why: 'Os dados continuam lá; eliminação exige apagar de fato (art. 16 e art. 18, VI).' },
    { q: 'O que fazer com backups que contêm dados excluídos?', o: ['Ignorar', 'Política de expiração e controle para não restaurá-los', 'Guardar para sempre'], a: 1, why: 'Backups expiram no ciclo normal, com cuidado para não reintroduzir o dado eliminado.' },
    { q: 'No GDPR, o princípio da limitação da conservação está no:', o: ['Art. 5(1)(e)', 'Art. 22', 'Art. 44'], a: 0, why: 'Art. 5(1)(e).' },
    { q: 'A anonimização pode substituir a eliminação?', o: ['Sim, para uso exclusivo do controlador, vedado o acesso por terceiro', 'Nunca', 'É obrigatória sempre'], a: 0, why: 'LGPD art. 16, IV.' },
    { q: 'Documentos de órgão público seguem também:', o: ['A Lei de Arquivos (8.159/1991) e as tabelas do arquivo', 'Só a LGPD', 'Nada'], a: 0, why: 'A gestão documental pública tem regras próprias de guarda e eliminação.' },
    { q: 'Guardar dados “por precaução” viola qual princípio?', o: ['Necessidade', 'Nenhum', 'Só a ética'], a: 0, why: 'Art. 6º, III: limitação ao mínimo necessário.' }
  ],
  aula: { obj: 'Esboçar uma política de retenção e descarte.', dur: '50 min', steps: ['10 min — Erros da cena', '20 min — Grupos montam tabela: dado, finalidade, prazo, fundamento, destinação', '10 min — Discutir backups e mídias', '10 min — Quiz'], disc: ['Quem decide o prazo quando a lei não diz?', 'Como provar que um dado foi realmente apagado?'] }
},
{ id: 'devseguro', n: 12, t: 'Desenvolvimento seguro', en: 'Secure development',
  sum: {
    ini: 'Privacidade se constrói no código: não guardar senha em texto, não espalhar dados em logs, não testar com dados reais e checar segurança antes de publicar.',
    int: 'Privacidade desde a concepção (LGPD art. 46, §2º; GDPR art. 25): requisitos de privacidade no backlog, segredos fora do código, logs sem dados pessoais, dados de teste fictícios, testes de segurança e atualização de dependências.',
    adv: 'ISO/IEC 27001 A.8.25 (ciclo de desenvolvimento seguro), A.8.26 (requisitos de segurança), A.8.28 (codificação segura), A.8.29 (testes), A.8.31 (separação de ambientes), A.8.33 (informação de teste). OWASP ASVS e SAMM; NIST SSDF (SP 800-218). Use análise estática, de dependências (SCA) e de segredos no CI.'
  },
  sumEn: 'Privacy is built in code: no secrets in repos, no personal data in logs, no real data in tests, security checks before release.',
  norms: ['LGPD art. 46, §2º', 'GDPR art. 25', 'ISO/IEC 27001 A.8.25–A.8.33', 'OWASP ASVS', 'NIST SP 800-218 (SSDF)'],
  scene: `<div class="sc-card"><b>Repositório do {portal} — pull request nº 42 “ajustes finais (agora vai)”</b>
    <div class="sc-note">[[pin:ds1]]<code>config.js</code>: <code>DB_PASS="Senha@2019"</code> e chave de API do pagamento, versionados e públicos.</div>
    <div class="sc-note">[[pin:ds2]]<code>console.log("login", usuario, senha, documento)</code> — “só pra depurar, depois eu tiro”. Faz 3 anos.</div>
    <div class="sc-note">[[pin:ds3]]Homologação usa cópia completa da produção, com dados reais de cidadãos, acessível a 40 terceirizados.</div></div>`,
  errs: [
    { id: 'ds1', t: 'Segredos no repositório', simple: 'Senha no código é senha publicada.', wrong: 'Senha do banco e chave de API estão versionadas no repositório.', law: ['ISO/IEC 27001 A.8.28 e A.5.17', 'LGPD art. 46'], fix: ['Cofre de segredos ou variáveis protegidas', 'Revogar e rotacionar o segredo vazado', 'Varredura de segredos no CI'], adv: 'Apagar o commit não basta: o segredo já pode ter sido copiado. Rotacione primeiro.', dev: 'Adicione um pre-commit com gitleaks/trufflehog e bloqueie merge com segredo detectado.' },
    { id: 'ds2', t: 'Dados pessoais e senha em log', simple: 'Log é lido por muita gente: não ponha senha lá.', wrong: 'O sistema registra usuário, senha e documento em texto claro nos logs.', law: ['LGPD arts. 6º III e 46', 'ISO/IEC 27001 A.8.15 e A.8.11'], fix: ['Nunca logar segredos', 'Mascarar ou omitir dados pessoais nos logs', 'Acesso restrito e retenção definida para logs'], adv: 'Logs vão para ferramentas de terceiros (observabilidade); cada campo pessoal ali é uma transferência a mais.', dev: 'Use logger estruturado com lista de campos proibidos (redaction) aplicada antes de serializar.' },
    { id: 'ds3', t: 'Dados reais em ambiente de teste', simple: 'Teste com gente de mentira, não com cidadão de verdade.', wrong: 'A homologação é uma cópia da produção aberta a muitos terceirizados.', law: ['ISO/IEC 27001 A.8.31 e A.8.33', 'LGPD art. 6º, III'], fix: ['Massa de dados fictícia (use o Gerador)', 'Se inevitável, anonimizar ou mascarar antes de copiar', 'Ambientes separados com acessos próprios'], adv: 'Ambiente de teste costuma ter menos controles que produção: é o caminho mais fácil para um vazamento.' }
  ],
  quiz: [
    { q: 'Onde guardar segredos como senhas e chaves?', o: ['No código', 'Em cofre de segredos ou variáveis protegidas', 'No README'], a: 1, why: 'Segredo no repositório se espalha com cada cópia.' },
    { q: 'Logar a senha do usuário para depurar é:', o: ['Ok em homologação', 'Nunca aceitável', 'Ok se apagar depois'], a: 1, why: 'Senha não deve ser registrada em lugar nenhum.' },
    { q: 'Dados de teste devem ser:', o: ['Cópia da produção', 'Fictícios ou anonimizados', 'Dados dos próprios funcionários'], a: 1, why: 'ISO/IEC 27001 A.8.33.' },
    { q: 'Onde a LGPD trata de segurança desde a concepção?', o: ['Art. 46, §2º', 'Art. 14', 'Art. 52'], a: 0, why: 'Art. 46, §2º.' },
    { q: 'O que é o OWASP ASVS?', o: ['Padrão de verificação de segurança de aplicações', 'Uma linguagem', 'Um framework de interface'], a: 0, why: 'Application Security Verification Standard.' },
    { q: 'Consultas SQL seguras usam:', o: ['Concatenação de strings', 'Consultas parametrizadas', 'eval()'], a: 1, why: 'Parâmetros impedem injeção.' },
    { q: 'Ambientes de desenvolvimento, teste e produção devem ser:', o: ['O mesmo', 'Separados', 'Públicos'], a: 1, why: 'ISO/IEC 27001 A.8.31.' },
    { q: 'Quando o requisito de privacidade entra no projeto?', o: ['Depois do go-live', 'No backlog desde o início', 'Só se o cliente pedir'], a: 1, why: 'Privacy by design.' },
    { q: 'Dependências com vulnerabilidades conhecidas:', o: ['Ignorar', 'Monitorar e atualizar (SCA)', 'Desligar os testes'], a: 1, why: 'Componentes vulneráveis estão no OWASP Top 10.' },
    { q: 'Segredo commitado por engano. Primeiro passo?', o: ['Apagar o commit e pronto', 'Revogar e rotacionar o segredo', 'Nada'], a: 1, why: 'O segredo pode já ter sido copiado; troque-o antes de limpar o histórico.' }
  ],
  aula: { obj: 'Revisar um pull request com olhar de privacidade.', dur: '60 min', steps: ['10 min — Erros da cena', '25 min — Revisão em duplas de um trecho de código fictício', '15 min — Montar checklist de PR com privacidade', '10 min — Quiz'], disc: ['Que dados pessoais cabem num log?', 'Quem aprova a cópia de dados para homologação?'] }
},
{ id: 'saude', n: 13, t: 'Saúde e dados sensíveis', en: 'Health and sensitive data',
  sum: {
    ini: 'Dados de saúde contam muito sobre a pessoa e podem gerar discriminação. Só quem cuida do paciente deve ver, e só o necessário.',
    int: 'Dado de saúde é sensível (LGPD art. 5º, II) e só pode ser tratado nas hipóteses do art. 11, como tutela da saúde por profissionais e serviços de saúde. É vedado o compartilhamento com objetivo de vantagem econômica, salvo exceções (art. 11, §4º), e operadoras não podem usá-lo para seleção de riscos (§5º).',
    adv: 'LGPD arts. 5º II, 11 (§§4º–5º), 13 (pesquisa em saúde pública); Lei 13.787/2018 (prontuário eletrônico, guarda mínima de 20 anos); sigilo profissional; GDPR art. 9(2)(h); ISO 27799 (segurança da informação em saúde).'
  },
  sumEn: 'Health data is sensitive: only those caring for the patient should see it, and never shared for economic advantage.',
  norms: ['LGPD arts. 5º II, 11, 13', 'Lei 13.787/2018 (prontuário eletrônico)', 'GDPR art. 9', 'ISO 27799'],
  scene: `<div class="sc-card"><b>Unidade de Saúde de {city}</b>
    <div class="sc-note">[[pin:sa1]]TV da sala de espera: “Próximo: {p0} — consulta de retorno, exame positivo”. Pipoca para todos.</div>
    <div class="sc-note">[[pin:sa2]]Parceria: a farmácia “Cura Total” recebe a lista de pacientes com doença crônica para oferecer “descontos exclusivos”.</div>
    <div class="sc-note">[[pin:sa3]]Prontuário eletrônico: senha única “saude123” para os 60 funcionários, do médico ao vigia.</div></div>`,
  errs: [
    { id: 'sa1', t: 'Diagnóstico exposto em público', simple: 'Ninguém precisa saber o resultado do exame do vizinho.', wrong: 'A chamada na TV mostra nome e informação de saúde para toda a sala.', law: ['LGPD arts. 5º II e 11', 'LGPD art. 6º, III', 'Sigilo profissional'], fix: ['Chamar por senha ou primeiro nome', 'Nunca exibir informação clínica em painel', 'Treinar recepção'], adv: 'Exposição de dado sensível em local público é incidente de confidencialidade, mesmo sem “hacker”.' },
    { id: 'sa2', t: 'Compartilhamento com vantagem econômica', simple: 'Diagnóstico não é lista de clientes para farmácia.', wrong: 'A lista de pacientes crônicos vai para uma farmácia para ações comerciais.', law: ['LGPD art. 11, §4º', 'LGPD art. 6º, I'], fix: ['Encerrar o compartilhamento', 'Avaliar comunicação de incidente', 'Qualquer parceria passa por base legal e RIPD'], adv: 'O §4º veda comunicação ou uso compartilhado de dados de saúde para obter vantagem econômica, salvo exceções específicas em benefício do titular.' },
    { id: 'sa3', t: 'Prontuário com senha única para todos', simple: 'Cada um vê só o que precisa, com seu próprio login.', wrong: 'Todos os funcionários usam a mesma senha e veem todos os prontuários.', law: ['ISO 27799', 'ISO/IEC 27001 A.5.15 e A.8.5', 'LGPD art. 46'], fix: ['Login individual com MFA', 'Perfis por função (clínico, administrativo)', 'Registro de quem abriu cada prontuário'], adv: 'Acesso “quebra-vidro” para emergência é aceitável, desde que registrado e revisado depois.' }
  ],
  quiz: [
    { q: 'Dado de saúde é:', o: ['Dado comum', 'Dado sensível', 'Dado anonimizado'], a: 1, why: 'LGPD art. 5º, II.' },
    { q: 'Compartilhar dados de saúde para obter vantagem econômica é:', o: ['Livre', 'Vedado, salvo exceções', 'Obrigatório'], a: 1, why: 'Art. 11, §4º.' },
    { q: 'Operadora de plano pode usar dados de saúde para seleção de riscos na contratação?', o: ['Sim', 'Não', 'Só com consentimento'], a: 1, why: 'Art. 11, §5º.' },
    { q: 'Base legal típica de serviços de saúde para dados sensíveis:', o: ['Tutela da saúde', 'Legítimo interesse', 'Proteção do crédito'], a: 0, why: 'Art. 11, II, “f”.' },
    { q: 'Qual lei trata do prontuário eletrônico?', o: ['Lei 13.787/2018', 'Lei 12.527/2011', 'Lei 8.078/1990'], a: 0, why: 'Ela prevê digitalização e guarda mínima de 20 anos.' },
    { q: 'Chamar o paciente pelo diagnóstico na sala de espera:', o: ['Ok', 'Expõe dado sensível', 'Só ok para adultos'], a: 1, why: 'Viola necessidade e confidencialidade.' },
    { q: 'Norma ISO específica de segurança em saúde:', o: ['ISO 27799', 'ISO 9001', 'ISO 22000'], a: 0, why: 'ISO 27799 aplica a 27002 à saúde.' },
    { q: 'Estudos em saúde pública devem usar dados:', o: ['Sem cuidado', 'Preferencialmente anonimizados ou pseudonimizados, em ambiente controlado', 'Nunca'], a: 1, why: 'LGPD art. 13.' },
    { q: 'No GDPR, dados de saúde são “categoria especial” no:', o: ['Art. 9', 'Art. 44', 'Art. 33'], a: 0, why: 'Art. 9.' },
    { q: 'O atestado médico de um empregado deve ser acessado por:', o: ['Qualquer colega', 'Só quem precisa, com sigilo', 'Todos, no mural'], a: 1, why: 'Necessidade e confidencialidade.' }
  ],
  aula: { obj: 'Mapear quem precisa ver o quê numa unidade de saúde.', dur: '50 min', steps: ['10 min — Erros da cena', '20 min — Matriz de acesso: recepção, enfermagem, médico, faturamento', '10 min — Discutir parcerias comerciais', '10 min — Quiz'], disc: ['Como chamar pacientes sem expor ninguém?', 'Quando uma parceria com farmácia poderia ser lícita?'] }
},
{ id: 'rh', n: 14, t: 'RH e dados de empregados', en: 'HR and employee data',
  sum: {
    ini: 'A empresa precisa de dados de quem trabalha lá, mas não de tudo e não para sempre. Contratar, monitorar e desligar também seguem a LGPD.',
    int: 'Bases comuns: cumprimento de obrigação legal (eSocial, CLT) e execução de contrato. Na seleção, só o necessário e sem discriminação. Monitoramento: proporcional, com finalidade legítima e informado. Saúde, filiação sindical e biometria são sensíveis (art. 11). Consentimento é frágil na relação de emprego.',
    adv: 'LGPD arts. 7º II e V, 11 II “a” e “d”; Lei 9.029/1995 (veda práticas discriminatórias, como exigir teste de gravidez); CLT; eSocial; GDPR art. 88; ISO/IEC 27001 A.6.1 (triagem) e A.6.5 (responsabilidades após o desligamento), A.5.18.'
  },
  sumEn: 'Employers need staff data, but not everything and not forever. Hiring, monitoring and offboarding follow data protection rules too.',
  norms: ['LGPD arts. 7º, 11', 'Lei 9.029/1995', 'CLT e eSocial', 'GDPR art. 88', 'ISO/IEC 27001 A.6.1, A.6.5, A.5.18'],
  scene: `<div class="sc-card"><b>Recursos Humanos — {org}</b>
    <div class="sc-note">[[pin:rh1]]Ficha de candidato: religião, “pretende engravidar?”, filiação sindical e a senha das redes sociais “para conhecer melhor”.</div>
    <div class="sc-note">[[pin:rh2]]Planilha “Salários_e_atestados_2026” compartilhada com “qualquer pessoa da organização com o link”.</div>
    <div class="sc-note">[[pin:rh3]]Software instalado nos notebooks grava tela e webcam o dia todo. Ninguém foi avisado. “Confiança é tudo.”</div></div>`,
  errs: [
    { id: 'rh1', t: 'Seleção com perguntas discriminatórias e abusivas', simple: 'Para contratar, pergunte sobre o trabalho, não sobre a vida.', wrong: 'A ficha pede religião, intenção de engravidar, filiação sindical e senha de redes sociais.', law: ['Lei 9.029/1995', 'LGPD arts. 6º III e IX, 11', 'GDPR art. 9'], fix: ['Perguntar só o necessário à vaga', 'Nunca pedir senhas', 'Prazo de guarda para candidatos não aprovados'], adv: 'A Lei 9.029/1995 proíbe práticas discriminatórias no acesso ao emprego, como exigir teste ou atestado de gravidez.' },
    { id: 'rh2', t: 'Salários e atestados abertos para todos', simple: 'Holerite e atestado não são assunto de corredor.', wrong: 'Salários e atestados estão numa planilha acessível a toda a empresa.', law: ['LGPD arts. 11 e 46', 'ISO/IEC 27001 A.5.15'], fix: ['Acesso restrito ao RH e à medicina do trabalho', 'Sistema próprio em vez de planilha', 'Revisar links compartilhados'], adv: 'Atestados com CID são dados de saúde: base do art. 11 e sigilo.' },
    { id: 'rh3', t: 'Monitoramento oculto e desproporcional', simple: 'Vigiar tudo, escondido, não é gestão.', wrong: 'Tela e webcam são gravadas o tempo todo, sem aviso nem finalidade definida.', law: ['LGPD arts. 6º I, III e VI', 'LGPD art. 9º', 'GDPR art. 88'], fix: ['Definir finalidade e avaliar proporcionalidade', 'Informar claramente os empregados', 'Preferir medidas menos invasivas; RIPD antes'], adv: 'Monitoramento contínuo por webcam dificilmente passa no teste de necessidade e proporcionalidade.' }
  ],
  quiz: [
    { q: 'Exigir teste de gravidez na admissão é:', o: ['Permitido', 'Proibido', 'Permitido para chefias'], a: 1, why: 'Lei 9.029/1995.' },
    { q: 'Base legal comum para enviar dados ao eSocial:', o: ['Consentimento', 'Cumprimento de obrigação legal', 'Legítimo interesse'], a: 1, why: 'Art. 7º, II.' },
    { q: 'Monitoramento de empregados deve ser:', o: ['Secreto', 'Proporcional, informado e com finalidade legítima', 'Ilimitado'], a: 1, why: 'Finalidade, necessidade e transparência.' },
    { q: 'Pedir a senha das redes sociais do candidato é:', o: ['Boa prática', 'Abusivo e desnecessário', 'Obrigatório'], a: 1, why: 'Não há finalidade legítima que justifique.' },
    { q: 'Filiação sindical é:', o: ['Dado sensível', 'Dado público', 'Irrelevante'], a: 0, why: 'Art. 5º, II.' },
    { q: 'Dados de candidatos não contratados devem:', o: ['Ficar para sempre', 'Ter prazo de guarda definido e informado', 'Ser vendidos'], a: 1, why: 'Necessidade e término do tratamento.' },
    { q: 'Consentimento é boa base no emprego?', o: ['Sempre', 'Frequentemente frágil pela subordinação', 'Proibido'], a: 1, why: 'Difícil ser livre quando o emprego depende disso.' },
    { q: 'Quem acessa a planilha de salários?', o: ['Todos', 'Só quem precisa para a função', 'Estagiários'], a: 1, why: 'Mínimo privilégio.' },
    { q: 'Ao desligar um empregado:', o: ['Manter acessos', 'Revogar acessos imediatamente', 'Esperar 6 meses'], a: 1, why: 'ISO/IEC 27001 A.5.18 e A.6.5.' },
    { q: 'Biometria para registro de ponto é:', o: ['Dado comum', 'Dado sensível, com base do art. 11 e segurança reforçada', 'Proibida'], a: 1, why: 'Biometria é dado sensível.' }
  ],
  aula: { obj: 'Revisar a jornada do empregado da seleção ao desligamento.', dur: '50 min', steps: ['10 min — Erros da cena', '20 min — Linha do tempo: seleção, admissão, contrato, monitoramento, desligamento', '10 min — Discutir monitoramento', '10 min — Quiz'], disc: ['Que monitoramento seria proporcional?', 'Por quanto tempo guardar currículos?'] }
});

/* Banco de questões: +7 para cada módulo original (total 10) */
const QB = {
 consent: [
  { q: 'De quem é o ônus de provar que o consentimento foi obtido corretamente?', o: ['Do titular', 'Do controlador', 'Da ANPD'], a: 1, why: 'LGPD art. 8º, §2º.' },
  { q: 'Cookies estritamente necessários precisam de consentimento?', o: ['Sim, sempre', 'Em regra não, mas devem ser informados', 'Só no GDPR'], a: 1, why: 'São indispensáveis ao serviço pedido; transparência continua obrigatória.' },
  { q: 'A finalidade de um tratamento baseado em consentimento mudou. E agora?', o: ['Nada', 'Informar previamente; o titular pode revogar', 'Apagar tudo'], a: 1, why: 'LGPD art. 9º, §2º.' },
  { q: '“Aceitar” verde gigante e “recusar” cinza minúsculo é:', o: ['Design neutro', 'Padrão enganoso', 'Exigência legal'], a: 1, why: 'Empurra a escolha (EDPB Diretrizes 03/2022).' },
  { q: 'Consentimento para dado sensível precisa ser:', o: ['Genérico', 'Específico e destacado', 'Verbal'], a: 1, why: 'Art. 11, I.' },
  { q: 'Pelo GDPR, condicionar um serviço a consentimento desnecessário afeta:', o: ['Nada', 'A validade, pois o consentimento pode não ser livre', 'Só crianças'], a: 1, why: 'GDPR art. 7(4).' },
  { q: 'Qual NÃO é base legal da LGPD?', o: ['Proteção do crédito', 'Tutela da saúde', 'Conveniência do controlador'], a: 2, why: 'As bases estão no art. 7º; conveniência não é uma delas.' }],
 acesso: [
  { q: 'O que é autenticação multifator?', o: ['Duas senhas', 'Fatores de categorias diferentes (sabe, tem, é)', 'Um captcha'], a: 1, why: 'Combinar algo que você sabe, tem ou é.' },
  { q: 'Quando revisar direitos de acesso?', o: ['Nunca', 'Periodicamente e em mudanças de função ou desligamento', 'Só em auditoria'], a: 1, why: 'ISO/IEC 27001 A.5.18.' },
  { q: 'IDOR é exemplo de:', o: ['Falha de criptografia', 'Quebra de controle de acesso', 'Phishing'], a: 1, why: 'OWASP: broken access control.' },
  { q: 'Conta privilegiada deve ter:', o: ['A mesma senha da equipe', 'MFA, registro e uso só quando necessário', 'Acesso livre'], a: 1, why: 'ISO/IEC 27001 A.8.2.' },
  { q: 'Mascaramento e criptografia:', o: ['São a mesma coisa', 'Mascaramento protege a exibição; criptografia, armazenamento e trânsito', 'Criptografia é só para senhas'], a: 1, why: 'São camadas complementares.' },
  { q: 'Senhas devem ser armazenadas:', o: ['Criptografadas de forma reversível', 'Com hash forte e salt', 'Em texto'], a: 1, why: 'Ninguém deve conseguir ler a senha original.' },
  { q: 'Logs de acesso a dados pessoais servem para:', o: ['Nada', 'Rastrear quem acessou o quê', 'Substituir backup'], a: 1, why: 'LGPD art. 37 e ISO/IEC 27001 A.8.15.' }],
 social: [
  { q: 'Smishing é:', o: ['Golpe por SMS', 'Vírus de impressora', 'Ataque físico'], a: 0, why: 'SMS + phishing.' },
  { q: 'Pretexting é:', o: ['Criar uma história falsa para obter informação', 'Tipo de criptografia', 'Backup'], a: 0, why: 'O golpista inventa um pretexto crível.' },
  { q: 'Tailgating é:', o: ['Entrar junto em área restrita aproveitando a porta aberta', 'Golpe por e-mail', 'Força bruta de senha'], a: 0, why: 'Engenharia social física.' },
  { q: 'Melhor métrica de um programa de conscientização:', o: ['Número de punidos', 'Taxa de reporte e tempo até reportar', 'Número de slides'], a: 1, why: 'Reporte rápido encurta incidentes.' },
  { q: 'MFA resistente a phishing:', o: ['SMS', 'Chaves FIDO2 / passkeys', 'Pergunta secreta'], a: 1, why: 'Vinculadas ao site verdadeiro.' },
  { q: 'O “diretor” pede por e-mail uma transferência urgente. Você:', o: ['Transfere rápido', 'Confirma por outro canal conhecido', 'Responde o e-mail pedindo confirmação'], a: 1, why: 'Responder o próprio e-mail fala com o golpista.' },
  { q: 'Por que golpes usam dados vazados?', o: ['Deixam a mensagem mais crível', 'São exigidos por lei', 'Não usam'], a: 0, why: 'Detalhe verdadeiro gera confiança.' }],
 incidente: [
  { q: 'Prazo do GDPR para notificar a autoridade:', o: ['72 horas', '3 dias úteis', '30 dias'], a: 0, why: 'GDPR art. 33.' },
  { q: 'A comunicação preliminar à ANPD pode ser complementada em:', o: ['20 dias úteis', '90 dias', 'Não pode'], a: 0, why: 'Res. CD/ANPD nº 15/2024.' },
  { q: 'Quem comunica o incidente à ANPD?', o: ['O operador', 'O controlador', 'O titular'], a: 1, why: 'Dever do controlador.' },
  { q: 'O que é incidente de segurança?', o: ['Só ataque hacker', 'Evento adverso confirmado que afete confidencialidade, integridade, disponibilidade ou autenticidade', 'Só vazamento na imprensa'], a: 1, why: 'Definição do regulamento.' },
  { q: 'Primeiro passo ao detectar um incidente:', o: ['Apagar logs', 'Conter, preservar evidências e acionar o plano', 'Publicar nota'], a: 1, why: 'Contenção e evidência primeiro.' },
  { q: 'Ransomware que só cifrou os dados é incidente?', o: ['Não', 'Sim: afeta a disponibilidade', 'Só se pagar resgate'], a: 1, why: 'Disponibilidade também é propriedade protegida.' },
  { q: 'Lições aprendidas servem para:', o: ['Punir', 'Reduzir chance e impacto de incidentes futuros', 'Arquivar'], a: 1, why: 'ISO/IEC 27001 A.5.27.' }],
 criancas: [
  { q: 'Qual lei é o ECA Digital?', o: ['Lei 15.211/2025', 'Lei 13.709/2018', 'Lei 12.965/2014'], a: 0, why: 'Estatuto Digital da Criança e do Adolescente.' },
  { q: 'Publicidade por perfilamento dirigida a crianças, pelo ECA Digital:', o: ['Permitida', 'Vedada', 'Permitida com consentimento'], a: 1, why: 'O ECA Digital proíbe.' },
  { q: 'Informações para crianças sobre o tratamento devem ser:', o: ['Em linguagem jurídica', 'Simples e adequadas à idade', 'Só para os pais'], a: 1, why: 'LGPD art. 14, §6º.' },
  { q: 'O consentimento do art. 14, §1º, é dado por:', o: ['A própria criança', 'Pelo menos um dos pais ou responsável legal', 'A escola'], a: 1, why: 'Art. 14, §1º.' },
  { q: 'Coletar dado de criança sem consentimento é admitido para:', o: ['Contatar os pais uma vez ou para proteção, sem armazenar', 'Marketing', 'Nunca'], a: 0, why: 'Art. 14, §3º.' },
  { q: 'GDPR: idade padrão para consentimento em serviços online:', o: ['13', '16, podendo os países baixar até 13', '18'], a: 1, why: 'GDPR art. 8.' },
  { q: 'Melhor padrão para app infantil:', o: ['Coletar tudo e ver depois', 'Privacidade por padrão e minimização', 'Perfil público'], a: 1, why: 'Melhor interesse e by default.' }],
 transferencia: [
  { q: 'Decisão de adequação é:', o: ['Contrato entre empresas', 'Reconhecimento de que o país protege dados adequadamente', 'Certificado ISO'], a: 1, why: 'LGPD art. 33, I.' },
  { q: 'As cláusulas-padrão da ANPD podem ser alteradas livremente?', o: ['Sim', 'Não, devem ser adotadas integralmente', 'Só o preço'], a: 1, why: 'Alterações exigem cláusulas específicas aprovadas.' },
  { q: 'Normas corporativas globais servem para:', o: ['Transferências dentro de um mesmo grupo econômico', 'Qualquer empresa', 'Só órgãos públicos'], a: 0, why: 'LGPD art. 33, II, “c”.' },
  { q: 'Prazo da Res. 19/2024 para incorporar as cláusulas-padrão:', o: ['12 meses da publicação', '5 anos', 'Imediato'], a: 0, why: 'Terminou em agosto de 2025.' },
  { q: 'No GDPR, transferências internacionais estão no:', o: ['Capítulo V', 'Art. 9', 'Art. 22'], a: 0, why: 'Arts. 44–49.' },
  { q: 'Suboperador no exterior exige:', o: ['Nada', 'Contrato com obrigações equivalentes e mecanismo de transferência', 'Só aviso no site'], a: 1, why: 'A cadeia inteira precisa de garantias.' },
  { q: 'Criptografia com chave sob controle do exportador:', o: ['Dispensa a LGPD', 'É medida suplementar que reduz o risco', 'É proibida'], a: 1, why: 'Ajuda, mas não substitui o mecanismo legal.' }],
 direitos: [
  { q: 'Portabilidade permite:', o: ['Levar seus dados a outro fornecedor', 'Apagar dados', 'Ver logs'], a: 0, why: 'Art. 18, V.' },
  { q: 'O titular pode pedir informação sobre:', o: ['Com quem os dados foram compartilhados', 'Segredo industrial completo', 'Dados de outras pessoas'], a: 0, why: 'Art. 18, VII.' },
  { q: 'A negativa de um pedido deve:', o: ['Ser silenciosa', 'Ser motivada', 'Ser cobrada'], a: 1, why: 'Art. 18, §4º.' },
  { q: 'CDC: dado inexato em cadastro de consumo deve ser corrigido em:', o: ['5 dias úteis', '30 dias', '1 ano'], a: 0, why: 'CDC art. 43, §3º.' },
  { q: 'Revogar o consentimento:', o: ['Anula tudo o que já foi feito', 'Faz cessar o tratamento, ratificados os anteriores', 'É impossível'], a: 1, why: 'Art. 8º, §5º.' },
  { q: 'A verificação de identidade em pedidos de titular deve ser:', o: ['Proporcional ao risco', 'Sempre com firma reconhecida', 'Dispensada'], a: 0, why: 'Nem frouxa, nem obstáculo.' },
  { q: 'O direito de oposição se aplica a:', o: ['Tratamento com dispensa de consentimento em descumprimento da lei', 'Nunca', 'Só consentimento'], a: 0, why: 'Art. 18, §2º.' }],
 ripd: [
  { q: 'RIPD significa:', o: ['Relatório de Impacto à Proteção de Dados Pessoais', 'Registro Interno de Processos', 'Relatório de Incidentes'], a: 0, why: 'Art. 5º, XVII.' },
  { q: 'A ANPD pode exigir um RIPD?', o: ['Não', 'Sim', 'Só o Ministério Público'], a: 1, why: 'Art. 38.' },
  { q: 'O RIPD deve conter, no mínimo:', o: ['Tipos de dados, metodologia de coleta e segurança, e análise de mitigação', 'Só assinatura', 'Lista de clientes'], a: 0, why: 'Art. 38, parágrafo único.' },
  { q: 'Risco residual é:', o: ['O que sobra após as medidas', 'Risco zero', 'Risco do fornecedor'], a: 0, why: 'Alguém precisa aceitá-lo formalmente.' },
  { q: 'Norma com metodologia de avaliação de impacto à privacidade:', o: ['ISO/IEC 29134', 'ISO 9001', 'ISO 14001'], a: 0, why: 'ISO/IEC 29134.' },
  { q: 'O RIPD deve ser revisto quando:', o: ['Nunca', 'Houver mudança relevante no tratamento', 'A cada 10 anos'], a: 1, why: 'É documento vivo.' },
  { q: 'Uma conclusão válida de RIPD é:', o: ['Não fazer o tratamento', 'Nenhuma', 'Aprovar sempre'], a: 0, why: 'Às vezes o risco não compensa.' }],
 ia: [
  { q: 'O art. 22 do GDPR trata de:', o: ['Decisões exclusivamente automatizadas com efeitos significativos', 'Cookies', 'Transferências'], a: 0, why: 'GDPR art. 22.' },
  { q: 'O AI Act da União Europeia é o:', o: ['Regulamento (UE) 2024/1689', 'Diretiva 95/46', 'GDPR'], a: 0, why: 'Regulamento 2024/1689.' },
  { q: 'Em viés algorítmico, “proxy” é:', o: ['Variável que representa indiretamente uma característica sensível', 'Servidor de rede', 'Tipo de modelo'], a: 0, why: 'Ex.: bairro como proxy de renda ou raça.' },
  { q: 'Usar dados de atendimento para treinar IA exige:', o: ['Nada', 'Base legal, finalidade compatível e transparência', 'Só aviso em letra miúda'], a: 1, why: 'Princípios do art. 6º.' },
  { q: 'Norma de sistema de gestão de IA:', o: ['ISO/IEC 42001', 'ISO/IEC 27001', 'ISO 9001'], a: 0, why: 'ISO/IEC 42001.' },
  { q: 'Revisão humana de verdade é:', o: ['Clicar “aprovar” em tudo', 'Análise por pessoa com autoridade e informação para mudar a decisão', 'Outro algoritmo'], a: 1, why: 'Revisão de fachada não atende o art. 20.' },
  { q: 'Colar dados de cidadãos numa IA pública de terceiros pode ser:', o: ['Sempre ok', 'Compartilhamento sem base e risco de vazamento', 'Anonimização'], a: 1, why: 'Os dados saem do seu controle.' }],
 publico: [
  { q: 'Base legal típica do poder público:', o: ['Execução de políticas públicas', 'Legítimo interesse sempre', 'Consentimento sempre'], a: 0, why: 'Arts. 7º, III, e 23.' },
  { q: 'Marco Civil: provedores de aplicação guardam registros de acesso por:', o: ['6 meses', '5 anos', 'Para sempre'], a: 0, why: 'Lei 12.965/2014, art. 15.' },
  { q: 'A remuneração de servidores no portal de transparência é:', o: ['Proibida', 'Em regra admitida, por interesse público', 'Só com consentimento'], a: 1, why: 'O gasto público é de interesse coletivo.' },
  { q: 'O uso compartilhado de dados entre órgãos deve:', o: ['Atender finalidades específicas de políticas públicas', 'Ser livre', 'Depender do servidor'], a: 0, why: 'Art. 26.' },
  { q: 'O poder público deve indicar encarregado?', o: ['Sim', 'Não', 'Só municípios grandes'], a: 0, why: 'Art. 23, III.' },
  { q: 'Pedido de LAI com dados pessoais de terceiros:', o: ['Entregar tudo', 'Proteger a informação pessoal', 'Recusar todo pedido'], a: 1, why: 'LAI art. 31.' },
  { q: 'Repassar dados a entidade privada pelo poder público é:', o: ['Livre', 'Vedado em regra, salvo exceções do art. 26, §1º', 'Obrigatório'], a: 1, why: 'Art. 26, §1º.' }]
};
for (const m of MODULES) if (QB[m.id]) m.quiz = m.quiz.concat(QB[m.id]);

DIAG.push({ d: 'Retenção e descarte', m: 'retencao', q: ['Existe tabela de prazos de guarda para os dados pessoais?', 'Mídias e equipamentos são descartados com sanitização comprovada?'], rec: 'Defina prazos por tipo de dado, automatize a eliminação e formalize o descarte seguro de mídias.' });
