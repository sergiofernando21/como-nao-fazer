/* Novos módulos (11–14), domínio extra do diagnóstico. */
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
  aula: { obj: 'Revisar a jornada do empregado da seleção ao desligamento.', dur: '50 min', steps: ['10 min — Erros da cena', '20 min — Linha do tempo: seleção, admissão, contrato, monitoramento, desligamento', '10 min — Discutir monitoramento', '10 min — Quiz'], disc: ['Que monitoramento seria proporcional?', 'Por quanto tempo guardar currículos?'] }
});

DIAG.push({ d: 'Retenção e descarte', m: 'retencao', q: ['Existe tabela de prazos de guarda para os dados pessoais?', 'Mídias e equipamentos são descartados com sanitização comprovada?'], rec: 'Defina prazos por tipo de dado, automatize a eliminação e formalize o descarte seguro de mídias.' });
