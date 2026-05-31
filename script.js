/* ══════════════════════════════════════════════════
   CASO LINHA VERMELHA — script.js
══════════════════════════════════════════════════ */

/* ─── CONTEÚDO DOS DOSSIÊS ────────────────────── */
const DOSSIÊS = {

  alana: {
    badge: 'DOSSIÊ I · INTRODUÇÃO À INVESTIGAÇÃO CRIMINAL',
    name: 'Alana & Laura',
    photo: 'fotos/alana.jpg',
    sub: 'Introdução à Investigação Criminal',
    team: '🔦 Alana & Laura',
    req: true,
    text: `Antes de começar, deixa eu perguntar uma coisa: quem aqui gosta de séries de investigação, documentários criminais ou podcasts de crimes reais? Muita gente gosta porque tenta entender o que aconteceu, ligar pistas e descobrir quem está por trás do caso.

Mas na vida real, uma investigação criminal não funciona como nas séries. Os casos não são resolvidos em poucos minutos, e os investigadores não trabalham apenas com suspeitas. Tudo precisa ser analisado através de evidências, padrões e métodos científicos.

É justamente aí que entra a <strong>ciência forense</strong>.

A ciência forense utiliza áreas como biologia, química, medicina, tecnologia e psicologia para analisar vestígios e reconstruir acontecimentos dentro de uma investigação criminal.

E diferente do que muita gente imagina, os casos não começam encontrando o culpado. Eles começam com perguntas:

— O que aconteceu?
— Como aconteceu?
— Quem esteve naquele local?
— O que as evidências revelam?
— E principalmente: o que pode ser comprovado cientificamente?

A partir dessas perguntas, começa o processo investigativo. Cada detalhe passa a importar: comportamentos, vestígios físicos, padrões, registros digitais e até pequenas evidências que poderiam passar despercebidas.

E para mostrar como tudo isso funciona na prática, nós criamos um <strong>caso fictício interativo</strong> inspirado em métodos reais da investigação forense.`
  },

  gaby: {
    badge: 'DOSSIÊ II · PERÍCIA BIOLÓGICA & DNA',
    name: 'Gaby & Bia',
    photo: 'fotos/gaby.jpg',
    sub: 'Perícia Biológica e DNA',
    team: '🧬 Gaby Fonseca & Bianca',
    req: true,
    text: `A perícia biológica é responsável por analisar vestígios deixados pelo corpo humano em uma investigação criminal. Esses vestígios podem estar presentes em sangue, saliva, fios de cabelo, suor, unhas, tecidos e diversos outros materiais encontrados na cena do crime.

A partir dessas amostras, os peritos conseguem extrair o <strong>DNA</strong>, que funciona como uma espécie de identidade biológica. Com exceção de gêmeos idênticos, cada pessoa possui uma combinação genética única, o que torna o DNA uma das formas mais seguras de identificação humana.

Mas o trabalho da perícia não acontece de forma simples como muitas séries mostram. Antes da análise, os vestígios precisam ser coletados cuidadosamente para evitar contaminações. Por isso, os peritos utilizam luvas, máscaras, embalagens específicas e protocolos rigorosos para preservar o material biológico encontrado.

Mesmo pequenas quantidades de material genético podem ser suficientes para uma análise. Uma gota de sangue, saliva deixada em um copo ou células presentes em um fio de cabelo podem permitir a identificação de uma pessoa através da comparação genética.

Depois da coleta, o DNA extraído é analisado em laboratório e comparado com amostras de suspeitos, vítimas ou bancos de dados forenses. Através dessa comparação, os investigadores conseguem estabelecer vínculos entre pessoas, objetos e a cena do crime.

Outro ponto importante é que o DNA nem sempre deve ser analisado sozinho. Existe algo chamado <strong>transferência secundária</strong>, que acontece quando o material genético de uma pessoa é transferido indiretamente para um objeto através do contato com outra pessoa ou superfície. Isso significa que encontrar o DNA de alguém em um local <em>não prova automaticamente sua culpa</em>.

Por isso, os peritos precisam interpretar os vestígios junto de outras evidências da investigação, analisando contexto, quantidade de material genético e possíveis formas de contaminação.

Além de ajudar na identificação de criminosos, a perícia biológica também é utilizada para reconhecer vítimas, solucionar casos antigos e até inocentar pessoas acusadas injustamente.

Assim, a análise de DNA se tornou uma das ferramentas mais precisas da ciência forense, transformando pequenos vestígios biológicos em evidências fundamentais para a busca da verdade.`
  },

  julia: {
    badge: 'DOSSIÊ III · IMPRESSÕES DIGITAIS & EVIDÊNCIAS FÍSICAS',
    name: 'Julia & Rafa',
    photo: 'fotos/julia.jpg',
    sub: 'Impressões Digitais e Evidências Físicas',
    team: '🩹 Julia & Rafaela dos Passos',
    req: true,
    text: `As impressões digitais são consideradas uma das formas mais seguras de identificação humana, porque cada pessoa possui padrões únicos nos dedos. A área responsável pelo estudo dessas marcas é chamada de <strong>papiloscopia</strong>.

Os peritos analisam detalhes presentes nas digitais, como as cristas papilares e as minúcias, que são pequenas características usadas para comparar uma impressão encontrada na cena do crime com a de um suspeito.

Existem diferentes tipos de digitais. Algumas são visíveis, como marcas deixadas com sangue, tinta ou sujeira. Outras são chamadas de impressões latentes, que normalmente não podem ser vistas a olho nu e precisam ser reveladas com técnicas específicas, como pó revelador, luz forense e produtos químicos.

<em>( Mostrar na prática com o pó )</em>

Além das digitais, os peritos também analisam evidências físicas deixadas no local do crime, como fios de cabelo, pegadas, manchas de sangue, fibras de roupa, objetos quebrados e até partículas microscópicas.

Esses vestígios ajudam a reconstruir o que aconteceu, identificar suspeitos e conectar pessoas à cena investigada. Em muitos casos, uma única evidência pode mudar completamente o rumo da investigação.

A tecnologia forense também possui um papel importante nesse processo. Atualmente, softwares de comparação digital, bancos de dados, análise de DNA e imagens de câmeras de segurança ajudam os investigadores a cruzar informações com mais rapidez e precisão.

Por exemplo, o DNA pode ser extraído de sangue, saliva ou fios de cabelo encontrados na cena do crime. Já as câmeras de segurança ajudam a reconstruir a movimentação de vítimas e suspeitos antes e depois do ocorrido.

Mas para que todas essas provas tenham validade, a coleta precisa ser feita corretamente. Por isso, os peritos utilizam luvas, embalagens apropriadas e protocolos rigorosos para evitar contaminações e preservar a chamada <strong>cadeia de custódia</strong>, que garante que a evidência permaneça intacta desde a coleta até a análise no laboratório.

Assim, as impressões digitais, as evidências físicas e a tecnologia forense trabalham juntas para transformar vestígios em provas científicas, auxiliando diretamente na solução de crimes.`
  },

  keth: {
    badge: 'DOSSIÊ IV · PSICOLOGIA CRIMINAL',
    name: 'Keth & Luan',
    photo: 'fotos/keth.jpg',
    sub: 'Psicologia Criminal e Análise Comportamental',
    team: '🧠 Kethelyn & Luan',
    req: true,
    text: `Vamos falar sobre psicologia criminal e análise comportamental, uma área que busca entender não apenas o que aconteceu em um crime, mas principalmente <strong>por que</strong> aquilo aconteceu.

Diferente do que muitas pessoas imaginam, a psicologia criminal não funciona como uma "leitura da mente" do criminoso. Ela utiliza estudos sobre comportamento humano, neurociência e padrões psicológicos para analisar ações, motivações e possíveis perfis envolvidos em uma investigação.

Um dos pontos mais importantes nessa análise é o funcionamento do cérebro. Áreas como o <strong>córtex pré-frontal</strong> e a <strong>amígdala cerebral</strong> possuem relação direta com comportamento, impulsividade, emoções e tomada de decisões.

O córtex pré-frontal é responsável por funções como controle emocional, planejamento, raciocínio lógico e noção de consequências. Alterações nessa região podem afetar impulsividade, agressividade e capacidade de autocontrole.

Já a amígdala cerebral está ligada ao processamento das emoções, principalmente medo, ameaça e respostas emocionais intensas. Em alguns indivíduos violentos, estudos apontam alterações no funcionamento dessas áreas, o que pode influenciar reações emocionais e comportamentos agressivos.

Outro fator importante é a <strong>dopamina</strong>, neurotransmissor relacionado ao sistema de recompensa do cérebro. Situações de risco, poder, controle ou violência podem estimular esse sistema em alguns indivíduos, criando padrões repetitivos de comportamento.

Mas a psicologia criminal não analisa apenas fatores biológicos. O ambiente em que uma pessoa cresce também possui grande influência na formação da personalidade.

Traumas, negligência, violência doméstica, isolamento social, abusos físicos ou psicológicos e exposição constante à violência podem afetar o desenvolvimento emocional e comportamental ao longo da vida. Porém, é importante entender que nenhum desses fatores transforma automaticamente alguém em criminoso.

O comportamento criminal normalmente surge da <em>combinação entre fatores neurológicos, psicológicos, sociais e ambientais</em>.

Dentro das investigações, os analistas comportamentais observam padrões como:
— impulsividade ou planejamento excessivo
— dificuldade de empatia
— manipulação social
— necessidade de controle
— frieza emocional
— repetição de métodos
— escolha específica de vítimas

Existe também uma diferença importante entre <strong>modus operandi</strong> e <strong>assinatura criminal</strong>.

O modus operandi é a forma prática utilizada para cometer o crime.
Já a assinatura criminal está ligada ao comportamento psicológico, envolvendo ações com significado emocional ou simbólico que se repetem em diferentes crimes.

Por isso, a psicologia criminal é tão importante dentro da ciência forense. Ela ajuda a transformar comportamentos, padrões e vestígios psicológicos em informações que podem auxiliar diretamente na solução de crimes.`
  },

  emili: {
    badge: 'DOSSIÊ V · IDENTIFICAÇÃO FORENSE',
    name: 'Sofia & Emili',
    photo: 'fotos/emili.jpg',
    sub: 'Identificação Forense',
    team: '🔬 Sofia & Emili',
    req: true,
    text: `Vamos falar sobre a <strong>identificação forense</strong>, uma das áreas mais importantes da ciência forense.

A identificação forense é responsável por descobrir a identidade de uma pessoa através de evidências biológicas e físicas, principalmente em casos criminais, acidentes e desastres.

Para isso, os peritos analisam características únicas do corpo humano, como impressões digitais, estrutura óssea, arcada dentária e reconhecimento facial. As impressões digitais, por exemplo, possuem padrões exclusivos em cada indivíduo, o que torna esse método um dos mais seguros na identificação humana.

Quando o corpo está em avançado estado de decomposição, entra a <strong>antropologia forense</strong>, área que utiliza os ossos para reconstruir o perfil biológico da vítima. Através da análise óssea, é possível estimar idade, altura, sexo biológico e até identificar sinais de fraturas, traumas ou violência antes da morte.

Na diferenciação entre esqueletos masculinos e femininos, a <strong>pelve</strong> é uma das estruturas mais importantes. A pelve feminina costuma ser mais larga e com maior abertura pélvica, enquanto a masculina apresenta uma estrutura mais estreita e robusta. O crânio também apresenta diferenças, como mandíbula mais marcada, arco superciliar mais evidente e maior densidade óssea em indivíduos masculinos.

Outro método muito utilizado é a <strong>odontologia forense</strong>. Os dentes possuem grande resistência física e química, conseguindo permanecer preservados mesmo em incêndios ou decomposição extrema. Por isso, os peritos realizam comparações entre a arcada dentária da vítima e registros odontológicos, como radiografias e prontuários.

Além das investigações criminais, a identificação forense também é fundamental em acidentes aéreos, desastres naturais e casos de pessoas desaparecidas, ajudando no reconhecimento das vítimas e na reconstrução dos acontecimentos.

Assim, a identificação forense combina ciência, biologia e investigação para <em>transformar vestígios em respostas concretas para a justiça</em>.`
  },

  nayme: {
    badge: 'DOSSIÊ VI · RECONSTRUÇÃO DO CASO',
    name: 'Nay & Jhulie',
    photo: 'fotos/nayme.jpg',
    sub: 'Reconstrução do Caso + Interação com o Público',
    team: '🕶️ Nayme & Jhulie',
    req: true,
    text: `Agora a investigação entra em uma das etapas mais importantes: a <strong>reconstrução do caso</strong>.

Depois que todas as evidências são analisadas, os investigadores começam a conectar as informações encontradas para entender o que realmente aconteceu.

Nenhuma prova resolve o caso sozinha. Uma impressão digital isolada, uma câmera de segurança ou uma amostra de DNA podem indicar caminhos, mas é a <em>ligação entre todas as evidências</em> que permite reconstruir a história do crime.

Por isso, diferentes áreas trabalham juntas durante a investigação:

— A perícia analisa os vestígios encontrados na cena.
— A medicina legal ajuda a identificar lesões, causas da morte e informações sobre a vítima.
— Os investigadores cruzam provas, depoimentos e conexões entre suspeitos.
— A psicologia criminal auxilia na análise de comportamentos e possíveis padrões do criminoso.

Com todas essas informações reunidas, os investigadores conseguem reconstruir os acontecimentos e entender o que ocorreu antes, durante e depois do crime.

<strong>E é exatamente isso que vamos fazer agora.</strong>

A partir das pistas encontradas ao longo da apresentação, vamos analisar os suspeitos envolvidos no caso e tentar descobrir quem realmente está por trás dos acontecimentos.

Porque em uma investigação criminal, aparência, comportamento e até álibis podem enganar.

<em>O que realmente define a verdade são as evidências.</em>`
  }
};

/* ─── PROGRESSO ──────────────────────────── */
const REQ = Object.entries(DOSSIÊS).filter(([,v])=>v.req).map(([k])=>k);
const seen = new Set();

function markSeen(k) {
  if (REQ.includes(k)) seen.add(k);
  const n = seen.size, t = REQ.length;
  document.getElementById('hud-n').textContent = n;
  document.getElementById('hud-fill').style.width = (n/t*100) + '%';
}

/* ─── MODAL ──────────────────────────────── */
function openModal(key) {
  const d = DOSSIÊS[key];
  if (!d) return;
  markSeen(key);

  document.getElementById('modal-badge').textContent = d.badge;
  const ph = d.photo
    ? `<div class="mh-photo" style="background-image:url('${d.photo}')"></div>`
    : '';

  document.getElementById('modal-inner').innerHTML = `
    <div class="mh">
      ${ph}
      <div>
        <div class="mh-title">${d.name}</div>
        <div class="mh-sub">${d.sub}</div>
        <div class="mh-team">${d.team}</div>
      </div>
    </div>
    <div class="m-text">${d.text.replace(/\n/g,'<br>')}</div>
  `;

  document.getElementById('modal-ov').classList.add('on');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal').scrollTop = 0;
}

function closeModal() {
  document.getElementById('modal-ov').classList.remove('on');
  document.body.style.overflow = '';
}

document.getElementById('modal-ov').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-ov')) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ─── CLIQUES NOS CARDS ──────────────────── */
document.querySelectorAll('[data-key]').forEach(el => {
  el.addEventListener('click', e => {
    e.stopPropagation();
    openModal(el.dataset.key);
  });
});

/* ─── ENTER SITE ─────────────────────────── */
function enterSite() {
  // Animação de saída da capa
  const cover = document.getElementById('cover');
  cover.style.transition = 'opacity .8s, transform .8s';
  cover.style.opacity = '0';
  cover.style.transform = 'scale(1.05)';

  setTimeout(() => {
    cover.style.display = 'none';
    const interior = document.getElementById('interior');
    interior.style.display = 'block';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        interior.classList.add('visible');
        setTimeout(drawDeskLines, 600);
        animateCards();
      });
    });
  }, 800);
}
window.enterSite = enterSite;

/* ─── ANIMAÇÃO DE ENTRADA DOS CARDS ──────── */
function animateCards() {
  document.querySelectorAll('.desk-card').forEach((el, i) => {
    const rot = el.dataset.rot || '0';
    el.style.opacity = '0';
    el.style.transform = `rotate(${rot}deg) translateY(30px) scale(.9)`;
    el.style.transition = 'none';
    setTimeout(() => {
      el.style.transition = 'opacity .5s ease, transform .5s cubic-bezier(.34,1.56,.64,1)';
      el.style.opacity = '1';
      el.style.transform = `rotate(${rot}deg)`;
    }, i * 100 + 200);
  });
}

/* ─── ROTAÇÕES INICIAIS ──────────────────── */
document.querySelectorAll('.desk-card').forEach(el => {
  const rot = el.dataset.rot || '0';
  el.style.transform = `rotate(${rot}deg)`;

  el.addEventListener('mouseenter', () => {
    el.style.transform = `rotate(0deg) scale(1.1) translateY(-6px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = `rotate(${rot}deg)`;
  });
});

/* ─── LINHAS SVG DA CAPA ─────────────────── */
function drawCoverLines() {
  const svg = document.getElementById('cover-svg');
  const board = document.getElementById('cover-board-inner');
  if (!svg || !board) return;

  svg.innerHTML = '';
  const br = board.getBoundingClientRect();

  const elements = [
    'pol-alana','pol-gaby','pol-julia',
    'pol-keth','pol-emili','pol-nayme',
    'poster-main'
  ];

  const centers = {};
  elements.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    centers[id] = {
      x: r.left - br.left + r.width / 2,
      y: r.top - br.top + r.height / 2
    };
  });

  const pairs = [
    ['pol-alana','poster-main'],
    ['pol-gaby','poster-main'],
    ['pol-julia','poster-main'],
    ['pol-keth','poster-main'],
    ['pol-emili','poster-main'],
    ['pol-nayme','poster-main'],
  ];

  pairs.forEach(([a, b]) => {
    if (!centers[a] || !centers[b]) return;
    const ca = centers[a], cb = centers[b];
    const mx = (ca.x + cb.x) / 2 + (Math.random() - .5) * 40;
    const my = (ca.y + cb.y) / 2 + (Math.random() - .5) * 30;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${ca.x} ${ca.y} Q ${mx} ${my} ${cb.x} ${cb.y}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#c0392b');
    path.setAttribute('stroke-width', '1.4');
    path.setAttribute('stroke-opacity', '0.75');

    const len = 600;
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.style.transition = 'stroke-dashoffset 1.4s ease';
    svg.appendChild(path);

    requestAnimationFrame(() => requestAnimationFrame(() => {
      path.style.strokeDashoffset = '0';
    }));
  });
}

/* ─── LINHAS SVG DA MESA ─────────────────── */
function getCenter(el, container) {
  const cr = container.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  return {
    x: er.left - cr.left + er.width / 2,
    y: er.top - cr.top + er.height / 2
  };
}

function drawDeskLines() {
  const svg = document.getElementById('desk-svg');
  const scene = document.getElementById('desk-scene');
  if (!svg || !scene) return;

  svg.innerHTML = '';
  svg.setAttribute('viewBox', `0 0 ${scene.offsetWidth} ${scene.offsetHeight}`);

  const pairs = [
    ['dc-alana', 'doc-center'],
    ['dc-gaby',  'doc-center'],
    ['dc-julia', 'doc-center'],
    ['dc-keth',  'doc-center'],
    ['dc-emili', 'doc-center'],
    ['dc-nayme', 'doc-center'],
    ['dc-alana', 'dc-gaby'],
    ['dc-keth',  'dc-emili'],
  ];

  pairs.forEach(([a, b]) => {
    const ea = document.getElementById(a);
    const eb = document.getElementById(b);
    if (!ea || !eb) return;

    const ca = getCenter(ea, scene);
    const cb = getCenter(eb, scene);
    const mx = (ca.x + cb.x) / 2 + (Math.random() - .5) * 70;
    const my = (ca.y + cb.y) / 2 + (Math.random() - .5) * 50;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${ca.x} ${ca.y} Q ${mx} ${my} ${cb.x} ${cb.y}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#c0392b');
    path.setAttribute('stroke-width', '1.6');
    path.setAttribute('stroke-opacity', '0.55');

    const len = 800;
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.style.transition = 'stroke-dashoffset 1.2s ease';
    svg.appendChild(path);

    requestAnimationFrame(() => requestAnimationFrame(() => {
      path.style.strokeDashoffset = '0';
    }));
  });
}

window.addEventListener('resize', () => {
  drawCoverLines();
  drawDeskLines();
});

/* ─── INIT ───────────────────────────────── */
window.addEventListener('load', () => {
  // Pequeno delay pra fontes carregarem
  setTimeout(drawCoverLines, 500);
});
