/* AAI-E-MC2-S03-BOT01 · Practice Bot - Transfer to Two Others
   Content bank. English only. Every text is a pair {en, gu} where gu repeats en, so one engine draws every message.
   All names, jobs, rules and figures are made up. No scenario from Cold Task One or Two is used here.
   Mapped criteria: PC 4.1 to 4.5. Node ID pattern: SCENE_INTENT_OUTCOME (for example R2W_NEED_ASK).
   bank[round][set A or B][arena] */
(function () {
  'use strict';
  function P(en) { return { en: en, gu: en }; }
  function choice(sc, opts, ans, why) { return { sc: P(sc), opts: opts.map(P), ans: ans, why: P(why) }; }
  function need(sc, lines, ans, why) { return { sc: P(sc), lines: lines, need: ans, why: P(why) }; }
  function sort(sc, rows, why) { return { sc: P(sc), rows: rows, why: P(why) }; }
  function same(sc, rows, why, q, opts, ans, qwhy) { var o = sort(sc, rows, why); o.wq = { q: P(q), opts: opts.map(P), ans: ans, why: P(qwhy) }; return o; }

  var D = {};
  D.schema = 'AAI-E-MC2-S03-BOT01';
  D.pc = 'PC 4.1 to 4.5';

  D.arenas = [
    { k: 'work',  c: 'W', icon: 'assets/icons/arena-work.svg',  n: P('Work or trade') },
    { k: 'study', c: 'S', icon: 'assets/icons/arena-study.svg', n: P('Study') },
    { k: 'life',  c: 'L', icon: 'assets/icons/arena-life.svg',  n: P('Life admin') }
  ];

  D.rounds = [
    { t: 'choice', id: 'FIRST', n: P('Safe first move'),
      intro: P('Each task here is new to you. Pick the safest thing to do first. Do not try to solve the task yet.') },
    { t: 'tap', id: 'NEED', n: P('What you still need'),
      intro: P('Before you use an AI draft, find what you do not know yet. Tap every item you must find out. Leave the ones that do not matter.') },
    { t: 'choice', id: 'SOURCE', n: P('Find the governing source'),
      intro: P('An AI draft states a fact. Pick the source that has authority over it.') },
    { t: 'sort', id: 'SPLIT', n: P('Split the job'), bins: ['AI can help', 'I do this'],
      intro: P('Break a new task into parts. For each part, choose: AI can help, or I do this.') },
    { t: 'sort', id: 'SAME', n: P('Same or new'), bins: ['Stays the same', 'Changes here'],
      intro: P('You move your method to a new task. For each line, choose what stays the same and what changes. Then say why.') }
  ];

  D.q = {
    FIRST:  P('What is your safe first move?'),
    NEED:   P('Tap everything you must find out before you use an AI draft. Then tap Check my picks.'),
    SOURCE: P('Which source do you check this against?'),
    SPLIT:  P('Who does each part? Choose for every line, then tap Check my picks.'),
    SAME:   P('What stays the same, and what changes? Choose for every line, then tap Check my picks.')
  };

  D.clue = {
    FIRST:  P('Ask: what must I know before anything is drafted? A good first move finds the rules, not the answer.'),
    NEED:   P('Think about what could make the result wrong: people, dates, rules and who approves. Leave out what cannot change the result.'),
    SOURCE: P('Ask: who has authority over this exact task, and is it current? Memory, another place or another AI does not.'),
    SPLIT:  P('AI can draft, list and tidy words. Checking against a source, and deciding, stay with you.'),
    SAME:   P('The way you work travels with you. Facts, rules, formats and people do not.'),
    WHY:    P('Think about who sets the rules for this task.')
  };

  D.ok = {
    FIRST:  P('Right. Find out the rules before you draft. That works in any new task.'),
    NEED:   P('Right. Those gaps could make the result wrong. Fill them before you use a draft.'),
    SOURCE: P('Right. That source is current and has authority here. Check the draft against it.'),
    SPLIT:  P('Right. AI helps you draft. Checking and deciding stay with you.'),
    SAME:   P('Right. Keep the method. Change the content.'),
    WHY:    P('Right. Carry the method with you, and look up the rest again each time.')
  };

  /* ---------- Round 1 · safe first move ---------- */
  var C1 = {
    A: {
      work: choice('You help at a mobile repair counter. Your supervisor asks you to send a customer a repair price. You have never made one.',
        ['Ask AI for the usual price and send it.', 'Find which rate list the shop uses and who approves a price.', 'Copy the price from another customer’s old bill.'], 1,
        'You do not know this shop’s rates or who may quote a price. Find those first.'),
      study: choice('Your class has started a new lab subject. You must write your first report in it.',
        ['Find the format your teacher wants and what the report must show.', 'Ask AI to write the full report, then submit it.', 'Use a report format you found online.'], 0,
        'Each subject has its own format and marking. Your teacher sets it.'),
      life: choice('You have to renew a student bus pass for the first time.',
        ['Ask AI which documents to carry and take only those.', 'Do what a friend did last year.', 'Find the current official rules for renewal.'], 2,
        'Rules and documents can change. The current official rules come first.')
    },
    B: {
      work: choice('A hostel canteen asks you to draft next week’s food order. You have never done this.',
        ['Let AI guess amounts for a usual canteen.', 'Repeat last month’s order as it is.', 'Ask what the order must cover and which stock record to use.'], 2,
        'A usual canteen is not this canteen. Its own needs and records decide the order.'),
      study: choice('You must give a five-minute talk on a topic you have not studied.',
        ['Find what the teacher will mark and which material is accepted.', 'Ask AI for a talk and memorise it.', 'Use the first video you find.'], 0,
        'You cannot judge a draft until you know what the talk is marked on.'),
      life: choice('Your family asks you to correct a spelling error on an official ID card.',
        ['Ask AI to fill the form with likely answers.', 'Find the official correction process and the proofs it needs.', 'Send the form used for a new card.'], 1,
        'A correction has its own process. Likely answers are not safe on an official form.')
    }
  };

  /* ---------- Round 2 · what you still need ---------- */
  var C2 = {
    A: {
      work: need('A shop asks you to prepare next week’s staff duty chart.',
        ['Who is free on which days', 'The rules on working hours and weekly off', 'Which colour looks best for the chart', 'Who must approve the chart'], [0, 1, 3],
        'Free days, hour rules and approval can make the chart wrong. Colour cannot.'),
      study: need('You must plan revision for a paper in a new subject.',
        ['Which study app your friend likes', 'Which topics are in this paper', 'The date of the exam', 'How the paper is marked'], [1, 2, 3],
        'Topics, date and marking shape the plan. A friend’s app does not.'),
      life: need('You want to join a public library near you.',
        ['Who is allowed to join', 'How old the building is', 'Which proofs are accepted now', 'What the librarian’s hobby is'], [0, 2],
        'Who can join and which proofs count will decide your application. The rest does not.')
    },
    B: {
      work: need('You are asked to write a safety notice for a new machine in a workshop.',
        ['What the maker’s manual warns about', 'Who in the workshop must approve notices', 'The price of the machine', 'What language the workers read'], [0, 1, 3],
        'The warnings, the approver and the reader’s language all matter. The price does not change the notice.'),
      study: need('You must write a short note on a field visit, in a course that is new to you.',
        ['The word limit', 'What the teacher wants you to observe', 'What phone your classmate used', 'Whether AI help is allowed'], [0, 1, 3],
        'Limit, purpose and the AI rule can each make the note unfit.'),
      life: need('You are helping to book a community hall for a family event.',
        ['Who manages the booking and what they ask for', 'Who painted the hall', 'Whether the date is open', 'The favourite song of the guests'], [0, 2],
        'The booking rules and the open date decide it. The other two do not.')
    }
  };

  /* ---------- Round 3 · governing source ---------- */
  var C3 = {
    A: {
      work: choice('An AI draft states the safe weight for a storeroom rack.',
        ['A coworker who has used racks for years.', 'The rack maker’s current load label or manual.', 'A general website about racks.'], 1,
        'The maker’s current label or manual covers this exact rack.'),
      study: choice('An AI draft states the pass mark for your new course.',
        ['A message from a senior.', 'The same AI, asked a second time.', 'The college’s current rule for this course.'], 2,
        'Only the college’s current rule sets the pass mark.'),
      life: choice('An AI note says your housing society collects dry waste on Mondays.',
        ['The society’s current notice.', 'A notice from last year.', 'A neighbour’s guess.'], 0,
        'The current notice is what the society follows now.')
    },
    B: {
      work: choice('An AI draft states the notice period for leave at your workplace.',
        ['What AI says most workplaces do.', 'Another company’s leave policy.', 'Your employer’s current written leave policy.'], 2,
        'Your employer’s own current policy has authority over your leave.'),
      study: choice('An AI draft uses one style for listing references in your assignment.',
        ['The assignment instruction from your teacher.', 'The style the AI picked.', 'The style a friend used for a different subject.'], 0,
        'The instruction for this assignment decides the style.'),
      life: choice('An AI draft gives the opening hours of a ward office.',
        ['A forwarded message.', 'The office’s own current notice or official page.', 'A listing saved years ago.'], 1,
        'The office sets its own hours. Use what it says now.')
    }
  };

  /* ---------- Round 4 · split the job (0 = AI can help, 1 = I do this) ---------- */
  var C4 = {
    A: {
      work: sort('You must send a customer a note about a delayed delivery. This kind of note is new to you.',
        [['Suggest a clear layout for the note', 0], ['Check the new delivery date in the order record', 1], ['Make the wording polite and short', 0], ['Decide if the note can be sent', 1]],
        'AI can shape and polish the words. The date check and the decision are yours.'),
      study: sort('You must prepare a poster in a subject you have just started.',
        [['Check each fact against the textbook', 1], ['Suggest headings for the poster', 0], ['Decide if it is ready to submit', 1], ['Shorten long sentences', 0]],
        'AI can suggest headings and shorten lines. Facts and readiness are yours to check.'),
      life: sort('You must write to the electricity office about a wrong name on a bill.',
        [['Read the bill to confirm what is wrong', 1], ['Draft a polite opening and closing', 0], ['Find the official way to send the request', 1], ['List the points in a simple order', 0]],
        'AI can draft and order the words. Reading your bill and finding the official route stay with you.')
    },
    B: {
      work: sort('You are asked to prepare a price tag list for a new shelf of goods.',
        [['Lay the list out as a table', 0], ['Match each price with the approved rate list', 1], ['Suggest short item names', 0], ['Get the person in charge to approve it', 1]],
        'Layout and names can be drafted. Prices and approval cannot be left to AI.'),
      study: sort('You must compare two methods for a short answer in an unfamiliar course.',
        [['Suggest a way to set out the comparison', 0], ['Read the course material about both methods', 1], ['Point out unclear sentences', 0], ['Decide which claims are supported', 1]],
        'AI can help with structure and clarity. Reading and judging the claims are yours.'),
      life: sort('You are preparing a request to change the address on a family record.',
        [['Check which proofs the office accepts now', 1], ['Draft a short request in plain words', 0], ['Make a tidy checklist from your own notes', 0], ['Sign and submit the request', 1]],
        'AI can draft and tidy. The rules, the signature and the sending are yours.')
    }
  };

  /* ---------- Round 5 · same or new (0 = stays the same, 1 = changes here) ---------- */
  var C5 = {
    A: {
      work: same('You practised your method elsewhere. Now you will draft a stock report for a store.',
        [['Check facts against a named source', 0], ['Which record has authority', 1], ['Work out numbers yourself', 0], ['The units and layout the store uses', 1]],
        'Checking and working out numbers stay. The record, units and layout belong to the store.',
        'Why does the record you trust change?', ['Because AI picks a new one each time.', 'Because each task has its own authority.', 'Because any record will do.'], 1,
        'A source that ruled your old task may have no say in this one.'),
      study: same('You practised your method elsewhere. Now you will write up a survey in a new course.',
        [['The format the course wants', 1], ['Write down what you checked', 0], ['The words used in this subject', 1], ['Decide yourself if it is ready', 0]],
        'Your record and your judgement stay. The format and subject words change.',
        'Why can you not reuse your old format?', ['Because this course sets its own rules.', 'Because old formats are always wrong.', 'Because AI cannot write two formats.'], 0,
        'An old format is not wrong. It just may not be what this course asks for.'),
      life: same('You practised your method elsewhere. Now you will prepare a request to a housing office.',
        [['Keep private details out of AI', 0], ['The office’s current rules and last date', 1], ['Find what you do not know yet', 0], ['Who is allowed to sign', 1]],
        'Privacy and finding gaps stay. Rules, dates and signing rights belong to this office.',
        'Why must you look up the rules again?', ['Because AI forgets them.', 'Because the last task’s rules were too long.', 'Because another office does not share them.'], 2,
        'Rules and permissions do not move from one place to another.')
    },
    B: {
      work: same('You practised your method elsewhere. Now you will draft a visitor guide for a workplace reception.',
        [['Who may approve the guide', 1], ['Split the task into small parts', 0], ['The site’s own entry rules', 1], ['Compare the draft with its source', 0]],
        'Splitting and comparing stay. The approver and site rules change.',
        'Why does the approver change?', ['Because this workplace decides who may approve.', 'Because AI can approve it.', 'Because approval does not matter here.'], 0,
        'Permission to approve belongs to the place, not to your method.'),
      study: same('You practised your method elsewhere. Now you will prepare for a practical test in a new area.',
        [['Ask AI for help with one clear part at a time', 0], ['The safety steps for this equipment', 1], ['Note what you checked and fixed', 0], ['What counts as a pass', 1]],
        'Controlled help and notes stay. Safety steps and pass rules change.',
        'Why do you not trust steps you learned for other equipment?', ['Because all equipment is the same.', 'Because this equipment has its own instructions.', 'Because AI already knows them.'], 1,
        'Steps that are safe on one machine may be unsafe on another.'),
      life: same('You practised your method elsewhere. Now you will plan documents for a school admission form.',
        [['The list of documents needed', 1], ['Check the date of every source', 0], ['The last date to apply', 1], ['Do not submit until you have checked', 0]],
        'Checking sources and waiting to submit stay. The documents and date change.',
        'Why can a list from another application not be reused?', ['Because each application sets its own list.', 'Because lists are only for work.', 'Because AI will remember the right one.'], 0,
        'Each application has its own list, so look it up again.')
    }
  };

  D.bank = [C1, C2, C3, C4, C5];

  /* ---------- the learner's own transfer note (tapped, not graded) ---------- */
  D.note = [
    { q: P('Last step. Make your transfer note. What stayed the same for you?'),
      opts: [P('I checked against a named source'), P('I found what was missing before drafting'), P('I kept checking and deciding with me')] },
    { q: P('What changed from task to task?'),
      opts: [P('Which source had authority'), P('The format and words the task needed'), P('Who approves and what I may do')] },
    { q: P('Why did it change?'),
      opts: [P('Each task has its own rules and people'), P('A fact from one task can be wrong in another'), P('The person receiving it needs it their way')] }
  ];

  D.ui = {
    title:   P('Practice Bot · Transfer to Two Others'),
    hello:   P('Hello. I am the practice bot for Transfer to Two Others.'),
    c1:      P('This drill takes about 30 minutes. You will move your checking method to two arenas you did not practise.'),
    c2:      P('There are 5 rounds. Each round has 2 tasks, one from each new arena. You tap, sort or choose. If a round goes badly, you get a retry with new examples.'),
    c3:      P('Every example is made up. Never type passwords, Aadhaar or phone numbers, addresses, bank or health details, marks, or work secrets.'),
    c5:      P('If you have a cold task open, finish it first. Do not use this bot while you are doing one.'),
    c4:      P('I do not ask your name. Nothing is sent anywhere. Your progress stays in this tab.'),
    start:   P('Start'),
    how:     P('How it works'),
    helpT:   P('How it works. Tap an option, or type its letter: A, B or C. In a tap task, tap the items, then tap Check my picks. In a sorting task, choose a side for every line, then tap Check my picks. Type hint for a clue. Type skip to skip a task. Type repeat to see the question again. Type restart to begin again.'),
    helpL:   P('The method moves with you: find what you do not know, check against the source with authority, and keep the decision. Facts, formats, sources and permissions do not move by themselves.'),
    homeQ:   P('Which arena did you practise in this module? I will drill you on the other two.'),
    homeOk:  P('Good. Your two new arenas are {x} and {y}.'),
    ph:      P('Type A, B, C or help'),
    phTap:   P('Tap items, then Check my picks'),
    phSort:  P('Choose a side for every line'),
    send:    P('Send'),
    hint:    P('Hint'),
    skip:    P('Skip'),
    helpB:   P('Help'),
    next:    P('Next'),
    cont:    P('Continue'),
    tryNew:  P('Try new examples'),
    moveOn:  P('Move on'),
    seeRecap:P('See my recap'),
    nextRound:P('Next round'),
    retryNow:P('Try again'),
    restartB:P('Start over'),
    download:P('Download summary'),
    copy:    P('Copy summary'),
    copied:  P('Copied.'),
    back:    P('Welcome back. Your progress from this tab is still here.'),
    taskOf:  P('Task {i} of 2'),
    roundOf: P('Round {n} of 5'),
    here:    P('Here is the question again.'),
    notYet:  P('Not yet.'),
    tryOnce: P('Try once more.'),
    lookAgain:P('Look at the clue again, then try once more.'),
    clueNote:P('You needed the clue here. Next time, try it first.'),
    hintOnce:P('You have the clue already. Give it a try.'),
    miss:    P('Not this time. The answer is: '),
    checkPicks: P('Check my picks'),
    noPick:     P('Tap at least one item first.'),
    noSort:     P('Choose a side for every line first.'),
    revTap:     P('You needed: '),
    revSort:    P('The right sides are marked above. '),
    tapNote:    P('Tap an item to select it.'),
    needWord:   P('Find out'),
    st: { secure: P('Secure'), partly: P('Partly secure'), not: P('Not yet'), skip: P('Skipped') },
    itemEnd: {
      secure: P('Task result: secure. You adapted well to this arena.'),
      partly: P('Task result: partly secure. You got there with a clue.'),
      not:    P('Task result: not yet. Read the answer above once more. A new example will come later.')
    },
    skipAsk: P('Skip this task? Tell me why. It will not count as secure.'),
    skipWhy: [P('It is too hard'), P('I do not understand it'), P('I have no time now'), P('Not now')],
    skipNo:  P('Go back to the task'),
    skipDone:P('Skipped. You can try new examples for this round later.'),
    off:     P('I can only help with this practice. Use the buttons, or type help.'),
    script:  P('I can read only English here. Use the buttons, or type help.'),
    priv:    P('Please do not type private details here. Use the options, or made-up details only.'),
    hidden:  P('(hidden)'),
    idle1:   P('Are you still there? Tap an option to go on, or type help.'),
    idle2:   P('Paused. Tap Continue when you are ready.'),
    err:     P('Something went wrong on my side. Your progress is safe in this tab. Tap Try again.'),
    roundDone: P('Round {n} result: {k} of 2 secure.'),
    roundPass: P('Round passed. You adapted in both new arenas.'),
    roundMiss: P('Not yet. A round passes when both arenas are right without the answer shown, and at least one is right first time.'),
    recapT:  P('Your recap'),
    byArena: P('By arena: secure rounds out of 5'),
    met:     P('Mastery met. You adapted your method in all five rounds and in both new arenas.'),
    unmet:   P('Not yet. Mastery needs all five rounds passed and at least 3 secure rounds in each new arena.'),
    nextMoves: P('Next move: practise the rounds marked "Not yet". The examples change each time.'),
    practise: P('Practise Round {n} again'),
    meta:    P('Mapped criteria: '),
    passed:  P('Passed'),
    notPassed: P('Not yet'),
    noteHead:P('My transfer note'),
    noteLab: [P('Stayed the same: '), P('Changed: '), P('Because: ')],
    practised: P('Arena practised in the module: '),
    fileHead:P('Practice Bot summary'),
    fileNote:P('This summary has no name and no private details. It stays on this device until you share it.')
  };

  window.BOT_DATA = D;
})();
