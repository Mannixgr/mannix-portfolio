/* UniWallet, shown working: three steps drawn live in HTML on the HTML Demo engine
   (step-window.js). Every frame comes from t alone. Labels, numbers and the coach's
   reply are the real app's (road2profits frontend, seed user, Nov 14 2026); the reply
   is the app's rule-based answer, so no AI output is made up. */
(function () {
  var fig = document.querySelector('[data-demo="uniwallet"]');
  if (!fig || !window.HTMLDemo || !window.ResizeObserver || !window.IntersectionObserver) return;
  var D = window.HTMLDemo, ease = D.ease, glide = D.glide;

  // Heroicons 24 outline, the icons the app uses
  var P = {
    dash: 'M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z',
    bills: 'M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z',
    pie: 'M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6ZM13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z',
    chat: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155',
    trophy: 'M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0',
    tri: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z',
    circ: 'M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z',
    bulb: 'M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18'
  };
  function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }

  function side(active) {
    var nav = [['Dashboard', P.dash], ['Bills', P.bills], ['Insights', P.pie], ['Coach', P.chat], ['Challenge', P.trophy]]
      .map(function (n) { return '<span' + (n[0] === active ? ' class="on"' : '') + '>' + ic(n[1]) + n[0] + '</span>'; }).join('');
    return '<div class="uwd-side"><div class="uwd-panel"><div class="uwd-brand"><span class="uwd-logo">U</span>UniWallet</div>' +
      '<div class="uwd-bal">Balance <b class="uwd-num">$847.50</b></div><div class="uwd-nav">' + nav + '</div>' +
      '<div class="uwd-btn2">Start over</div></div></div>';
  }
  var bills = [['Rent', 'High', 'red', 650], ['Hydro Bill', 'High', 'red', 45], ['Phone Plan', 'Medium', 'amber', 55], ['GRT Bus Pass', 'Medium', 'amber', 51], ['Netflix', 'Low', 'neutral', 18]];
  var DASH = '<div class="uwd-page uwd-dash">' + side('Dashboard') + '<div class="uwd-main">' +
    '<div class="uwd-top"><div><div class="uwd-h1">Dashboard</div><div class="uwd-sub">Your financial snapshot</div></div><span class="uwd-date">Nov 14, 2026</span></div>' +
    '<div class="uwd-scroll"><div class="uwd-col">' +
      '<div class="uwd-card uwd-banner"><div><span class="uwd-chip amber"><span class="dot"></span>Tight</span>' +
        '<div class="label">Heads up, it\'s tight</div><div class="uwd-small">You\'ll have this much before payday</div><div class="uwd-big uwd-num">$97.50</div></div>' +
        '<div class="uwd-stats"><div><div class="k">Current balance</div><div class="v uwd-num">$847.50</div></div><div><div class="k">Next payday</div><div class="v">Nov 19</div></div>' +
        '<div><div class="k">Next bill due</div><div class="v">Rent <small>$650</small></div></div></div></div>' +
      '<div class="uwd-grid">' +
        '<div class="uwd-card"><div class="uwd-head"><b>Pay these first</b><span>by due date</span></div><div class="uwd-bills">' +
          bills.map(function (b, i) { return '<div class="uwd-bill"><span><i class="uwd-num">' + (i + 1) + '</i><b>' + b[0] + '</b><span class="uwd-chip ' + b[2] + '">' + b[1] + '</span></span><b class="uwd-num">$' + b[3] + '</b></div>'; }).join('') +
          '</div><div class="uwd-total"><span>Total</span><b class="uwd-num">$819</b></div></div>' +
        '<div class="uwd-card"><div class="uwd-head"><b>Insights</b><span>3 alerts</span></div><div class="uwd-ins">' +
          '<div class="danger">' + ic(P.tri) + 'Rent ($650) is due tomorrow.</div>' +
          '<div class="warning">' + ic(P.circ) + 'Your Rent takes up 77% of what you have right now.</div>' +
          '<div class="tip">' + ic(P.bulb) + 'Cutting Netflix saves you $18 before payday.</div></div></div>' +
        '<div class="uwd-card"><div class="uwd-head"><b>What to do</b></div><div class="uwd-recs">' +
          '<div><i>01</i>Your balance will be tight — pay bills in order of due date.</div><div><i>02</i>Consider pausing Netflix.</div><div><i>03</i>Hold off on big purchases until after payday.</div></div></div>' +
      '</div>' +
      '<div class="uwd-cta"><div><b>Ask your money coach</b><span>It answers with your own balance, bills and payday.</span></div><em>→</em></div>' +
    '</div></div></div></div>';

  var GREET = 'Hey. I\'m your money coach. No fluff, just straight talk. Heads up: your balance will be tight before payday. Ask me anything.';
  var ASK = 'What should I cut?';
  // getCoachResponse() in app/coach/page.tsx for "cut", with Netflix the one low-priority bill
  var REPLY = 'Your low-priority bills are: Netflix ($18). Cutting all of them saves you $18 before payday. Honestly, do it.';
  function coachMsg(text, cls) { return '<div class="uwd-msg ' + (cls || '') + '"><div class="uwd-av">' + ic(P.chat) + '</div><div class="uwd-bub">' + text + '</div></div>'; }
  var COACH = '<div class="uwd-page uwd-coach">' + side('Coach') + '<div class="uwd-main">' +
    '<div class="uwd-top"><div><div class="uwd-h1">Money coach</div><div class="uwd-sub">Answers use your own balance, bills and payday.</div></div><span class="uwd-online"><i></i><span>Online</span></span></div>' +
    '<div class="uwd-try"><span>Try</span>' + ['Why am I broke?', ASK, 'Can I afford anything?', 'When\'s my payday?'].map(function (p) { return '<b>' + p + '</b>'; }).join('') + '</div>' +
    '<div class="uwd-msgs">' + coachMsg(GREET) +
      '<div class="uwd-msg me uwd-ask"><div class="uwd-bub">' + ASK + '</div></div>' +
      '<div class="uwd-msg uwd-typing"><div class="uwd-av">' + ic(P.chat) + '</div><div class="uwd-bub uwd-dots"><i></i><i></i><i></i></div></div>' +
      coachMsg(REPLY, 'uwd-reply') +
    '</div><div class="uwd-in"><span>Ask about your money...</span><b>Send</b></div></div></div>';
  var LOAD = '<div class="uwd-loading"><i></i></div>';
  function app(inner) { return '<div class="uwd-app">' + inner + LOAD + '</div>'; }

  // Where an element's centre sits on the 1200 x 750 stage
  function aim(stage, el) {
    var s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / 1200;
    return [(r.left + r.width / 2 - s.left) / k, (r.top + r.height / 2 - s.top) / k];
  }
  function show(el, on) { el.hidden = !on; }

  // 1 · The forecast: the dashboard loads with the seed user's numbers
  var LOADED = 0.7;
  function forecast(t, $) {
    show($('.uwd-loading'), t < LOADED);
    $('.uwd-dash').style.opacity = ease(t, LOADED, LOADED + 0.3);
    return {};
  }

  // 2 · Ask the coach: scroll to the coach card, click it, the coach page opens
  var SCROLL = [0.3, 1.2], GLIDE = [1.3, 2.2], CLICK = 2.6, OPEN = 2.75, OPENED = 3.2, AWAY = 3.8;
  function toCoach(t, $) {
    var col = $('.uwd-col'), cta = $('.uwd-cta'), stage = col.closest('.hd-stage');
    show($('.uwd-dash'), t < OPEN);
    show($('.uwd-coach'), t >= OPENED);
    if (col._end == null) {
      var dash = $('.uwd-dash'), coach = $('.uwd-coach'); dash.hidden = false; coach.hidden = true;
      // measure the scroll that brings the card fully into view, and the arrow there
      var box = $('.uwd-scroll').getBoundingClientRect(), r = cta.getBoundingClientRect(), k = $('.uwd-scroll').getBoundingClientRect().width / $('.uwd-scroll').offsetWidth;
      col._end = Math.max(0, (r.bottom - box.bottom) / k + 24);
      col.style.transform = 'translateY(' + -col._end + 'px)';
      col._aim = aim(stage, $('.uwd-cta em'));
      show(dash, t < OPEN); show(coach, t >= OPENED);
    }
    col.style.transform = 'translateY(' + -col._end * ease(t, SCROLL[0], SCROLL[1]) + 'px)';
    cta.classList.toggle('hover', t >= GLIDE[1] && t < OPEN);
    show($('.uwd-loading'), t >= OPEN && t < OPENED);
    ['.uwd-ask', '.uwd-typing', '.uwd-reply'].forEach(function (s) { show($(s), false); });
    var c = glide(t, [[0, 0, 1080, 760], [GLIDE[0], GLIDE[1], col._aim[0], col._aim[1]]], [CLICK]);
    c.hide = t < GLIDE[0] - 0.1 || t >= AWAY;
    return { cursor: c };
  }

  // 3 · What should I cut?: a suggested prompt, the typing dots, then the answer
  var TO_CHIP = [0.4, 1.2], SEND = 1.6, ASKED = 1.7, ANSWER = 3.6, GONE = 2.4;
  function cut(t, $) {
    show($('.uwd-loading'), false);
    var chip = $('.uwd-try b:nth-of-type(2)'), stage = chip.closest('.hd-stage');
    if (!chip._aim) chip._aim = aim(stage, chip);
    chip.classList.toggle('hover', t >= TO_CHIP[1] && t < GONE);
    show($('.uwd-ask'), t >= ASKED);
    show($('.uwd-typing'), t >= ASKED + 0.05 && t < ANSWER);
    show($('.uwd-reply'), t >= ANSWER);
    // the reply came from the built-in rules, so the badge reads Basic replies
    var down = t >= ANSWER, badge = $('.uwd-online');
    badge.classList.toggle('down', down);
    badge.lastChild.textContent = down ? 'Basic replies' : 'Online';
    var c = glide(t, [[0, 0, 1000, 640], [TO_CHIP[0], TO_CHIP[1], chip._aim[0], chip._aim[1]]], [SEND]);
    c.hide = t < 0.2 || t >= GONE;
    return { cursor: c };
  }

  var steps = [
    { id: 'forecast', name: 'The forecast', dur: 5, html: app(DASH), draw: forecast },
    { id: 'coach', name: 'Ask the coach', dur: 6, html: app(DASH + COACH), draw: toCoach },
    { id: 'cut', name: 'What should I cut?', dur: 8, html: app(COACH), draw: cut }
  ];

  var host = document.createElement('div');
  host.className = 'uwd';
  var old = fig.querySelector('a');
  fig.replaceChild(host, old);
  var cap = fig.querySelector('figcaption');
  if (cap) cap.textContent = 'Sample data, drawn live in HTML · the coach reply comes from its built-in rules';
  host._demo = D.mount(host, {
    steps: steps,
    tabs: ['UniWallet'],
    label: 'UniWallet with sample data. A student with $847.50 sees they will have $97.50 left before payday, with five bills ranked by due date and three alerts. They open the money coach, ask what to cut, and it answers that cutting Netflix saves $18 before payday. Steps'
  });
})();
