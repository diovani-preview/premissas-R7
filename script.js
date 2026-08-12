const evidence = {
  metodologias: {
    title: 'Metodologias ativas',
    text: 'A reunião utilizou Estudo de Caso de forma estruturada e conectou bioética e decolonialidade à implementação prática, trabalhando ainda com temas reais como pandemia e data centers.',
    ref: 'Evidências: partes 1, 12, 13, 25, 50 e 51.'
  },
  interacao: {
    title: 'Interação personalizada',
    text: 'A formadora chamou cursistas pelo nome, utilizou enquetes por chat e emojis e valorizou contribuições individuais com elogios durante a reunião.',
    ref: 'Evidências: partes 6, 10, 12, 17 e 18.'
  },
  acolhimento: {
    title: 'Acolhimento empático',
    text: 'Foi observado acolhimento cuidadoso e paciente ao lidar com a situação de uma cursista em recuperação de cirurgia, demonstrando atenção às condições de participação.',
    ref: 'Evidências: partes 7 e 8.'
  },
  recursos: {
    title: 'Domínio de recursos digitais',
    text: 'A condução integrou Classroom, slides, vídeos e Genially. O relatório destaca a demonstração segura do portal RAF e do painel Genially utilizado no estudo de caso.',
    ref: 'Evidências: partes 2, 3, 4 e 63.'
  },
  'mediacao-tecnica': {
    title: 'Mediação técnica ativa',
    text: 'Problemas de acesso foram tratados com agilidade, incluindo orientação para troca de navegador e incentivo à ajuda mútua entre os cursistas.',
    ref: 'Evidências: partes 99 e 101.'
  },
  'engajamento-digital': {
    title: 'Engajamento digital',
    text: 'Os recursos digitais não ficaram apenas como apoio visual: foram utilizados para participação ativa da turma por meio de chat, emojis e enquetes.',
    ref: 'Evidências: partes 17 e 18.'
  },
  planejamento: {
    title: 'Planejamento estruturado',
    text: 'A reunião apresentou objetivos e agenda organizada, incluindo indicação dos tempos previstos para cada etapa, favorecendo clareza e previsibilidade da condução.',
    ref: 'Evidências: partes 9 e 11.'
  },
  tempo: {
    title: 'Gestão eficaz do tempo',
    text: 'O relatório destaca a distribuição adequada de 25 minutos para a atividade em grupo e o lembrete do tempo restante, inclusive para o preenchimento do RAF.',
    ref: 'Evidências: partes 63 e 98.'
  },
  presenca: {
    title: 'Presença visual ativa',
    text: 'A câmera permaneceu aberta de forma consistente, acompanhada de postura dinâmica, gestos e contato visual, contribuindo para uma condução mais próxima e engajadora.',
    ref: 'Evidências: partes 1 e 5.'
  }
};

const modal = document.getElementById('evidenceModal');
const title = document.getElementById('modalTitle');
const text = document.getElementById('modalText');
const ref = document.getElementById('modalRef');
let lastFocused = null;

function openModal(button){
  const item = evidence[button.dataset.key];
  if(!item) return;
  lastFocused = button;
  title.textContent = item.title;
  text.textContent = item.text;
  ref.textContent = item.ref;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  modal.querySelector('.close').focus();
}

function closeModal(){
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  if(lastFocused) lastFocused.focus();
}

document.querySelectorAll('.topic').forEach(btn => btn.addEventListener('click', () => openModal(btn)));
document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if(e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });
