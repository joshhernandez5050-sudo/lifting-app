/* Training plan and load rules. No page code in here, so it can be tested on its own. */
(function (root) {
  // name, sets, low reps, high reps, rest (sec), pair, load step (lb), muscle, equipment, cue
  // equipment: bb barbell, tb trap bar, sled plate-loaded machine, db dumbbells, st cable or stack, bw bodyweight
  const DAYS = {
    d1: { n: 'Day 1', t: 'Upper A', f: 'Horizontal push and pull', wd: 'Monday', ex: [
      ['Barbell Bench Press', 3, 6, 8, 150, '', 5, 'Chest', 'bb', 'Keep shoulders set and feet planted.'],
      ['Chest-Supported Row', 3, 8, 10, 120, '', 5, 'Back', 'st', 'Pause at the torso without shrugging.'],
      ['Neutral-Grip Lat Pulldown', 3, 8, 12, 60, 'A', 5, 'Back', 'st', 'Keep the torso steady and pull toward the upper chest.'],
      ['Dumbbell Overhead Press', 3, 8, 10, 60, 'A', 5, 'Shoulders', 'db', 'Stay short of painful range or back extension.'],
      ['Rope Pressdown', 3, 10, 15, 45, 'B', 5, 'Triceps', 'st', 'Keep upper arms still.'],
      ['Dumbbell Curl', 3, 10, 15, 45, 'B', 5, 'Biceps', 'db', 'No torso swing.']] },
    d2: { n: 'Day 2', t: 'Lower A', f: 'Squat emphasis', wd: 'Tuesday', ex: [
      ['Back Squat', 3, 6, 8, 150, '', 10, 'Quads', 'bb', 'Use a controlled depth you can repeat.'],
      ['Romanian Deadlift', 3, 8, 10, 120, '', 10, 'Hamstrings', 'bb', 'Keep the bar close; stop before back position changes.'],
      ['Hack Squat', 3, 8, 10, 90, '', 10, 'Quads', 'sled', 'Use a controlled depth; keep your back supported.'],
      ['Standing Calf Raise', 3, 10, 15, 45, '', 5, 'Calves', 'st', 'Pause briefly at the top and bottom.']] },
    d3: { n: 'Day 3', t: 'Upper B', f: 'Vertical push and pull', wd: 'Thursday', ex: [
      ['Barbell Overhead Press', 3, 6, 8, 150, '', 5, 'Shoulders', 'bb', 'Squeeze glutes and avoid leaning back. Use dumbbells if they feel better on your shoulders.'],
      ['Wide-Grip Lat Pulldown', 3, 8, 10, 120, '', 5, 'Back', 'st', 'Use a comfortable overhand width and avoid excessive lean.'],
      ['Incline Dumbbell Press', 3, 8, 10, 60, 'A', 5, 'Chest', 'db', 'Use a low-to-moderate incline.'],
      ['Seated Cable Row', 3, 8, 12, 60, 'A', 5, 'Back', 'st', 'Keep the torso quiet.'],
      ['Dumbbell Lateral Raise', 3, 12, 15, 45, '', 5, 'Shoulders', 'db', 'Raise only through a comfortable range.'],
      ['Hammer Curl', 3, 10, 15, 45, 'C', 5, 'Biceps', 'db', 'Keep wrists neutral.'],
      ['Overhead Triceps Ext.', 3, 10, 15, 45, 'C', 5, 'Triceps', 'st', 'Use a cable or rope. Keep elbows pointed forward; control the stretch.']] },
    d4: { n: 'Day 4', t: 'Lower B', f: 'Hinge emphasis', wd: 'Saturday', ex: [
      ['Trap-Bar Deadlift', 3, 5, 6, 150, '', 10, 'Glutes', 'tb', 'Use high handles at first if available.'],
      ['Leg Press', 3, 8, 10, 120, '', 10, 'Quads', 'sled', 'Lower only as far as your pelvis stays controlled.'],
      ['Hip Thrust', 3, 8, 12, 90, '', 10, 'Glutes', 'bb', 'Finish with glutes, not low-back extension.'],
      ['Leg-Press Calf Raise', 3, 10, 15, 45, '', 5, 'Calves', 'sled', 'Keep knees softly bent and use a full controlled range.']] },
    fa: { n: 'Full body A', t: 'Full body A', f: 'Squat with horizontal push and pull', wd: 'Swap-in', ex: [
      ['Back Squat', 3, 6, 8, 150, '', 10, 'Quads', 'bb'],
      ['Barbell Bench Press', 3, 6, 8, 150, '', 5, 'Chest', 'bb'],
      ['Chest-Supported Row', 3, 8, 10, 90, '', 5, 'Back', 'st'],
      ['Dumbbell B-Stance RDL', 2, 8, 10, 60, '', 5, 'Hamstrings', 'db', 'Reps per side. Front leg does the work; back toe only for balance.'],
      ['Face Pull', 2, 12, 15, 45, 'A', 5, 'Shoulders', 'st', 'Rope to eye level, elbows high; squeeze the rear shoulders.'],
      ['Dead Bug', 2, 8, 10, 45, 'A', 5, 'Core', 'bw', 'Reps per side. Keep low back pressed down. Enter 0 lb if bodyweight.']] },
    fb: { n: 'Full body B', t: 'Full body B', f: 'Hinge with vertical push and pull', wd: 'Swap-in', ex: [
      ['Trap-Bar Deadlift', 3, 5, 6, 150, '', 10, 'Glutes', 'tb'],
      ['Barbell Overhead Press', 3, 6, 8, 150, '', 5, 'Shoulders', 'bb'],
      ['Neutral-Grip Lat Pulldown', 3, 8, 12, 90, '', 5, 'Back', 'st'],
      ['Standing Single-Leg Cable Curl', 2, 10, 12, 60, '', 5, 'Hamstrings', 'st', 'Reps per leg with an ankle strap; keep hips still. Load is the stack weight.'],
      ['Dumbbell Lateral Raise', 2, 12, 15, 45, 'B', 5, 'Shoulders', 'db'],
      ['Pallof Press', 2, 10, 12, 45, 'B', 5, 'Core', 'st', "Reps per side. Press out, hold 2 seconds; don't let the torso rotate."]] }
  };
  const REG = ['d1', 'd2', 'd3', 'd4'], FB = ['fa', 'fb'], ORD = { d1: 1, d2: 2, d3: 3, d4: 4, fa: 5, fb: 6 };

  // Direct weekly sets the workbook aims for, per muscle
  const TARGET = { Chest: [8, 16], Back: [10, 20], Shoulders: [8, 16], Biceps: [6, 12], Triceps: [6, 12], Quads: [8, 16], Hamstrings: [6, 12], Glutes: [6, 12], Calves: [6, 12], Core: [2, 6] };

  const PHASES = [
    { t: 'Re-entry', a: 1, b: 2, rir: 3, eff: 'Leave 3 in reserve', how: 'Start near the low end of each rep range. Rebuild tolerance and technique.' },
    { t: 'Build', a: 3, b: 6, rir: 2, eff: 'Leave 2 in reserve', how: 'Add reps within the range before you add load.' },
    { t: 'Push', a: 7, b: 7, rir: 1, eff: 'Leave 1 to 2 in reserve', how: 'Only the final set may get down to 1 in reserve.' },
    { t: 'Deload', a: 8, b: 8, rir: 3, eff: 'Leave 3 to 4 in reserve', how: 'Two sets per lift, about 10% lighter. Shed fatigue before the next cycle.' }];
  const phase = w => PHASES.find(p => w >= p.a && w <= p.b) || PHASES[3];

  // Optional extra work that brings chest, hamstrings and core up to the workbook's own targets
  const GAP = {
    d1: { more: { 'Barbell Bench Press': 1 } },
    d2: { add: [['Dead Bug', 2]] },
    d3: { more: { 'Incline Dumbbell Press': 1 } },
    d4: { add: [['Standing Single-Leg Cable Curl', 3], ['Pallof Press', 2]] }
  };

  const LIFT = {};
  for (const d of [...REG, ...FB]) for (const r of DAYS[d].ex) {
    const l = LIFT[r[0]] || (LIFT[r[0]] = { n: r[0], step: r[6], mg: r[7], eq: r[8], lo: r[2], hi: r[3], rest: r[4], day: d });
    if (r[9] && !l.cue) l.cue = r[9];
  }

  // More lifts to add or swap in: name, muscle, equipment, step, low reps, high reps, rest, cue
  for (const l of [
    ['Dumbbell Bench Press', 'Chest', 'db', 5, 8, 10, 120, 'Turn your palms in a little if your shoulders prefer it.'],
    ['Machine Chest Press', 'Chest', 'st', 5, 8, 12, 90, 'Set the handles level with mid-chest.'],
    ['Incline Barbell Press', 'Chest', 'bb', 5, 6, 8, 150, 'Use a low-to-moderate incline.'],
    ['Cable Fly', 'Chest', 'st', 5, 10, 15, 60, 'Keep a soft bend in the elbows.'],
    ['Push-Up', 'Chest', 'bw', 5, 8, 15, 60, 'Keep ribs and hips in one line.'],
    ['One-Arm Dumbbell Row', 'Back', 'db', 5, 8, 10, 90, 'Reps per side. Pull toward the hip.'],
    ['Barbell Row', 'Back', 'bb', 5, 8, 10, 120, 'Hold your torso angle; no bouncing.'],
    ['Straight-Arm Pulldown', 'Back', 'st', 5, 10, 15, 60, 'Arms long, pull from the armpits.'],
    ['Pull-Up', 'Back', 'bw', 5, 5, 10, 120, 'Start each rep from a controlled hang. Enter added weight, or 0.'],
    ['Machine Shoulder Press', 'Shoulders', 'st', 5, 8, 10, 90, 'Stop short of any painful range.'],
    ['High Incline Dumbbell Press', 'Shoulders', 'db', 5, 8, 10, 90, 'Bench at about 60 degrees.'],
    ['Cable Lateral Raise', 'Shoulders', 'st', 5, 12, 15, 45, 'Reps per side. Lead with the elbow.'],
    ['Reverse Pec Deck', 'Shoulders', 'st', 5, 12, 15, 45, 'Move from the rear shoulders, not the low back.'],
    ['Single-Arm Cable Pressdown', 'Triceps', 'st', 5, 10, 15, 45, 'Reps per side. Let the wrist turn freely.'],
    ['Machine Dip', 'Triceps', 'st', 5, 8, 12, 60, 'Keep shoulders down; stop at a comfortable depth.'],
    ['Cable Curl', 'Biceps', 'st', 5, 10, 15, 45, 'Keep elbows at your sides.'],
    ['Rope Hammer Curl', 'Biceps', 'st', 5, 10, 15, 45, 'Thumbs up the whole way.'],
    ['Goblet Squat', 'Quads', 'db1', 5, 8, 12, 90, 'Hold one dumbbell at your chest and sit between your knees.'],
    ['Leg Extension', 'Quads', 'st', 5, 10, 15, 60, 'Pause at the top without jerking.'],
    ['Split Squat', 'Quads', 'db', 5, 8, 10, 90, 'Reps per side. Lower straight down.'],
    ['Lying Leg Curl', 'Hamstrings', 'st', 5, 8, 12, 60, 'Keep hips down on the pad.'],
    ['Seated Leg Curl', 'Hamstrings', 'st', 5, 8, 12, 60, 'Lock the thigh pad snug.'],
    ['Back Extension', 'Hamstrings', 'bw', 5, 10, 15, 60, 'Hinge at the hips and stop in line with your legs.'],
    ['Cable Pull-Through', 'Glutes', 'st', 5, 10, 15, 60, 'Push the hips back, then stand tall.'],
    ['Glute Bridge', 'Glutes', 'bb', 10, 8, 12, 90, 'Shoulders on the floor; finish with glutes.'],
    ['Seated Calf Raise', 'Calves', 'sled', 5, 10, 15, 45, 'Pause at the bottom.'],
    ['Cable Crunch', 'Core', 'st', 5, 10, 15, 45, 'Curl the ribs toward the hips.'],
    ['Bird Dog', 'Core', 'bw', 5, 8, 10, 45, 'Reps per side. Keep hips level.']
  ]) LIFT[l[0]] = { n: l[0], mg: l[1], eq: l[2], step: l[3], lo: l[4], hi: l[5], rest: l[6], cue: l[7], lib: 1 };

  // What to try when a lift keeps hurting or the equipment is missing, with the reason
  const ALT = {
    'Barbell Bench Press': [['Dumbbell Bench Press', 'your hands can turn in, which many shoulders tolerate better'], ['Machine Chest Press', 'fixed path and an easy light start']],
    'Incline Dumbbell Press': [['Machine Chest Press', 'supported path, flatter angle'], ['Cable Fly', 'much lighter, no pressing']],
    'Chest-Supported Row': [['Seated Cable Row', 'no pressure on the chest'], ['One-Arm Dumbbell Row', 'each side finds its own path']],
    'Seated Cable Row': [['Chest-Supported Row', 'the pad takes work off your low back'], ['One-Arm Dumbbell Row', 'one hand braced']],
    'Neutral-Grip Lat Pulldown': [['Straight-Arm Pulldown', 'takes the elbows out of it'], ['Wide-Grip Lat Pulldown', 'same movement, different grip']],
    'Wide-Grip Lat Pulldown': [['Neutral-Grip Lat Pulldown', 'palms facing in, usually kinder to shoulders'], ['Straight-Arm Pulldown', 'takes the elbows out of it']],
    'Barbell Overhead Press': [['High Incline Dumbbell Press', 'less overhead reach'], ['Dumbbell Overhead Press', 'hands move freely']],
    'Dumbbell Overhead Press': [['High Incline Dumbbell Press', 'less overhead reach'], ['Machine Shoulder Press', 'supported and easy to load light']],
    'Dumbbell Lateral Raise': [['Cable Lateral Raise', 'smoother load at the bottom'], ['Reverse Pec Deck', 'arms stay below shoulder height']],
    'Face Pull': [['Reverse Pec Deck', 'chest supported'], ['Cable Lateral Raise', 'one arm at a time']],
    'Rope Pressdown': [['Single-Arm Cable Pressdown', 'the wrist and elbow turn freely'], ['Machine Dip', 'no rope grip']],
    'Overhead Triceps Ext.': [['Rope Pressdown', 'elbows down, no overhead stretch'], ['Single-Arm Cable Pressdown', 'the wrist and elbow turn freely']],
    'Dumbbell Curl': [['Hammer Curl', 'neutral wrist'], ['Cable Curl', 'steadier load']],
    'Hammer Curl': [['Rope Hammer Curl', 'same grip, steadier load'], ['Cable Curl', 'a different wrist angle']],
    'Back Squat': [['Goblet Squat', 'upright, with nothing on your spine'], ['Leg Press', 'back supported']],
    'Hack Squat': [['Leg Press', 'more hip, less knee travel'], ['Goblet Squat', 'lighter, and depth is up to you']],
    'Leg Press': [['Goblet Squat', 'lighter and upright'], ['Split Squat', 'half the load, one leg at a time']],
    'Romanian Deadlift': [['Lying Leg Curl', 'no load on the low back'], ['Dumbbell B-Stance RDL', 'same hinge, far less weight']],
    'Dumbbell B-Stance RDL': [['Lying Leg Curl', 'no load on the low back'], ['Standing Single-Leg Cable Curl', 'knee bend only']],
    'Standing Single-Leg Cable Curl': [['Seated Leg Curl', 'supported, no balancing'], ['Lying Leg Curl', 'supported, no balancing']],
    'Trap-Bar Deadlift': [['Cable Pull-Through', 'same hinge, light load on the back'], ['Hip Thrust', 'glutes without the hinge']],
    'Hip Thrust': [['Cable Pull-Through', 'nothing resting on your hips'], ['Glute Bridge', 'shorter range']],
    'Standing Calf Raise': [['Seated Calf Raise', 'nothing on your shoulders'], ['Leg-Press Calf Raise', 'back supported']],
    'Leg-Press Calf Raise': [['Seated Calf Raise', 'knees bent and supported'], ['Standing Calf Raise', 'same work, standing']],
    'Dead Bug': [['Bird Dog', 'on hands and knees'], ['Pallof Press', 'standing']],
    'Pallof Press': [['Dead Bug', 'lying down, no cable'], ['Bird Dog', 'on hands and knees']]
  };

  const DEF = { k: 'cfg', prog: {}, limit: 45, days: [1, 2, 4, 6], time: '16:00', cycle: 1, start: {}, ramp1: .8, ramp2: .9, deload: .9, trapLo: 6, trapHi: 8, painAt: 4, stall: 2, bar: 45, trap: 45, plates: [45, 35, 25, 10, 5, 2.5], gap: false, step: {}, ov: {}, lifts: {}, sound: true };

  const lift = (n, st) => LIFT[n] || (st && st.lifts && st.lifts[n]) || { n, step: 5, mg: 'Other', eq: 'st', lo: 8, hi: 12, rest: 90 };
  const stepOf = (n, st) => +(st.step[n] || lift(n, st).step || 5);
  const barOf = (n, st) => { const e = lift(n, st).eq; return e === 'bb' ? +st.bar : e === 'tb' ? +st.trap : 0; };

  /* The day's lifts: the workbook's, or your own version once you edit it */
  const base = (d, st) => (st.prog && st.prog[d]) || DAYS[d].ex.map(r => ({ n: r[0], sets: r[1], lo: r[2], hi: r[3], rest: r[4], pair: r[5] }));

  /* What the plan asks for on a given day */
  function plan(d, w, st) {
    const g = st.gap && w >= 3 && w <= 7 ? GAP[d] || {} : {};
    const rows = base(d, st).map(x => ({ ...x, mg: lift(x.n, st).mg }));
    for (const [n, sets] of g.add || []) { if (rows.some(x => x.n === n)) continue; const l = LIFT[n]; rows.push({ n, sets, lo: l.lo, hi: l.hi, rest: l.rest, pair: '', mg: l.mg, extra: 1 }); }
    return rows.map(x => {
      if (x.n === 'Trap-Bar Deadlift' && w <= 4) { x.lo = +st.trapLo; x.hi = +st.trapHi; }
      Object.assign(x, st.ov[d + ':' + x.n] || {});
      if (g.more && g.more[x.n]) x.sets += g.more[x.n];
      if (w === 8) x.sets = Math.min(2, x.sets);
      return x;
    });
  }
  // 40 seconds under the bar per set, listed rest, 5 minutes to warm up, 3 for ramp-up sets
  // pace: how your real sessions compare with that, once a few are timed
  const work = ex => ex.reduce((a, x) => a + (x.sk ? 0 : x.sets * (40 + x.rest)), 0) / 60;
  const minutes = (ex, pace) => Math.round(work(ex) * (pace || 1) + 8);

  /* Cut a session to a time limit. Small lifts lose a set, then drop out, then the later big lifts lose a set.
     The first two lifts and anything already started are left alone. */
  const SMALL = /Biceps|Triceps|Calves|Core/, small = x => SMALL.test(x.mg) || /Lateral Raise|Face Pull|Reverse Pec/.test(x.n);
  function trim(ex, target, pace) {
    const out = ex.map(x => ({ ...x })), free = x => !x.sk && !done(x).length, fits = () => minutes(out, pace) <= target;
    const cut = x => { x.p = x.p || x.sets; x.sets = 2; };
    if (fits()) return out;
    for (const x of out) if (free(x) && small(x) && x.sets > 2) cut(x);
    for (let i = out.length - 1; i > 1 && !fits(); i--) if (free(out[i]) && small(out[i])) { const q = out[i].pair; out.forEach((x, j) => { if (j === i || (q && x.pair === q && free(x) && small(x))) { x.p = x.p || x.sets; x.sk = true; x.cut = true; } }); }
    for (let i = out.length - 1; i > 1 && !fits(); i--) if (free(out[i]) && out[i].sets > 2) cut(out[i]);
    return out;
  }

  const done = x => x.s.filter(v => v && v.d);
  const e1 = (w, r, rir) => w * (1 + (r + Math.min(5, rir || 0)) / 30);
  const key = s => (s.date || '9999-99-99') + '-' + s.w + '-' + ORD[s.d];

  function entry(s, x, st) {
    const d = done(x), top = Math.max(...d.map(v => v.w));
    return { key: key(s), c: s.c, w: s.w, d: s.d, date: s.date, top, min: Math.min(...d.map(v => v.r)), reps: d.reduce((a, v) => a + v.r, 0),
      vol: d.reduce((a, v) => a + v.r * v.w, 0), rir: x.rir, target: phase(s.w).rir, lo: x.lo, hi: x.hi, sets: x.sets, full: d.length >= x.sets,
      e1: Math.max(...d.map(v => e1(v.w, v.r, x.rir))), pain: s.pain >= st.painAt && (s.pl || []).includes(x.n), hurt: s.pain > 0 && (s.pl || []).includes(x.n), list: d };
  }
  /* Every logged outing of a lift, oldest first. cur: leave this session out, and anything after it */
  function history(all, name, st, cur) {
    const out = [];
    for (const s of all) {
      if (cur && s.w === cur.w && s.d === cur.d && s.c === cur.c) continue;
      if (cur && cur.date && key(s) > key(cur)) continue;
      for (const x of s.ex) if (x.n === name && done(x).length) out.push(entry(s, x, st));
    }
    return out.sort((a, b) => a.c - b.c || (a.key < b.key ? -1 : 1));
  }
  const earned = e => e.full && e.rir != null && e.min >= e.hi && e.rir >= Math.max(1, e.target - 1);

  /* Outings in a row with no more weight and no more reps. A lighter day starts the count again. */
  function stuck(h) {
    let n = 0;
    for (let i = h.length - 1; i > 0; i--) {
      const a = h[i - 1], b = h[i];
      if (b.w === 8 || a.w === 8 || b.top !== a.top || b.reps > a.reps) break;
      n++;
    }
    return n;
  }

  /* The same lift hurt in two of its last three outings */
  const sore = h => h.slice(-3).filter(e => e.hurt).length >= 2;

  /* How the cycle went: each lift's first outing against its last one before the deload */
  function results(all, st) {
    const names = [...new Set(all.flatMap(s => s.ex.map(x => x.n)))];
    return names.map(n => { const h = history(all, n, st).filter(e => e.w < 8); if (h.length < 2) return null; const a = h[0], b = h[h.length - 1]; return { n, from: a.top, to: b.top, gain: b.e1 && a.e1 ? b.e1 / a.e1 - 1 : 0 }; }).filter(Boolean).sort((a, b) => b.gain - a.gain);
  }

  /* The next load for a lift, with the reason in plain words */
  function suggest(x, week, h, st, o) {
    o = o || {};
    const step = stepOf(x.n, st), floor = barOf(x.n, st), last = h[h.length - 1];
    const rnd = v => Math.max(floor, Math.round(v / step) * step), pct = v => Math.round(v * 100) + '%';
    const lighter = v => { const r = rnd(v * .9); return r < v ? r : Math.max(floor, v - step); };
    const aim = `${x.lo} to ${x.hi} reps`;
    if (!last) {
      const s = +st.start[x.n];
      if (!s) return { kind: 'new', load: null, why: `New lift. Pick a light weight you could do for ${x.hi + 5}.`, aim, reps: x.lo };
      const p = week === 1 ? st.ramp1 : week === 8 ? st.deload : st.ramp2;
      return { kind: 'start', load: rnd(s * p), why: `${pct(p)} of last cycle's ${s} lb.`, aim, reps: x.lo };
    }
    const was = last.list.map(v => v.r).join(', ');
    if (week === 8) return { kind: 'deload', load: rnd(last.top * st.deload), why: `Deload: ${pct(1 - st.deload)} lighter than your last ${last.top} lb.`, aim, reps: x.lo };
    if (last.pain) return { kind: 'down', load: lighter(last.top), why: 'You flagged pain on this lift last time, so 10% lighter. If it comes back, swap the lift.', aim, reps: x.lo };
    if (o.today && last.date) {
      const gap = Math.round((new Date(o.today + 'T12:00') - new Date(last.date + 'T12:00')) / 864e5);
      if (gap >= 21) return { kind: 'down', load: lighter(last.top), why: `${gap} days since you last did this. 10% lighter to ease back in.`, aim, reps: x.lo };
      if (gap >= 14) return { kind: 'hold', load: last.top, why: `${gap} days since you last did this. Same weight, no increase the first time back.`, aim, reps: x.lo };
    }
    if (!last.full) return { kind: 'hold', load: last.top, why: 'You left sets out last time. Finish them at this weight first.', aim, reps: x.lo };
    if (last.rir == null) return { kind: 'hold', load: last.top, why: 'No reps-in-reserve logged last time, so repeat the weight.', aim, reps: last.min };
    if (last.rir <= last.target - 3) return { kind: 'down', load: Math.max(floor, last.top - step), why: `You ended with ${last.rir} in reserve when the plan was ${last.target}. One step lighter.`, aim, reps: x.lo };
    if (earned(last)) {
      if (!last.top && last.min < last.hi + 5) return { kind: 'reps', load: 0, why: `Bodyweight for now. Once every set hits ${last.hi + 5}, add ${step} lb.`, aim: `${last.hi} to ${last.hi + 5} reps`, lo: last.hi, hi: last.hi + 5, reps: last.min };
      const jump = last.top ? step / last.top : 0;
      if (jump > .2 && last.min < last.hi + 5) return { kind: 'reps', load: last.top, why: `The next jump, ${step} lb, is ${pct(jump)} of the load. Add reps first: go up once every set hits ${last.hi + 5}.`, aim: `${last.hi} to ${last.hi + 5} reps`, lo: last.hi, hi: last.hi + 5, reps: last.min };
      if (o.ready && o.ready <= 2) return { kind: 'hold', load: last.top, why: `You earned ${last.top + step} lb, but you marked low readiness. Repeat ${last.top} today.`, aim, reps: last.min };
      const two = last.top && last.rir >= last.target + 2 && 2 * step / last.top <= .1;
      return { kind: 'up', load: last.top + step * (two ? 2 : 1), why: two ? `Every set hit ${last.hi} with ${last.rir >= 5 ? '5 or more' : last.rir} in reserve. That was light, so two steps up.` : `Every set hit ${last.hi} last time. One step up.`, aim, reps: x.lo };
    }
    if (stuck(h) >= st.stall) return { kind: 'down', load: lighter(last.top), why: `No more weight or reps in ${stuck(h)} outings. Drop 10% and rebuild, or swap the lift.`, aim, reps: x.lo };
    if (last.min < last.lo) return { kind: 'hold', load: last.top, why: `Last time: ${was}. Get every set to ${last.lo} or more.`, aim, reps: last.lo };
    if (last.min >= last.hi) return { kind: 'hold', load: last.top, why: `You hit ${last.hi} on every set but with only ${last.rir} in reserve. Repeat it cleaner.`, aim, reps: last.min };
    return { kind: 'hold', load: last.top, why: `Last time: ${was}. Every set at ${last.hi} earns the next step.`, aim, reps: last.min };
  }

  /* Plates for one side, biggest first */
  function plates(load, bar, sizes) {
    let left = (load - bar) / 2; const out = [];
    for (const p of [...sizes].sort((a, b) => b - a)) while (left >= p - 1e-9 && out.length < 14) { out.push(p); left -= p; }
    return { out, left: Math.max(0, Math.round(left * 100) / 100) };
  }
  /* Ramp-up sets: bar, then 50%, 70% and 85%, leaving out any that repeat */
  function warmup(load, bar) {
    const out = [[bar, '10']];
    for (const [p, r] of [[.5, '8'], [.7, '5'], [.85, '2 to 3']]) { const w = Math.round(load * p / 5) * 5; if (w > out[out.length - 1][0] && w < load) out.push([w, r]); }
    return load > bar ? out : [];
  }

  root.E = { ALT, base, trim, work, sore, results, DAYS, REG, FB, ORD, TARGET, PHASES, GAP, LIFT, DEF, phase, lift, stepOf, barOf, plan, minutes, done, e1, key, entry, history, earned, stuck, suggest, plates, warmup };
})(typeof window === 'undefined' ? globalThis : window);
