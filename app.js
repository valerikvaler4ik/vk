/* VK main feed concept — scroll-driven comments + floating reactions, gallery, quick reactions, quick share */
(() => {
  const A = (f) => `assets/${f}`;
  const P = (n) => A(`people/p${n}.jpg`);

  const REACTIONS = [
    { id: 'heart', src: A('r-heart.svg'), label: 'Нравится' },
    { id: 'thumbs', src: A('r-thumbs.svg'), label: 'Класс' },
    { id: 'fire', src: A('r-fire.svg'), label: 'Огонь' },
    { id: 'laugh', src: A('r-laugh.svg'), label: 'Смешно' },
    { id: 'hundred', src: A('r-hundred.svg'), label: 'Сотка' },
  ];

  // reactions other people leave on avatars — «100» stays only in the picker
  const AVATAR_REACTIONS = REACTIONS.filter((r) => r.id !== 'hundred');

  // fictional people with random portrait photos
  const ME = { name: 'Вы', img: P(1) };
  const PEOPLE = [
    { name: 'Игорь Князев', dat: 'Игорю', img: P(3) },
    { name: 'Анна Соколова', dat: 'Анне', img: P(2) },
    { name: 'Георгий Гордый', dat: 'Георгию', img: P(5) },
    { name: 'Лиза Миронова', dat: 'Лизе', img: P(4) },
    { name: 'Дмитрий Волков', dat: 'Дмитрию', img: P(7) },
    { name: 'Катя Орлова', dat: 'Кате', img: P(6) },
    { name: 'Максим Ершов', dat: 'Максиму', img: P(9) },
    { name: 'Вера Лапина', dat: 'Вере', img: P(8) },
  ];

  const COMMENTS = {
    beat: ['В точку', 'Чтож удачи!', 'Спорно, спорно', 'Ждём летом 🩵', 'Где посмотреть?', 'Обожаю Beat', 'Пойду на показ', 'Шикарная подборка', 'Сохранил', 'Кайф'],
    eg: ['На репите весь день', 'Обложка 🔥', 'Burial опять сделал это', 'Ждём на дне рождения', 'Залетело в плейлист', 'Звук будущего', 'Спасибо за подборку', 'Сохранил', 'Вот это вайб', 'Наконец-то!'],
    arzamas: ['В точку', 'Слушаю каждое утро', 'Спорно, спорно', 'Лучший курс', 'Сохранила', 'Вот это да', 'Пересматриваю', 'Чтож, умно'],
  };

  const BEAT = { name: 'Beat Film Weekend', ava: A('beat-logo.png'), key: 'beat' };
  const ARZ = { name: 'Arzamas', ava: A('arzamas-ava.jpg'), key: 'arzamas' };
  const EG = { name: 'ethereal grooves', ava: A('eg/ava.jpg'), key: 'eg' };

  const POSTS = [
    {
      author: BEAT, ratio: [619, 778.944],
      slides: ['beat-post-a.png', 'beat-430-2.jpg', 'beat-430-3.jpg'],
      text: 'Вчера мы открыли приём заявок в «Док Индустрию» 2027, а сегодня вспоминаем один из фильмов-победителей конкурсной программы, который можно посмотреть онлайн на полке Beat на Кинопоиске',
      date: '3 дня назад', likes: 12, comments: 5, shares: 12, liked: 'heart',
    },
    {
      author: ARZ, ratio: [1456, 946], slides: ['arzamas-post.png'],
      text: 'Новая волна вышла на улицу: лёгкие камеры, живой свет и монтажные склейки, нарушающие все правила. Рассказываем, как молодые французские критики стали режиссёрами и изменили язык кино',
      date: '3 дня назад', likes: 12, comments: 5, shares: 12,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-offices.jpg', 'beat-offices-2.jpg', 'beat-offices-3.jpg'],
      text: 'Сегодня собрали «офисы», где рождается кино. Именно здесь режиссёры пишут сценарии, придумывают героев и сюжеты, которые потом мы видим на больших экранах 🩵',
      date: 'вчера', likes: 11, comments: 0, shares: 5,
    },
    {
      author: ARZ, ratio: [1456, 946], card: {
        kicker: 'Arzamas · Короткий ответ',
        title: 'Почему на древнерусских иконах «неправильная» перспектива?',
        foot: ['3 минуты чтения', 'arzamas.academy'],
      },
      text: 'Иконописец не ошибался: обратная перспектива — не неумение, а другой взгляд на мир. Разбираемся, откуда смотрит зритель иконы',
      date: '4 дня назад', likes: 48, comments: 3, shares: 21,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-dokind.jpg', 'beat-dokind-2.jpg', 'beat-dokind-3.jpg'],
      text: 'Открываем приём заявок на участие в «Док Индустрии» — программе Beat Film Festival для российских режиссёров. В 2027-м конкурс разделится на полнометражный и короткометражный',
      date: '4 дня назад', likes: 2, comments: 0, shares: 2,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-idfa.jpg'],
      text: 'В Амстердаме с 12 по 22 ноября проходил IDFA — один из главных фестивалей документального кино в мире. Привезли оттуда список фильмов, которые хочется показать в Москве',
      date: '5 дней назад', likes: 22, comments: 1, shares: 10,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-titles.jpg'],
      text: 'Есть особое удовольствие в том, чтобы ещё до первой сцены фильма понять, в какой мир тебя приглашают. Собрали титры, которые стали первой сценой 🩵',
      date: '20 ноября', likes: 32, comments: 2, shares: 5,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-seeall.jpg'],
      text: 'Сегодня в прокат выходит «Увидеть всё» — фильм, о котором, кажется, говорят вообще все. Рассказываем, как прошла премьера в киноцентре «Октябрь»',
      date: '20 ноября', likes: 34, comments: 4, shares: 16,
    },
  ];

  // ethereal grooves — latest posts (the pinned one skipped), mixed into the feed
  const EG_POSTS = [
    {
      author: EG, ratio: [1, 1], slides: ['eg/burial-1.jpg', 'eg/burial-2.jpg'],
      text: 'Burial «Shy Occult / Laters»\nКультовый британский продюсер Burial возвращается с двумя новыми композициями, в которых снова обращается к эйфорично-меланхоличным эпикам по 14–15 минут. Релиз состоялся на Hyperdub',
      date: '8 часов назад', likes: 24, comments: 2, shares: 8,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/al90.jpg'],
      text: 'AL-90 и Broosnica «51 24»\nКлючевые артисты лейбла Fuselab выпустили совместный двойной сингл: аутсайдер-хаус, брейкбит и пост-рейв',
      date: '5 часов назад', likes: 22, comments: 2, shares: 7,
    },
    {
      author: EG, ratio: [4, 5], slides: ['eg/vyaliyy-1.jpg', 'eg/vyaliyy-2.jpg', 'eg/vyaliyy-3.jpg', 'eg/vyaliyy-4.jpg'],
      text: 'ethereal chat: vyaliyy\nНовым гостем рубрики стал московский продюсер и диджей Егор Вялов. В интервью — о творчестве и визуальном языке, коллаборациях с Kedr Livanskiy и планах на будущее',
      date: '3 часа назад', likes: 4, comments: 0, shares: 1,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/bladee.jpg'],
      text: 'Bladee «Sulfur Surfer 3Dlux»\nДелюкс-издание майского альбома с шестью новыми композициями. Вышло на Trash Island — собственном лейбле Bladee',
      date: '5 часов назад', likes: 11, comments: 1, shares: 6,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/yeule.jpg'],
      text: 'yeule «a+e»\nСингапурская авант-поп-артистка представляет новый пятитрековый мини-альбом. Среди продюсеров — Danny L Harle и Mura Masa',
      date: '2 часа назад', likes: 6, comments: 0, shares: 5,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/denim.jpg'],
      text: 'Dean Blunt и Joanne Robertson «denim & leather»\nБританский мистификатор объединился с давней соратницей в новом сингле. Сопродюсер — F1LTHY',
      date: '2 часа назад', likes: 6, comments: 0, shares: 2,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/lancer.jpg'],
      text: 'Lancer «Giving Up»\nЛондонский артист объединяет британский хип-хоп, инди-рок и поп 80-х с оркестровыми аранжировками в новом мини-альбоме на XL Recordings',
      date: '2 часа назад', likes: 1, comments: 0, shares: 0,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/sentinel.jpg'],
      text: 'serpentwithfeet «sentinel»\nНовый релиз на One Little Independent',
      date: '2 часа назад', likes: 5, comments: 0, shares: 2,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/relax.jpg'],
      text: 'Various Artists «Relax Vol. 1»\nСборник лейбла Relaxin',
      date: 'час назад', likes: 4, comments: 0, shares: 0,
    },
  ];
  // interleave: every other post comes from ethereal grooves
  {
    const mixed = [];
    let e = 0;
    POSTS.forEach((p, i) => { mixed.push(p); if (e < EG_POSTS.length) mixed.push(EG_POSTS[e++]); });
    POSTS.splice(0, POSTS.length, ...mixed, ...EG_POSTS.slice(e));
  }

  const CHATS = [
    { name: 'Павел Дуров', dat: 'Павлу', status: 'В сети', online: true, img: P(10) },
    { name: 'Игорь Князев', dat: 'Игорю', status: '19 мин назад', img: P(3) },
    { name: 'Георгий Гордый', dat: 'Георгию', status: '4 часа назад', img: P(5) },
  ];

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const icon = (id) => `<svg><use href="#${id}"/></svg>`;
  // SF Symbols glyphs, same code points / fonts / sizes as the Figma layers
  const SF = { play: '\u{100284}', pause: '\u{100286}', heartFill: '\u{1002B5}', heart: '\u{1002B4}', bubble: '\u{102139}', share: '\u{100250}', more: '\u{100360}', chevL: '\u{100189}', chevR: '\u{10018A}' };
  const heartGlyph = () => `<i class="sf sf-rounded sf-20">${SF.heart}</i>`;
  const likeGlyph = (rid) => rid ? `<img src="${REACTIONS.find((r) => r.id === rid).src}" alt="">` : heartGlyph();
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const toastEl = $('#toast');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 1800);
  };

  // items in a column pop out from the centre: delay by distance, drift from the centre
  const colVars = (i, n) => `--o:${n - 1 - i}`;

  // ---------- static parts ----------
  // stories: each avatar opens its owner's vertical fashion shot
  const STORIES = [
    { who: PEOPLE[1], img: A('stories/s2.jpg'), time: '2 часа назад' },
    { who: PEOPLE[3], img: A('stories/s4.jpg'), time: '4 часа назад' },
    { who: PEOPLE[4], img: A('stories/s7.jpg'), time: '6 часов назад' },
    { who: PEOPLE[5], img: A('stories/s6.jpg'), time: 'вчера' },
  ];
  $('#stories').append(...STORIES.map((st, i) => {
    const s = el(`<button class="story" aria-label="История: ${st.who.name}"><img src="${st.who.img}" alt=""></button>`);
    s.onclick = () => openStory(i);
    return s;
  }));
  $('#chats').append(...CHATS.map((c, i) => el(`<li data-i="${i}"><img src="${c.img}" alt=""><span>${c.name}</span><span class="status ${c.online ? 'is-online' : ''}">${c.status}</span></li>`)));

  // ---------- posts ----------
  const postsRoot = $('#posts');
  const SHARE_TO = PEOPLE.slice(0, 6);

  POSTS.forEach((p) => {
    const slides = p.slides || [];
    const many = slides.length > 1;
    const ratio = `${p.ratio[0]} / ${p.ratio[1]}`;
    const frame = p.card
      ? `<div class="media__frame card-text">
           <span class="card-text__kicker">${p.card.kicker}</span>
           <span class="card-text__title">${p.card.title}</span>
           <span class="card-text__foot"><span>${p.card.foot[0]}</span><span>${p.card.foot[1]}</span></span>
         </div>`
      : `<div class="media__frame"><div class="media__track" style="--ratio:${ratio}">${slides.map((s) => `<img src="${A(s)}" alt="">`).join('')}</div></div>`;

    const node = el(`
      <article class="post" data-key="${p.author.key}">
        <header class="post__head">
          <span class="post__who"><img class="post__ava" src="${p.author.ava}" alt=""><span class="post__author">${p.author.name}</span></span>
          <button class="post__more" aria-label="Ещё"><i class="sf sf-more">${SF.more}</i></button>
        </header>
        <div class="post__body">
          <div class="media">
            ${frame}
            ${many ? `
              <button class="media__nav media__nav--prev" aria-label="Назад" disabled><i class="sf sf-chev">${SF.chevL}</i></button>
              <button class="media__nav media__nav--next" aria-label="Вперёд"><i class="sf sf-chev">${SF.chevR}</i></button>
              <span class="media__count">1 / ${slides.length}</span>` : ''}
          </div>
          <div class="rail">
            <div class="rail__inner">
              <div class="rail__group">
                <div class="act act--like ${p.liked ? 'is-on' : ''}">
                  <div class="pop"><div class="pop__box">
                    ${REACTIONS.map((r, i) => `<button class="pop__item reaction" style="${colVars(i, REACTIONS.length)}" data-r="${r.id}" aria-label="${r.label}"><span class="pop__face"><img src="${r.src}" alt=""></span><span class="pop__label">${r.label}</span></button>`).join('')}
                  </div></div>
                  <span class="act__icon">${likeGlyph(p.liked)}</span>
                  <span class="act__label">${p.liked ? 'Не нравится' : 'Нравится'}</span>
                  <span class="act__num">${p.likes}</span>
                </div>
                <div class="act act--comment">
                  <span class="act__icon"><i class="sf sf-rounded sf-20">${SF.bubble}</i></span>
                  <span class="act__label">Комментарии</span>
                  <span class="act__num">${p.comments}</span>
                </div>
              </div>
              <div class="act act--share">
                <div class="pop"><div class="pop__box">
                  ${SHARE_TO.map((u, i) => `<button class="pop__item peer" style="${colVars(i, SHARE_TO.length)}" data-u="${i}" aria-label="Отправить ${u.dat}"><span class="pop__face"><img src="${u.img}" alt=""><span class="peer__ok">${icon('i-check')}</span></span><span class="pop__label">Отправить ${u.dat}</span></button>`).join('')}
                </div></div>
                <span class="act__icon"><i class="sf sf-rounded sf-20">${SF.share}</i></span>
                <span class="act__label">Поделиться</span>
                <span class="act__num">${p.shares}</span>
              </div>
            </div>
          </div>
          <div class="cside"><ul class="clist"></ul></div>
        </div>
        <div class="post__text">
          <p>${p.text}</p>
          <span class="post__date">${p.date}</span>
        </div>
      </article>`);

    postsRoot.append(node);
    node._post = p;
    node._state = { likes: p.likes, comments: p.comments, shares: p.shares, reaction: p.liked || null };
    wireGallery(node, slides.length);
    wireActions(node);
  });

  // ---------- gallery ----------
  function wireGallery(node, n) {
    if (n < 2) return;
    const track = $('.media__track', node);
    const prev = $('.media__nav--prev', node), next = $('.media__nav--next', node);
    const count = $('.media__count', node);
    let i = 0;
    const go = (d) => {
      i = Math.max(0, Math.min(n - 1, i + d));
      track.style.transform = `translateX(${-i * 100}%)`;
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      count.textContent = `${i + 1} / ${n}`;
    };
    prev.onclick = (e) => { e.stopPropagation(); go(-1); };
    next.onclick = (e) => { e.stopPropagation(); go(1); };
  }

  // ---------- actions ----------
  function setNum(numEl, v) {
    numEl.textContent = v;
    numEl.classList.remove('bump');
    void numEl.offsetWidth;
    numEl.classList.add('bump');
  }

  function wireActions(node) {
    const state = node._state;

    node.querySelectorAll('.act').forEach((act) => {
      let t;
      if (!act.querySelector('.pop')) return;
      const pop = $('.pop', act), box = $('.pop__box', act);
      act.addEventListener('mouseenter', () => {
        clearTimeout(t); closeAll(act);
        if (act.classList.contains('is-picking')) return;
        pop.style.setProperty('--pop-h', `${box.offsetHeight}px`);
        act.classList.add('is-open');
      });

      act.addEventListener('mouseleave', () => {
        t = setTimeout(() => act.classList.remove('is-open'), 220);
      });
    });

    // like + quick reactions
    const like = $('.act--like', node);
    const likeIcon = $('.act__icon', like);
    const likeNum = $('.act__num', like);
    const randomTilt = () => (Math.random() < 0.5 ? -1 : 1) * rand(7, 16);
    // flown = the reaction arrived by flight already at its final size and tilt — no extra bounce on landing
    // the like count only moves when a reaction is added or removed — swapping one reaction for another keeps it
    const countFor = (rid) => state.likes + (rid && !state.reaction ? 1 : !rid && state.reaction ? -1 : 0);
    const showLikes = (v) => { if (v === state.likes) return; state.likes = v; setNum(likeNum, v); };
    const applyReaction = (rid, { tilt = rid ? randomTilt() : 0, flown = false, counted = false } = {}) => {
      if (!counted) showLikes(countFor(rid));
      state.reaction = rid;
      likeIcon.innerHTML = likeGlyph(rid);
      like.classList.toggle('is-on', !!rid);
      likeIcon.style.setProperty('--tilt', `${tilt.toFixed(1)}deg`);
      if (rid) addMine(node, { reaction: rid });
      likeIcon.classList.remove('is-landed');
      if (!flown) { void likeIcon.offsetWidth; likeIcon.classList.add('is-landed'); }
    };
    likeIcon.addEventListener('click', () => applyReaction(state.reaction ? null : 'heart'));
    const likeLabel = $('.act__label', like);
    like.addEventListener('mouseenter', () => { likeLabel.textContent = state.reaction ? 'Не нравится' : 'Нравится'; });
    // picking: the others blur out, the chosen one flies down into the like slot
    like.querySelectorAll('.reaction').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (like.classList.contains('is-picking')) return;
      const img = $('.pop__face img', b);
      const from = img.getBoundingClientRect();
      const fly = img.cloneNode();
      fly.className = 'fly';
      Object.assign(fly.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
      document.body.append(fly);
      b.classList.add('is-chosen');
      like.classList.add('is-picking');
      likeIcon.classList.add('is-waiting');
      // the tilt is decided up front: the reaction turns to it in flight and lands already settled
      const tilt = randomTilt();
      // the reaction (and the count, in parallel) is set right away under the hidden slot, so the flight can
      // aim at the exact spot and size of the final picture — the hand-over on landing is then seamless
      applyReaction(b.dataset.r, { tilt, flown: true });
      const finalImg = $('img', likeIcon);
      const prevRot = finalImg.style.rotate;
      finalImg.style.rotate = '0deg';            // measure the untilted box; the flight adds the tilt itself
      const to = finalImg.getBoundingClientRect();
      finalImg.style.rotate = prevRot;
      const land = () => {
        if (!fly.isConnected) return;
        likeIcon.style.transition = 'none';     // swap in a single frame: no fade, no blur, no jump
        likeIcon.classList.remove('is-waiting');
        void likeIcon.offsetWidth;
        likeIcon.style.transition = '';
        fly.remove();
      };
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const sc = to.width / from.width;
        // rotate after translating, so the tilt turns the reaction itself, not its flight path
        fly.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) rotate(${tilt}deg) scale(${sc})`;
      }));
      fly.addEventListener('transitionend', land, { once: true });
      setTimeout(land, 650);   // fallback if the transition event is missed
      setTimeout(() => like.classList.remove('is-open'), 120);
      setTimeout(() => {
        like.classList.remove('is-picking');
        b.classList.remove('is-chosen');
      }, 900);
    }));

    // quick share
    const share = $('.act--share', node);
    const shareNum = $('.act__num', share);
    share.querySelectorAll('.peer').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (b.classList.contains('is-sent')) return;
      b.classList.add('is-sent');
      const u = SHARE_TO[b.dataset.u];
      const lab = $('.pop__label', b);
      lab.classList.add('is-swap');
      setTimeout(() => { lab.textContent = `Отправлено ${u.dat}`; lab.classList.remove('is-swap'); }, 180);
      state.shares++;
      setNum(shareNum, state.shares);
    }));
    $('.act__icon', share).addEventListener('click', () => toast('Ссылка скопирована'));
  }

  function closeAll(except) {
    document.querySelectorAll('.act.is-open').forEach((a) => { if (a !== except) a.classList.remove('is-open'); });
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('.act')) closeAll(); });

  // ---------- live layer: comment list (right of the image) + levitating reactions (bottom-left) ----------
  const MAX_COMMENTS = 4;     // how many rows (comments + reactions) the column shows at once
  const STEP_MS = 1100;       // at most one comment change per this interval, so each can be read
  function seed(node) {
    const p = node._post;
    const H = 619 * p.ratio[1] / p.ratio[0];
    const n = Math.max(3, Math.min(5, Math.round(H / 140)));
    const pool = COMMENTS[node.dataset.key].slice().sort(() => Math.random() - 0.5);
    node._comments = [];
    for (let i = 0; i < n; i++) {
      addComment(node, { who: pick(PEOPLE), text: pool[i % pool.length], at: 0.04 + (0.46 * i) / n, rx: Math.random() < 0.75 ? pick(AVATAR_REACTIONS) : null });
    }
    // then reactions: rows styled exactly like the comment rows (avatar + reaction micro label), after the comments
    const people = PEOPLE.slice().sort(() => Math.random() - 0.5);
    const k = Math.max(2, Math.min(4, n - 1));
    for (let i = 0; i < k; i++) {
      addComment(node, { who: people[i], react: pick(AVATAR_REACTIONS), at: 0.56 + (0.34 * i) / k });
    }
  }

  // comments are revealed by scroll progress: each one has its own threshold `at`
  function addComment(node, { who, text, at, mine, rx, react }) {
    const li = document.createElement('li');
    li.className = 'c' + (mine ? ' is-mine' : '') + (react ? ' c--rx' : '');
    // each badge leans its own way: random side, random amount
    const lean = `style="--rxr:${((Math.random() < 0.5 ? -1 : 1) * rand(6, 18)).toFixed(1)}deg"`;
    li.innerHTML = react
      ? `<span class="c__ava"><img src="${who.img}" alt=""><img class="c__rx" ${lean} src="${react.src}" alt="${react.label}"></span>`
      : `<span class="c__ava"><img src="${who.img}" alt="">${rx ? `<img class="c__rx" ${lean} src="${rx.src}" alt="${rx.label}">` : ''}</span><span class="c__text">${esc(text)}</span>`;
    const list = $('.clist', node);
    // reaction rows never touch the comment counter
    const item = { el: li, at, shown: false, counted: !!mine || !!react };
    const after = node._comments.findIndex((c) => c.at > at);
    if (after === -1) { list.append(li); node._comments.push(item); }
    else { list.insertBefore(li, node._comments[after].el); node._comments.splice(after, 0, item); }
    return item;
  }

  function addMine(node, opts) {
    if (opts.reaction) {
      if (node._mine) { node._mine.el.remove(); node._comments.splice(node._comments.indexOf(node._mine), 1); }
      const r = REACTIONS.find((x) => x.id === opts.reaction);
      node._mine = addComment(node, { who: ME, react: r, at: progress(node) - 0.0001, mine: true });
      node._lastStep = 0;   // the viewer's own reaction shows right away
      update();
      return;
    }
  }

  // 0 → image just entered the lower part of the window, 1 → image almost gone above
  function progress(node) {
    const r = $('.media', node).getBoundingClientRect();
    const span = innerHeight * 0.9 + r.height * 0.7;
    return Math.max(0, Math.min(1, (innerHeight * 0.9 - r.top) / span));
  }

  // comments change one at a time, no faster than STEP_MS — the list catches up calmly instead of flickering
  function stepComments(node, p) {
    const target = new Set(node._comments.filter((c) => c.at <= p).slice(-MAX_COMMENTS));
    const toShow = node._comments.filter((c) => target.has(c) && !c.shown);
    const toHide = node._comments.filter((c) => !target.has(c) && c.shown);
    if (!toShow.length && !toHide.length) return;
    const wait = (node._lastStep || 0) + STEP_MS - performance.now();
    if (wait > 0) {
      if (!node._stepT) node._stepT = setTimeout(() => { node._stepT = 0; stepComments(node, progress(node)); }, wait);
      return;
    }
    node._lastStep = performance.now();
    if (toShow.length) {
      const c = toShow.find((x) => x === node._mine) || (p > (node._lastP ?? 0) ? toShow[0] : toShow[toShow.length - 1]);
      c.shown = true; c.el.classList.add('is-on');
      if (!c.counted) { c.counted = true; node._state.comments++; setNum($('.act--comment .act__num', node), node._state.comments); }
      // keep the list short: drop the oldest shown beyond the limit
      const on = node._comments.filter((x) => x.shown);
      on.slice(0, Math.max(0, on.length - MAX_COMMENTS)).forEach((x) => { x.shown = false; x.el.classList.remove('is-on'); });
    } else {
      toHide.forEach((x) => { x.shown = false; x.el.classList.remove('is-on'); });
    }
    node._lastP = p;
    if (toShow.length > 1 && !node._stepT) node._stepT = setTimeout(() => { node._stepT = 0; stepComments(node, progress(node)); }, STEP_MS);
  }

  function update() {
    document.querySelectorAll('.post').forEach((node) => {
      const p = progress(node);
      stepComments(node, p);
    });
  }

  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; update(); closeAll(document.activeElement?.closest?.('.act')); });
  };

  // post reveal (also scroll-driven)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-in'); });
  }, { threshold: 0.1 });

  const start = () => {
    document.querySelectorAll('.post').forEach((node) => { seed(node); io.observe(node); });
    // nothing appears on load — comments and reactions start once the user scrolls
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
  };
  // ---------- drag to share: post pictures, the video and the music go into a chat ----------
  // the thing shrinks under the cursor and leaves a grey placeholder behind; the chats say «Тяните, чтобы поделиться»,
  // the row under the cursor says «Отпустите», and on release it flies into that chat's avatar
  {
    const chats = $('.chats');
    const title = $('h3', chats);
    const TITLE = title.textContent;
    let drag = null;

    // every text change here goes blur-out → blur-in
    const swapText = (el, text, ms = 140) => {
      if ((el.dataset.text ?? el.textContent) === text) return;
      el.dataset.text = text;
      el.classList.add('is-swap');
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.textContent = text; el.classList.remove('is-swap'); }, ms);
    };
    // instant change, no transition at all (the «Отпустите» hint must feel immediate)
    const setNow = (el, text) => {
      clearTimeout(el._t); clearTimeout(el._back); clearTimeout(el._slow);
      el.dataset.text = text;
      el.style.transition = 'none';
      el.classList.remove('is-swap', 'is-slow');
      el.textContent = text;
      void el.offsetWidth;
      el.style.transition = '';
    };
    const statusOf = (row) => $('.status', row);
    const restNow = (row) => { const st = statusOf(row); st.style.transition = 'none'; st.classList.remove('is-note'); setNow(st, st.dataset.rest); };
    // «Отправлено» → time, slowly and softly
    const restStatus = (row) => {
      const st = statusOf(row);
      st.classList.add('is-slow');
      st.classList.remove('is-note');
      swapText(st, st.dataset.rest, 300);
      clearTimeout(st._slow);
      st._slow = setTimeout(() => st.classList.remove('is-slow'), 800);
    };
    chats.querySelectorAll('.status').forEach((st) => { st.dataset.rest = st.textContent; });

    // what can be dragged, and how it looks while carried
    const SOURCES = [
      { sel: '.media__frame', lift: .32, over: .22,
        ghost: (src, node) => {
          const slides = src.querySelectorAll('.media__track img');
          const idx = slides.length > 1 ? (parseInt($('.media__count', node)?.textContent, 10) || 1) - 1 : 0;
          return slides.length ? slides[idx].cloneNode() : src.cloneNode(true);
        } },
      // the video travels exactly as it was taken — same frame, paused or playing, with its progress — just without controls
      { sel: '#pip', lift: .5, over: .36,
        ghost: (src) => {
          const wrap = document.createDocumentFragment();
          wrap.append($('.pip__media', src).cloneNode());
          const paused = src.classList.contains('is-paused');
          if (paused) {
            const f = $('.pip__freeze', src), c = document.createElement('canvas');
            c.width = f.width; c.height = f.height;
            c.getContext('2d').drawImage(f, 0, 0);
            wrap.append(c);
          }
          const bar = $('.pip__bar', src).cloneNode(true), bi = $('i', bar);
          const run = $('.pip__bar i', src).getAnimations()[0];
          if (run) bi.style.animationDelay = `${-(run.currentTime || 0)}ms`;
          if (paused) bi.style.animationPlayState = 'paused';
          wrap.append(bar);
          return wrap;
        } },
      { sel: '.player__track', lift: 1, over: .9, chip: true,
        ghost: (src) => {
          const chip = document.createElement('div');
          chip.className = 'drag-chip';
          chip.append($('.player__cover img', src).cloneNode(), Object.assign(document.createElement('span'), { textContent: $('.player__title span', src).textContent }));
          return chip;
        } },
    ];

    const startDrag = (e, d) => {
      const r = d.src.getBoundingClientRect();
      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost' + (d.kind.chip ? ' drag-ghost--chip' : '');
      const inner = d.kind.ghost(d.src, d.node);
      if (inner.tagName === 'IMG') inner.draggable = false;
      ghost.append(inner);
      ghost.querySelectorAll('img').forEach((im) => { im.draggable = false; });
      if (!d.kind.chip) ghost.style.setProperty('--r', getComputedStyle(d.src).borderRadius);
      // the grab point, as a fraction of the box: it stays under the pointer while the box changes shape
      // (taken where the button went down, not where the drag threshold was crossed)
      const fx = Math.min(1, Math.max(0, (d.x - r.left) / r.width)), fy = Math.min(1, Math.max(0, (d.y - r.top) / r.height));
      Object.assign(ghost.style, {
        width: d.kind.chip ? 'auto' : `${r.width}px`, height: d.kind.chip ? 'auto' : `${r.height}px`,
        left: `${e.clientX}px`, top: `${e.clientY}px`,
      });
      const anchor = (x, y) => {
        ghost.style.setProperty('--tx', `${-x * 100}%`); ghost.style.setProperty('--ty', `${-y * 100}%`);
        ghost.style.setProperty('--ox', `${x * 100}%`); ghost.style.setProperty('--oy', `${y * 100}%`);
      };
      anchor(fx, fy);
      ghost.style.setProperty('--lift', d.kind.lift);
      ghost.style.setProperty('--over', d.kind.over);
      document.body.append(ghost);
      document.documentElement.classList.add('is-dragging');
      d.src.classList.add('is-drag-source');   // grey placeholder in its place
      chats.classList.add('is-armed');
      swapText(title, 'Перетащите, чтобы поделиться');
      const gr = ghost.getBoundingClientRect();
      Object.assign(d, { ghost, r, gw: gr.width, gh: gr.height, anchor, over: false, active: true });
      requestAnimationFrame(() => ghost.classList.add('is-lifted'));
    };

    const targetAt = (x, y) => {
      const hit = document.elementFromPoint(x, y);
      return { inChats: !!hit?.closest('.chats'), row: hit?.closest('.chats li') || null };
    };

    const move = (e) => {
      if (!drag) return;
      if (!drag.active) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
        startDrag(e, drag);
      }
      drag.ghost.style.left = `${e.clientX}px`;
      drag.ghost.style.top = `${e.clientY}px`;
      const { inChats, row } = targetAt(e.clientX, e.clientY);
      chats.classList.toggle('is-drop', inChats);
      drag.ghost.classList.toggle('is-over', inChats);
      if (row !== drag.row) {
        if (drag.row) { drag.row.classList.remove('is-target'); restNow(drag.row); }
        if (row) {
          row.classList.add('is-target');
          const st = statusOf(row);
          st.style.transition = 'none';
          st.classList.add('is-note');
          setNow(st, 'Отпустите');
        }
        drag.row = row;
      }
    };

    const finish = (e) => {
      if (!drag) return;
      const d = drag; drag = null;
      removeEventListener('pointermove', move);
      if (!d.active) return;
      // a drag is not a click: swallow the click that follows the release
      const eat = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      addEventListener('click', eat, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', eat, true), 0);   // only the click of this very release
      document.documentElement.classList.remove('is-dragging');
      chats.classList.remove('is-drop', 'is-armed');
      // rows stay unlit until the pointer actually moves on its own again
      chats.classList.add('is-quiet');
      // — the row it was dropped on stays unlit until the pointer has left it
      const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('.chats li') || null;
      const wake = (ev) => {
        const now = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.chats li') || null;
        if (under && now === under) return;
        chats.classList.remove('is-quiet');
        removeEventListener('pointermove', wake);
      };
      setTimeout(() => addEventListener('pointermove', wake), 0);
      swapText(title, TITLE);
      const { inChats, row } = targetAt(e.clientX, e.clientY);
      const to = row || (inChats ? [...chats.querySelectorAll('li')].sort((a, b) =>
        Math.abs(a.getBoundingClientRect().top + 14 - e.clientY) - Math.abs(b.getBoundingClientRect().top + 14 - e.clientY))[0] : null);
      if (d.row && d.row !== to) restNow(d.row);
      chats.querySelectorAll('li.is-target').forEach((li) => li.classList.remove('is-target'));
      const g = d.ghost;
      g.classList.add('is-landing');
      if (to) {
        // into the avatar: the centre glides onto the avatar while it shrinks into a lit, blurred orb
        const a = $('img', to).getBoundingClientRect();
        // the scale stays put and the box itself squares up, so the shrink is straight, with no swelling mid-way
        const sc = parseFloat(getComputedStyle(g).scale) || 1;
        d.anchor(.5, .5);
        if (d.kind.chip) g.style.setProperty('--s', 28 / Math.max(d.gw, d.gh));
        else {
          g.style.setProperty('--s', sc);
          g.style.width = g.style.height = `${28 / sc}px`;
          g.style.borderRadius = `${14 / sc}px`;   // px → px, so the corners round smoothly into a circle
        }
        g.classList.add('is-sent');
        g.style.left = `${a.left + a.width / 2}px`;
        g.style.top = `${a.top + a.height / 2}px`;
        const st = statusOf(to);
        setTimeout(() => {
          to.classList.remove('is-target');
          st.classList.add('is-note');
          swapText(st, 'Отправлено');
          clearTimeout(st._back);
          st._back = setTimeout(() => restStatus(to), 900);
          if (d.node) { d.node._state.shares++; setNum($('.act--share .act__num', d.node), d.node._state.shares); }
        }, 300);
      }
      if (to) {
        // sent: the original grows back out of its centre like a story the moment it is let go
        appear(d.src);
        setTimeout(() => g.remove(), 470);
      } else {
        // not sent: the original itself flies home from the exact spot it was let go, lit with white on the way
        const gr = g.getBoundingClientRect();
        const cs = getComputedStyle(g);
        const sc = parseFloat(cs.scale) || 1, rot = parseFloat(cs.rotate) || 0;
        const r0 = d.src.getBoundingClientRect();
        // from the ghost's square back into its own proportions (the music chip just moves)
        const sx = d.kind.chip ? 1 : g.offsetWidth * sc / r0.width, sy = d.kind.chip ? 1 : g.offsetHeight * sc / r0.height;
        g.remove();
        appear(d.src, { x: gr.left + gr.width / 2, y: gr.top + gr.height / 2, sx, sy, rot });
      }
    };

    const appear = (src, from) => {
      const r = src.getBoundingClientRect();
      const track = src.matches('.player__track');
      const frame = document.createElement('div');
      frame.className = 'drag-frame';
      Object.assign(frame.style, {
        left: `${r.left - (track ? 8 : 0)}px`, top: `${r.top - (track ? 5 : 0)}px`,
        width: `${r.width + (track ? 16 : 0)}px`, height: `${r.height + (track ? 10 : 0)}px`,
        borderRadius: track ? '10px' : getComputedStyle(src).borderRadius,
      });
      document.body.append(frame);
      src.classList.remove('is-drag-source');
      src.classList.add('is-settling');
      clearTimeout(src._settle);
      src._settle = setTimeout(() => src.classList.remove('is-settling'), 600);
      frame.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(8px)' }],
        { duration: 420, easing: 'ease', fill: 'forwards' }).onfinish = () => frame.remove();
      if (from) {
        const dx = from.x - (r.left + r.width / 2), dy = from.y - (r.top + r.height / 2);
        src.style.zIndex = 60;
        src.animate([
          { transform: `translate(${dx}px, ${dy}px) rotate(${from.rot}deg) scale(${from.sx}, ${from.sy})`, borderRadius: `${8 / Math.max(from.sx, .01)}px`, filter: 'blur(0px)' },
          { filter: 'blur(10px)', offset: .35 },
          { transform: 'none', filter: 'blur(0px)' },
        ], { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' }).onfinish = () => { src.style.zIndex = ''; };
      } else {
        src.animate([
          { scale: .5, opacity: 0, filter: 'blur(22px)' },
          { opacity: 1, offset: .35 },
          { scale: 1, opacity: 1, filter: 'blur(0px)' },
        ], { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      }
      const glow = document.createElement('span');
      glow.className = 'drag-glow';
      src.append(glow);
      glow.animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0 }],
        { duration: 600, easing: 'ease-out', fill: 'forwards' }).onfinish = () => glow.remove();
    };

    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('button')) return;
      const kind = SOURCES.find((k) => e.target.closest(k.sel));
      if (!kind) return;
      const src = e.target.closest(kind.sel);
      if (src.classList.contains('is-closing') || src.classList.contains('is-closed')) return;
      e.preventDefault();
      drag = { kind, src, node: src.closest('.post'), x: e.clientX, y: e.clientY, active: false, row: null };
      addEventListener('pointermove', move);
      addEventListener('pointerup', finish, { once: true });
      addEventListener('pointercancel', finish, { once: true });
    });
    document.addEventListener('dragstart', (e) => { if (e.target.closest?.('.media__frame, #pip, .player__track')) e.preventDefault(); });
  }

  // ---------- story viewer: grows out of the avatar with a blur, vertical, centred ----------
  const sv = el(`
    <div class="sv" aria-hidden="true">
      <div class="sv__bg"></div>
      <header class="sv__head"><span class="post__who"><img class="post__ava" alt=""><span class="post__author"></span></span><span class="sv__time"></span></header>
      <div class="sv__frame">
        <img class="sv__img" alt="">
        <img class="sv__ava" alt="">
        <span class="sv__shade"></span>
        <div class="sv__bar"><i></i></div>
        <button class="sv__nav sv__nav--prev" aria-label="Назад"></button>
        <button class="sv__nav sv__nav--next" aria-label="Дальше"></button>
      </div>
      <button class="sv__close" aria-label="Закрыть"><i class="sf">${'\u{100184}'}</i></button>
    </div>`);
  document.body.append(sv);
  const svFrame = $('.sv__frame', sv), svImg = $('.sv__img', sv), svHead = $('.sv__head', sv), svBar = $('.sv__bar i', sv);
  let svIndex = -1;

  const storyTarget = () => {
    const h = Math.min(innerHeight - 120, 820);
    const w = Math.round(h * 9 / 16);
    return { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2 + 18, width: w, height: h };
  };
  const place = (r, radius) => Object.assign(svFrame.style, {
    left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: `${radius}px`,
  });
  // the avatar the story grows from / shrinks back into; if it has scrolled away, use a small square in the centre
  // the story comes out of, and goes back into, the exact element it was opened from
  let svOrigin = null, svOriginRect = null;
  const originRect = () => {
    const r = svOrigin?.getBoundingClientRect();
    if (r && r.width && r.bottom > 0 && r.top < innerHeight) return r;
    return svOriginRect;   // fall back to where it was at the moment of opening
  };

  function fillStory(i) {
    const st = STORIES[i];
    svImg.src = st.img;
    $('.post__ava', svHead).src = st.who.img;
    $('.post__author', svHead).textContent = st.who.name;
    $('.sv__time', svHead).textContent = st.time;
    $('#stories').children[i].classList.add('is-seen');
    svBar.style.animation = 'none'; void svBar.offsetWidth; svBar.style.animation = '';
  }

  // the story grows and changes shape at the same time: size follows a fast ease-out, while the
  // aspect ratio goes square → 9:16 on a softer curve — sampled into keyframes so both run in parallel
  const easeOut = (u) => 1 - Math.pow(1 - u, 3.2);
  const easeInOut = (u) => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  // u = 0 is the avatar end. Opening lifts off the avatar exactly; closing (orb = true) collapses
  // the story into a blurred, white-lit round orb that dissolves into the avatar.
  const morphKeys = (from, t, orb) => {
    const fc = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
    const tc = { x: t.left + t.width / 2, y: t.top + t.height / 2 };
    const keys = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24, p = easeOut(u), q = easeInOut(u);
      const w = from.width + (t.width - from.width) * p;
      const h = w * (1 + (t.height / t.width - 1) * q);
      const cx = fc.x + (tc.x - fc.x) * p, cy = fc.y + (tc.y - fc.y) * p;
      keys.push({
        left: `${cx - w / 2}px`, top: `${cy - h / 2}px`, width: `${w}px`, height: `${h}px`,
        ...(orb ? {
          // rounds into a circle on the last stretch, stays blurred, and dissolves on the avatar
          borderRadius: `${16 + (w / 2 - 16) * Math.pow(1 - Math.min(1, u / 0.6), 0.6)}px`,
          filter: `blur(${Math.max(14 * (1 - Math.min(1, u / 0.4)), 80 * Math.pow(1 - u, 1.2) * Math.min(1, w / 300))}px)`,
          opacity: Math.min(1, u / 0.16),
        } : {
          // blur is zero exactly on the avatar, heavy mid-flight, zero again in place
          borderRadius: `${11.2 + (16 - 11.2) * p}px`,
          filter: `blur(${80 * Math.pow(1 - u, 1.2) * Math.min(1, w / 300) * Math.min(1, u / 0.14)}px)`,
          opacity: 1,
        }),
      });
    }
    return keys;
  };
  let svAnims = [];
  const runMorph = (from, t, reverse) => {
    svAnims.forEach((a) => a.cancel());
    const opts = { duration: reverse ? 420 : 520, easing: 'linear', fill: 'both', direction: reverse ? 'reverse' : 'normal' };
    const soft = { ...opts, easing: 'cubic-bezier(.4, 0, .2, 1)' };
    svAnims = [
      svFrame.animate(morphKeys(from, t, reverse), opts),
      // white inner light: on the way in it fades before the story settles; on the way back it fills the orb
      $('.sv__shade', sv).animate(reverse
        ? [{ opacity: 1 }, { opacity: 1, offset: .4 }, { opacity: 0, offset: .8 }, { opacity: 0 }]
        : [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .3 }, { opacity: 0, offset: .75 }, { opacity: 0 }], opts),
      // opening starts from the avatar picture itself, so it lifts off a pixel-identical spot
      $('.sv__ava', sv).animate(reverse ? [{ opacity: 0 }, { opacity: 0 }] : [{ opacity: 1 }, { opacity: 0, offset: .2 }, { opacity: 0 }], opts),
      $('.sv__bar', sv).animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], opts),
      // backdrop blur and dim ramp together with the morph, both ways
      $('.sv__bg', sv).animate([
        { backgroundColor: 'rgba(0, 0, 0, 0)', backdropFilter: 'blur(0px) saturate(1) brightness(1)' },
        { backgroundColor: 'rgba(0, 0, 0, .5)', backdropFilter: 'blur(64px) saturate(1.3) brightness(.65)' },
      ], soft),
    ];
    return svAnims[0].finished;
  };

  function openStory(i) {
    svIndex = i;
    svOrigin = $('#stories').children[i].querySelector('img');
    svOriginRect = svOrigin.getBoundingClientRect();
    $('.sv__ava', sv).src = svOrigin.src;
    svOrigin.classList.add('is-lifted');   // the avatar picture becomes the story; the ring stays
    fillStory(i);
    const t = storyTarget();
    place(t, 16);
    Object.assign(svHead.style, { left: `${t.left}px`, top: `${t.top - 38}px`, width: `${t.width}px` });
    sv.classList.add('is-open');
    runMorph(svOriginRect, t, false);
  }

  function switchStory(i) {
    if (i < 0 || i >= STORIES.length) { closeStory(); return; }
    svIndex = i;
    sv.classList.add('is-swap');
    setTimeout(() => { fillStory(i); sv.classList.remove('is-swap'); }, 220);
  }

  function closeStory() {
    if (!sv.classList.contains('is-open')) return;
    sv.classList.remove('is-open');
    sv.classList.add('is-closing');
    const back = svOrigin;
    // the avatar fades back in under the dissolving orb
    setTimeout(() => back?.classList.replace('is-lifted', 'is-returning'), 300);
    runMorph(originRect(), storyTarget(), true).then(() => {
      setTimeout(() => back?.classList.remove('is-returning'), 300);
      sv.classList.remove('is-closing');
      svAnims.forEach((a) => a.cancel());
    }).catch(() => {});
  }

  $('.sv__nav--next', sv).onclick = () => switchStory(svIndex + 1);
  $('.sv__nav--prev', sv).onclick = () => switchStory(Math.max(0, svIndex - 1));
  $('.sv__bg', sv).onclick = closeStory;
  sv.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  $('.sv__close', sv).onclick = closeStory;
  svBar.addEventListener('animationend', () => switchStory(svIndex + 1));
  addEventListener('keydown', (e) => {
    if (!sv.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeStory();
    if (e.key === 'ArrowRight') switchStory(svIndex + 1);
    if (e.key === 'ArrowLeft') switchStory(Math.max(0, svIndex - 1));
  });
  addEventListener('resize', () => {
    if (!sv.classList.contains('is-open')) return;
    const t = storyTarget();
    svAnims[0]?.cancel();   // only the frame geometry; the backdrop keeps its blur
    place(t, 16);
    Object.assign(svHead.style, { left: `${t.left}px`, top: `${t.top - 38}px`, width: `${t.width}px` });
  });

  // play ⇄ pause: the old glyph blurs out, the new one blurs in
  const swapGlyph = (btn, glyph) => {
    const i = $('.sf', btn);
    if (i.textContent === glyph) return;
    clearTimeout(btn._swapT);
    i.classList.add('is-out');
    btn._swapT = setTimeout(() => {
      i.textContent = glyph;
      i.classList.remove('is-out');
      i.classList.add('is-in');
      void i.offsetWidth;
      i.classList.remove('is-in');
    }, +(btn.dataset.swapMs || 140));
  };

  // ---------- music: ping-pong title, pause, next ----------
  {
    const player = $('#player').closest('.player');
    const box = $('.player__title');
    const span = $('.player__title span');
    const cover = $('.player__cover img');
    const toggle = $('.pc--toggle');
    const TRACKS = [
      { title: 'Гимн ВКонтакте — Директор Всего', img: P(3) },
      { title: 'Burial — Shy Occult', img: A('eg/burial-1.jpg') },
      { title: 'yeule — a+e', img: A('eg/yeule.jpg') },
      { title: 'Bladee — Sulfur Surfer 3Dlux', img: A('eg/bladee.jpg') },
      { title: 'AL-90, Broosnica — 51 24', img: A('eg/al90.jpg') },
    ];
    let ti = 0;
    // travel = how far the text overflows its box
    const measure = () => {
      const over = span.offsetWidth - box.clientWidth;
      // only titles that do not fit glide back and forth
      span.style.setProperty('--anim', over > 0 ? 'pingpong' : 'none');
      span.style.setProperty('--shift', `${-Math.max(0, over)}px`);
      span.style.setProperty('--dur', `${Math.max(3, over / 14)}s`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(box); ro.observe(span);   // the span re-measures once the web font has loaded
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const paused = player.classList.toggle('is-paused');
      swapGlyph(toggle, paused ? SF.play : SF.pause);
      toggle.setAttribute('aria-label', paused ? 'Играть' : 'Пауза');
    });
    $('.pc--next').addEventListener('click', (e) => {
      e.stopPropagation();
      ti = (ti + 1) % TRACKS.length;
      span.classList.add('is-swap'); cover.style.opacity = 0;
      setTimeout(() => {
        span.textContent = TRACKS[ti].title; cover.src = TRACKS[ti].img;
        span.style.animation = 'none'; void span.offsetWidth; span.style.animation = '';
        measure();
        span.classList.remove('is-swap'); cover.style.opacity = 1;
      }, 250);
    });
  }

  // ---------- picture-in-picture preview ----------
  {
    const pip = $('#pip');
    const media = $('.pip__media', pip);
    const freeze = $('.pip__freeze', pip);
    const toggle = $('.pip__toggle', pip);
    const setPaused = (paused) => {
      if (paused) {
        // freeze the current frame of the gif on a canvas
        freeze.width = media.naturalWidth; freeze.height = media.naturalHeight;
        freeze.getContext('2d').drawImage(media, 0, 0);
      }
      pip.classList.toggle('is-paused', paused);
      swapGlyph(toggle, paused ? SF.play : SF.pause);
      toggle.setAttribute('aria-label', paused ? 'Играть' : 'Пауза');
    };
    pip.addEventListener('click', () => setPaused(!pip.classList.contains('is-paused')));
    // closes like a story: collapses into a blurred, white-lit orb that goes into the cross
    $('.pip__close', pip).addEventListener('click', (e) => {
      e.stopPropagation();
      const r = pip.getBoundingClientRect();
      const c = $('.pip__close .sf', pip).getBoundingClientRect();
      const ox = c.left + c.width / 2 - r.left, oy = c.top + c.height / 2 - r.top;   // cross centre, local
      pip.style.transformOrigin = `${ox}px ${oy}px`;
      const end = 22;                                  // orb diameter when it reaches the cross
      const sx = end / r.width, sy = end / r.height;   // non-uniform, so the 50% radius ends as a circle
      // scaling about the cross leaves the box centre slightly off it — shift so the orb centres on the cross
      const at = (kx, ky) => `translate(${-(r.width / 2 - ox) * kx}px, ${-(r.height / 2 - oy) * ky}px) scale(${kx}, ${ky})`;
      const mx = (1 + sx) / 2.4, my = (1 + sy) / 2.4;
      const opts = { duration: 480, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' };
      pip.classList.add('is-closing');
      pip.animate([
        { transform: 'none', borderRadius: '11px', filter: 'blur(0px)', opacity: 1 },
        { transform: at(mx, my), borderRadius: '40%', filter: 'blur(40px)', opacity: 1, offset: .5 },
        { transform: at(sx, sy), borderRadius: '50%', filter: 'blur(160px)', opacity: 0 },
      ], opts).finished.then(() => {
        pip.classList.replace('is-closing', 'is-closed');
      });
      $('.pip__shade', pip).animate([{ opacity: 0 }, { opacity: 1, offset: .35 }, { opacity: 1 }], opts);
    });
  }

  (document.fonts?.ready || Promise.resolve()).then(start);
})();
