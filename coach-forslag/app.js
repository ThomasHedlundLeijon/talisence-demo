/* TaliSence Coach, förslag för påseende. Allt sparas i besökarens egen webbläsare; ingenting skickas. */
(() => {
  'use strict';
  const KEY = 'talisence-coach-forslag-1';
  const LENGTH = 30;
  const AREAS = { utbildning: 'Skräddarsydd utbildning', ai: 'AI i arbetet', partner: 'Partnerskap' };
  const COACHES = [
    { id: 'elin', name: 'Elin Berg', about: 'Lärandemål, kursdesign och praktiska AI-övningar', areas: ['utbildning', 'ai'], langs: ['Svenska', 'Engelska'] },
    { id: 'mira', name: 'Mira Lind', about: 'E-handel, integrationer och utbildning för team', areas: ['utbildning', 'partner'], langs: ['Svenska'] },
    { id: 'sam', name: 'Sam Nilsson', about: 'Affärsutveckling, intäktsdelning och återförsäljning', areas: ['partner'], langs: ['Svenska', 'Engelska'] },
    { id: 'noor', name: 'Noor Haddad', about: 'Kom igång med AI på jobbet, från första uppgift till vana', areas: ['ai'], langs: ['Svenska', 'Engelska', 'Arabiska'] },
  ];
  const PATTERN = {
    elin: [['09:00', '10:30'], [], ['13:00', '14:30', '16:00'], ['09:30'], ['10:00', '11:00']],
    mira: [['13:30'], ['09:00', '11:30', '15:00'], ['10:00'], [], ['09:30', '13:00']],
    sam: [[], ['10:00', '13:30'], ['09:00', '11:00'], ['13:30', '15:30'], []],
    noor: [['11:00', '15:00'], ['14:00'], [], ['10:30', '13:00', '14:30'], ['09:00']],
  };
  const DAY_TIMES = [];
  for (let m = 9 * 60; m < 17 * 60; m += 30) DAY_TIMES.push(`${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  const FIXED_HOLIDAYS = ['01-01', '01-06', '05-01', '06-06', '12-24', '12-25', '12-26', '12-31'];
  const WEEKS = 4;

  // ---------------------------------------------------------------- datum (räknas i UTC, visas som svensk tid)
  const iso = (d) => d.toISOString().slice(0, 10);
  const at = (day) => new Date(`${day}T00:00:00Z`);
  const plus = (day, n) => { const d = at(day); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const inStockholm = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { day: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
  };
  const now = inStockholm();
  const monday = (day) => plus(day, -((at(day).getUTCDay() + 6) % 7));
  const workday = (day) => { const w = at(day).getUTCDay(); return w > 0 && w < 6 && !FIXED_HOLIDAYS.includes(day.slice(5)); };
  const fmt = (day, options) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'UTC', ...options }).format(at(day));
  const longDay = (day) => fmt(day, { weekday: 'long', day: 'numeric', month: 'long' });
  const when = (s) => `${longDay(s.day)} kl. ${s.time}`;
  const firstBookable = (() => { let d = plus(now.day, 1); while (!workday(d)) d = plus(d, 1); return d; })();
  const WEEK0 = monday(firstBookable);
  const daysOf = (week) => [0, 1, 2, 3, 4].map((n) => plus(WEEK0, week * 7 + n));

  // ---------------------------------------------------------------- data
  const fresh = () => {
    const open = {};
    for (const c of COACHES) {
      open[c.id] = {};
      for (let w = 0; w < WEEKS; w++) daysOf(w).forEach((day, i) => {
        if (day >= firstBookable && workday(day)) open[c.id][day] = [...PATTERN[c.id][(i + w) % 5]];
      });
    }
    return { open, bookings: [], made: now.day };
  };
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.made === now.day && s.open && Array.isArray(s.bookings)) return s;
    } catch { /* tomt eller spärrat minne: börja om */ }
    return fresh();
  };
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* fungerar ändå tills sidan stängs */ } };
  const view = { role: 'kund', area: '', lang: '', week: 0, day: firstBookable, coach: 'elin', coachWeek: 0 };
  const coachOf = (id) => COACHES.find((c) => c.id === id);
  const narrow = matchMedia('(max-width:820px)');
  const LIVE = ['vantar', 'bekraftad', 'forslag'];
  const taken = (coach, day, time) => state.bookings.some((b) => b.coach === coach && LIVE.includes(b.status) && b.slot.day === day && b.slot.time === time);
  const free = (coach, day) => (state.open[coach][day] || []).filter((t) => !taken(coach, day, t)).sort();
  const STATUS = {
    vantar: 'Väntar på coachens svar', forslag: 'Coachen föreslår en annan tid', bekraftad: 'Bekräftad',
    nekad: 'Coachen kunde inte', avbokad: 'Avbokad',
  };

  // ---------------------------------------------------------------- hjälpare
  const $ = (s) => document.querySelector(s);
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, '');
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    n.append(...kids.flat().filter((x) => x != null && x !== false));
    return n;
  };
  const say = (text) => { $('#live').textContent = ''; setTimeout(() => { $('#live').textContent = text; }, 30); const t = $('#toast'); t.textContent = text; t.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => t.classList.remove('on'), 4200); };
  const update = (id, change) => { state.bookings = state.bookings.map((b) => (b.id === id ? { ...b, ...change } : b)); save(); render(); };

  // ---------------------------------------------------------------- mejlen som kommer att skickas
  const mail = (b) => {
    const c = coachOf(b.coach), first = b.name.split(' ')[0];
    const texts = {
      vantar: [`Vi har tagit emot din förfrågan`, `Hej ${first}!\n\nDin förfrågan om ett samtal med ${c.name} ${when(b.slot)} har skickats. Tiden är reserverad åt dig tills ${c.name.split(' ')[0]} har svarat.\n\nTaliSence Coach`],
      bekraftad: [`Ditt samtal är bekräftat`, `Hej ${first}!\n\n${c.name} har tackat ja. Ni ses online ${when(b.slot)} i ${LENGTH} minuter. Möteslänken finns i kalenderinbjudan.\n\nKan du inte komma? Avboka eller välj en ny tid på Mina bokningar.\n\nTaliSence Coach`],
      forslag: [`${c.name} föreslår en annan tid`, `Hej ${first}!\n\n${c.name} kan inte den tid du valde men föreslår ${when(b.slot)}. Gå till Mina bokningar för att tacka ja eller välja en annan tid.\n\nTaliSence Coach`],
      nekad: [`${c.name} kunde inte ta samtalet`, `Hej ${first}!\n\n${c.name} har tyvärr inte möjlighet den här gången. Välj gärna en annan coach eller tid.\n\nTaliSence Coach`],
      avbokad: [`Din bokning är avbokad`, `Hej ${first}!\n\nSamtalet med ${c.name} ${when(b.slot)} är avbokat och tiden är ledig igen.\n\nTaliSence Coach`],
    };
    const [subject, body] = texts[b.status];
    return el('details', { class: 'mail' }, el('summary', {}, 'Se mejlet som kunden får'),
      el('div', {}, el('strong', {}, subject), el('p', {}, body)));
  };

  // ---------------------------------------------------------------- kalenderfil
  const utc = (day, time) => {
    const guess = new Date(`${day}T${time}:00Z`);
    const h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Stockholm', hour: '2-digit', hour12: false }).format(guess);
    const shift = (Number(h) - guess.getUTCHours() + 24) % 24;
    return new Date(guess.getTime() - shift * 3600e3);
  };
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const calendar = (b) => {
    const start = utc(b.slot.day, b.slot.time), end = new Date(start.getTime() + LENGTH * 60e3);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TaliSence//Coach forslag//SV', 'BEGIN:VEVENT', `UID:${b.id}@talisence-coach-forslag`,
      `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:TaliSence Coach med ${coachOf(b.coach).name} (demo)`,
      'DESCRIPTION:Exempel från förslagssidan. Inget riktigt möte.', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = el('a', { href: url, download: 'talisence-coach.ics' }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  // ---------------------------------------------------------------- schemat
  const chips = (host, items, key) => host.replaceChildren(...items.map(([value, label]) =>
    el('button', { type: 'button', class: 'chip', 'aria-pressed': String(view[key] === value), onclick: () => { view[key] = value; render(); host.querySelector('[aria-pressed=true]').focus(); } }, label)));
  const weekLabel = (days) => `${fmt(days[0], { day: 'numeric', month: 'short' })} – ${fmt(days[4], { day: 'numeric', month: 'short', year: 'numeric' })}`;
  const move = (step) => { view.week += step; view.day = daysOf(view.week).find((d) => d >= firstBookable && workday(d)) || daysOf(view.week)[0]; render(); };

  function schedule() {
    const days = daysOf(view.week);
    const shown = COACHES.filter((c) => (!view.area || c.areas.includes(view.area)) && (!view.lang || c.langs.includes(view.lang)));
    chips($('#areas'), [['', 'Alla områden'], ...Object.entries(AREAS)], 'area');
    chips($('#langs'), [['', 'Alla språk'], ['Svenska', 'Svenska'], ['Engelska', 'Engelska'], ['Arabiska', 'Arabiska']], 'lang');
    $('#week').textContent = weekLabel(days);
    $('#prev').disabled = view.week === 0;
    $('#next').disabled = view.week === WEEKS - 1;
    const head = el('div', { class: 'row head' }, el('div', { class: 'who' }, 'Coach'), days.map((d) => {
      const count = shown.reduce((n, c) => n + free(c.id, d).length, 0);
      const closed = !workday(d);
      return el('button', { type: 'button', class: 'daytab', tabindex: narrow.matches ? null : '-1', 'aria-pressed': String(view.day === d), 'aria-label': `${longDay(d)}, ${closed ? 'stängt' : `${count} lediga tider`}`, onclick: () => { view.day = d; render(); $('.daytab[aria-pressed=true]').focus(); } },
        el('span', {}, fmt(d, { weekday: 'short' })), el('b', {}, fmt(d, { day: 'numeric' })), el('small', {}, closed ? 'Stängt' : `${count} lediga`));
    }));
    const rows = shown.map((c) => el('div', { class: 'row' },
      el('div', { class: 'who' }, el('h3', {}, c.name), el('p', {}, c.about), el('p', { class: 'langs' }, c.langs.join(', '))),
      days.map((d) => {
        const times = free(c.id, d);
        return el('div', { class: `cell${d === view.day ? ' picked' : ''}` }, times.length
          ? times.map((t) => el('button', { type: 'button', class: 'time', 'aria-label': `Boka ${c.name}, ${longDay(d)} klockan ${t}`, onclick: () => openForm(c.id, d, t) }, t))
          : el('span', { class: 'none' }, workday(d) && d >= firstBookable ? 'Inga tider' : 'Stängt'));
      })));
    $('#board').replaceChildren(head, ...rows);
    const any = shown.some((c) => days.some((d) => free(c.id, d).length));
    $('#empty').hidden = any;
    if (!any) $('#empty').textContent = shown.length ? 'Inga lediga tider den här veckan. Bläddra till nästa vecka.' : 'Ingen coach passar båda valen. Välj Alla områden eller Alla språk.';
  }

  // ---------------------------------------------------------------- bokningsformulär
  let chosen = null, moving = null;
  function openForm(coach, day, time) {
    const c = coachOf(coach); chosen = { coach, slot: { day, time } };
    $('#dialog h2').textContent = c.name;
    $('#slot').textContent = `${when(chosen.slot)}, svensk tid. ${LENGTH} minuter online.`;
    $('#topic').replaceChildren(...c.areas.map((a) => el('option', { value: a, ...(a === view.area ? { selected: true } : {}) }, AREAS[a])));
    if (moving) {
      const b = state.bookings.find((x) => x.id === moving);
      for (const k of ['name', 'email', 'company', 'message']) $(`#form [name=${k}]`).value = b[k];
    }
    $('#send').textContent = moving ? 'Skicka ny förfrågan' : 'Skicka förfrågan';
    $('#dialog').showModal();
  }
  $('#close').onclick = () => $('#dialog').close();
  $('#dialog').addEventListener('click', (e) => { if (e.target === $('#dialog')) $('#dialog').close(); });
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, String(v).trim()]));
    const bad = ['name', 'message'].find((k) => !f[k]);
    if (bad) { const field = $(`#form [name=${bad}]`); field.setCustomValidity('Fyll i fältet.'); field.reportValidity(); field.oninput = () => field.setCustomValidity(''); return; }
    if (taken(chosen.coach, chosen.slot.day, chosen.slot.time)) { $('#dialog').close(); render(); return say('Tiden hann bli bokad. Välj en annan tid.'); }
    if (moving) state.bookings = state.bookings.map((b) => (b.id === moving ? { ...b, status: 'avbokad' } : b));
    moving = null;
    state.bookings.unshift({ id: `b${Date.now()}`, ...f, coach: chosen.coach, slot: chosen.slot, status: 'vantar' });
    save(); $('#dialog').close(); e.target.reset(); render();
    say('Förfrågan är skickad'); $('#mine').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); $('#mine h2').focus({ preventScroll: true });
  });

  // ---------------------------------------------------------------- mina bokningar
  function mine() {
    $('#moving').hidden = !moving;
    $('#mine').hidden = !state.bookings.length;
    $('#minelist').replaceChildren(...state.bookings.map((b) => {
      const c = coachOf(b.coach), acts = [];
      if (b.status === 'forslag') acts.push(el('button', { type: 'button', class: 'primary', onclick: () => { update(b.id, { status: 'bekraftad' }); say('Tiden är bekräftad'); } }, 'Tacka ja till tiden'));
      if (b.status === 'bekraftad') acts.push(el('button', { type: 'button', class: 'primary', onclick: () => calendar(b) }, 'Lägg till i kalendern'));
      if (LIVE.includes(b.status)) acts.push(
        el('button', { type: 'button', class: 'plain', onclick: () => { moving = b.id; view.area = ''; view.lang = ''; render(); $('#schema').scrollIntoView(); } }, 'Välj en annan tid'),
        el('button', { type: 'button', class: 'plain', onclick: () => { update(b.id, { status: 'avbokad' }); say('Bokningen är avbokad'); } }, 'Avboka'));
      return el('li', { class: `booking s-${b.status}` }, el('div', {}, el('p', { class: 'status' }, STATUS[b.status]), el('h3', {}, `${c.name}, ${when(b.slot)}`), el('p', {}, b.message)),
        el('div', { class: 'acts' }, acts), mail(b));
    }));
  }
  $('#stopmove').onclick = () => { moving = null; render(); };

  // ---------------------------------------------------------------- coachens sida
  function coachSide() {
    $('#pick').replaceChildren(...COACHES.map((c) => el('option', { value: c.id, ...(c.id === view.coach ? { selected: true } : {}) }, c.name)));
    const list = state.bookings.filter((b) => b.coach === view.coach && b.status !== 'avbokad');
    $('#requests').replaceChildren(...(list.length ? list.map((b) => {
      const acts = [];
      if (b.status === 'vantar') {
        const options = Object.keys(state.open[b.coach]).sort().flatMap((d) => free(b.coach, d).map((t) => ({ day: d, time: t }))).slice(0, 12);
        const select = el('select', { 'aria-label': 'Annan tid att föreslå' }, options.map((o) => el('option', { value: `${o.day} ${o.time}` }, when(o))));
        acts.push(el('button', { type: 'button', class: 'primary', onclick: () => { update(b.id, { status: 'bekraftad' }); say('Du har tackat ja'); } }, 'Tacka ja'),
          el('button', { type: 'button', class: 'plain', onclick: () => { update(b.id, { status: 'nekad' }); say('Du har tackat nej'); } }, 'Tacka nej'));
        if (options.length) acts.push(el('div', { class: 'suggest' }, select, el('button', { type: 'button', class: 'plain', onclick: () => { const [day, time] = select.value.split(' '); update(b.id, { status: 'forslag', slot: { day, time } }); say('Förslaget är skickat till kunden'); } }, 'Föreslå tiden')));
      }
      return el('li', { class: `booking s-${b.status}` }, el('div', {}, el('p', { class: 'status' }, b.status === 'vantar' ? 'Ny förfrågan' : b.status === 'forslag' ? 'Väntar på kundens svar' : b.status === 'nekad' ? 'Du tackade nej' : STATUS[b.status]),
        el('h3', {}, when(b.slot)), el('p', {}, `${b.name}${b.company ? `, ${b.company}` : ''}. ${AREAS[b.topic]}.`), el('p', { class: 'msg' }, b.message)), el('div', { class: 'acts' }, acts), mail(b));
    }) : [el('li', { class: 'hint' }, 'Inga förfrågningar ännu. Boka en tid som kund, så visas den här.')]));

    const days = daysOf(view.coachWeek);
    $('#cweek').textContent = weekLabel(days);
    $('#cprev').disabled = view.coachWeek === 0; $('#cnext').disabled = view.coachWeek === WEEKS - 1;
    const cells = [el('span', {}), ...days.map((d) => el('strong', {}, fmt(d, { weekday: 'short', day: 'numeric' })))];
    for (const t of DAY_TIMES) {
      cells.push(el('span', { class: 'hour' }, t));
      for (const d of days) {
        const can = workday(d) && d >= firstBookable, open = (state.open[view.coach][d] || []).includes(t), busy = taken(view.coach, d, t);
        cells.push(el('button', { type: 'button', class: `half${busy ? ' busy' : ''}`, 'aria-pressed': String(open || busy), disabled: !can || busy, 'data-k': `${d} ${t}`, 'aria-label': `${longDay(d)} ${t}, ${busy ? 'bokad' : open ? 'ledig' : can ? 'stängd' : 'går inte att boka'}`,
          onclick: () => { const list = state.open[view.coach][d] ||= []; state.open[view.coach][d] = open ? list.filter((x) => x !== t) : [...list, t]; save(); render(); document.querySelector(`[data-k="${d} ${t}"]`).focus(); } }, busy ? 'Bokad' : open ? 'Ledig' : ''));
      }
    }
    $('#hours').replaceChildren(...cells);
  }
  $('#pick').onchange = (e) => { view.coach = e.target.value; render(); };
  $('#cprev').onclick = () => { view.coachWeek--; render(); };
  $('#cnext').onclick = () => { view.coachWeek++; render(); };
  $('#prev').onclick = () => move(-1);
  $('#next').onclick = () => move(1);
  document.querySelectorAll('[data-role]').forEach((b) => { b.onclick = () => { view.role = b.dataset.role; if (view.role === 'coach') { const w = state.bookings.find((x) => x.status === 'vantar'); if (w) view.coach = w.coach; } render(); scrollTo(0, 0); }; });
  $('#reset').onclick = () => { state = fresh(); moving = null; save(); render(); say('Provet är nollställt'); };

  function render() {
    document.querySelectorAll('[data-role]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.role === view.role)));
    $('#kund').hidden = view.role !== 'kund'; $('#coach').hidden = view.role !== 'coach';
    const waiting = state.bookings.filter((b) => b.status === 'vantar').length;
    $('#count').textContent = waiting ? ` (${waiting})` : '';
    schedule(); mine(); coachSide();
  }
  narrow.addEventListener('change', render);
  render();
})();
