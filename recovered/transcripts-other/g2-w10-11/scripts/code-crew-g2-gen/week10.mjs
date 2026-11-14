// Week 10: "The Bug-Hunt Method". Kids learn a four-step method for finding
// a bug and practice it on Rocket's practice programs (never the auto-pilot;
// that hunt is Week 11):
//
//   1. keep a logbook (every box, after every line),
//   2. run part of the program (Nova stops after any line you pick),
//   3. check each box against the plan (not just the one you expect),
//   4. find the first wrong line (the first logbook row that does not match;
//      later wrong rows are echoes of that one bug).
//
// Day arc: Mon the method + step 1 (a two-box logbook), Tue step 2 (run part,
// stop and peek, split the program in half), Wed step 3 (check each box; a
// number that lands in the wrong box), Thu step 4 (first wrong line, plus
// running one job on its own), Fri two free builds you logbook yourself, Sat
// an offline Crew Quest with two paper boxes and a grown-up robot.
//
// Cast (Character Bible canon): Rocket introduces each challenge (and writes
// the practice programs, fast as ever), Raven asks what-do-you-notice and
// investigates, Nova (the AI drone-bird) runs lines exactly as written, keeps
// the boxes and the logbook, and gives HINTS, never answers. Every found bug
// is a great discovery. Try-again lines point at where to look.
//
// Program-line conventions (PLAN.md): a repeat line runs the ONE line under
// it (as in G1); a check is the `if` line then the `then` line, with an
// optional `otherwise` line; a job listing starts with `job name:` and every
// line under it belongs to the job, so jobs are shown in their own listing.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, programScene, day, week,
  BOX, SAY, FLY, twoBoxScene, traceScene,
} from './blocks.mjs';
import {
  METHOD_CARD, BUG_CARD, RANGE_CARD, RIGHT_CARD, WRONG_CARD, LATER_CARD, HERE_CARD,
  methodScene, partScene, highlightScene, traceScene2, planTraceScene,
} from './art-w10.mjs';

// ---------------------------------------------------------------------------
// Card helpers (as Week 1, plus a start number for programs shown mid-way)
// ---------------------------------------------------------------------------
const isKeyword = (l) => /^(repeat|if|then|otherwise|job)\b/.test(l);
const progCards = (id, lines, start = 1) =>
  lines.map((l, i) => ({
    id: `${id}-l${start + i}`,
    label: l,
    image: art(isKeyword(l) ? KEYWORD(l, start + i) : LINE(l, start + i), 'card'),
  }));
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const lineChoice = (id, text, correct = false, num) => ({
  id, label: text, is_correct: correct, image: art(isKeyword(text) ? KEYWORD(text, num) : LINE(text, num), 'card'),
});
const METHOD_LABELS = { logbook: 'keep a logbook', part: 'run part', boxes: 'check each box', first: 'find first wrong line' };
const methodChoice = (id, kind, correct = false) => ({
  id, label: METHOD_LABELS[kind], is_correct: correct, image: art(METHOD_CARD(kind), 'card'),
});
const laterChoice = (id, correct = false) => ({ id, label: 'bug is later', is_correct: correct, image: art(LATER_CARD, 'card') });
const hereChoice = (id, correct = false) => ({ id, label: 'bug is here', is_correct: correct, image: art(HERE_CARD, 'card') });
const seqCard = (id, text, slot) => ({
  id, label: text, image: art(isKeyword(text) ? KEYWORD(text) : LINE(text), 'card'),
  ...(Array.isArray(slot) ? { acceptable_slots: slot } : { correct_slot: slot }),
});
// A logbook with numbered rows but no line text: the kid rebuilds the lines.
const blankRows = (n) => Array.from({ length: n }, () => '');

// ---------------------------------------------------------------------------
// Monday: the four-step method + step 1, a logbook with two boxes.
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set speed to 2', 'set fuel to 5', 'change speed by 1', 'lower fuel by 1', 'say speed'];
const PROGRAM_MON_CHECK = ['set height to 4', 'set steps to 0', 'change steps by 1', 'lower height by 1', 'change steps by 1', 'say height'];

const monday = day({
  week: 10,
  label: 'Monday',
  title: 'The bug-hunt method',
  minutes: 15,
  blocks: [
    h1({
      text: 'The bug-hunt method!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome back, Code Crew! Rocket here, and I have an idea! Last week you read programs ten lines long. This week you learn how real coders hunt a bug, step by step. Raven is ready, Nova is ready, and the auto-pilot hunt is getting close. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Last week you read programs ten lines long.',
        'Now the crew is almost ready for the big hunt.',
        'But Raven says a good hunter needs a method.',
        'A method is steps you follow every time.',
        'This week you practice on ships in the hangar.',
        'Next week, you use it on the auto-pilot.',
        'Nova has four steps ready. Let us learn them!',
      ],
      audio:
        'Last week you read programs ten lines long. Now the crew is almost ready for the big hunt. But Raven says a good hunter needs a method. A method is steps you follow every time. This week you practice on ships in the hangar. Next week, you use it on the auto-pilot. Nova has four steps ready. Let us learn them!',
    }),
    // Warm-up: review Week 9 (read longer programs mixing boxes, loops, checks).
    pickNext({
      title: 'Warm-up: read and predict',
      instructions: ['Read each program, top to bottom.', 'Tap what happens.'],
      prompt:
        'Warm-up time! Last week you read long programs with boxes, repeats, and checks. Three quick rounds to wake up your reading power.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 3 times: change steps by 1. Then say steps. What does Nova say?',
          correct_audio: 'Yes! The repeat runs the change line three times: 1, 2, 3. Nova says 3. Your loop power still works!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Count how many times the line under the repeat runs.',
          shown_steps: progCards('mw1', ['set steps to 0', 'repeat 3 times:', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('mw1-1', '1'),
            sayChoice('mw1-3', '3', true),
            sayChoice('mw1-4', '4'),
          ],
        },
        {
          round_audio: 'Round two. Set height to 5. If height over 3, then land. Otherwise say safe. What does Nova do?',
          correct_audio: 'Yes! 5 is over 3, so the check is true, and Nova runs the then line: land. Check power, still charged!',
          try_again_audio: 'Good try! Nova beeps: here is a hint. Is 5 over 3? True checks run the then line.',
          shown_steps: progCards('mw2', ['set height to 5', 'if height over 3', 'then land', 'otherwise say safe']),
          choices: [
            lineChoice('mw2-land', 'land', true),
            sayChoice('mw2-safe', 'safe'),
            lineChoice('mw2-right', 'move right'),
          ],
        },
        {
          round_audio: 'Round three. Set fuel to 6. Lower fuel by 2. Change fuel by 1. Say fuel. What does Nova say?',
          correct_audio: 'Yes! 6, then 4, then 5. Nova says 5. You tracked the box all the way down and back up!',
          try_again_audio: 'So close! Nova beeps: lower takes away, change adds. Follow the fuel box one line at a time.',
          shown_steps: progCards('mw3', ['set fuel to 6', 'lower fuel by 2', 'change fuel by 1', 'say fuel']),
          choices: [
            sayChoice('mw3-5', '5', true),
            sayChoice('mw3-3', '3'),
            sayChoice('mw3-9', '9'),
          ],
        },
      ],
    }),
    h2({
      text: 'Four steps to catch a bug',
      image: art(methodScene(), 'scene'),
      image_alt: 'The four steps of the bug-hunt method on Nova’s hologram',
      audio:
        'Nova projects a hologram with four steps. Step one: keep a logbook. Step two: run part of the program. Step three: check each box. Step four: find the first wrong line. Nova beeps: let’s debug together! This week we learn one step each day.',
    }),
    body({
      paragraphs: [
        'Step 1. Keep a logbook.',
        'Step 2. Run part of the program.',
        'Step 3. Check each box.',
        'Step 4. Find the first wrong line.',
      ],
      audio:
        'Step 1. Keep a logbook. Step 2. Run part of the program. Step 3. Check each box. Step 4. Find the first wrong line. Say them with me, and tap your fingers: one, two, three, four!',
    }),
    h2({
      text: 'Step 1: keep a logbook',
      image: art(traceScene2(PROGRAM_MON, [
        { name: 'speed', values: ['2', '2', '3', '3', '3'] },
        { name: 'fuel', values: ['', '5', '5', '4', '4'] },
      ], { label: 'A logbook with two columns: speed and fuel after each line' }), 'scene'),
      image_alt: 'A logbook with a speed column and a fuel column',
      audio:
        'Here is a logbook with two boxes. Each row is one line of the program. In each row, Nova writes what every box holds after that line runs. Speed gets its own column, and fuel gets its own column. Look closely: when a line changes speed, the fuel column stays the same.',
    }),
    body({
      paragraphs: [
        'A logbook has a row for each line.',
        'Write what each box holds after that line.',
        'Two boxes? Use two columns!',
      ],
      audio:
        'A logbook has a row for each line. In each row, write what each box holds after that line runs. Two boxes? Use two columns, one for each name tag!',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read this practice program with me. Line one: set speed to 2. Line two: set fuel to 5. Line three: change speed by 1. Line four: lower fuel by 1. Line five: say speed. Keep a logbook in your head, one row for each line.',
    }),
    body({
      paragraphs: [
        'Line 3 changes speed. Fuel stays 5.',
        'Line 4 lowers fuel. Speed stays 3.',
        'A line only changes the box it names.',
      ],
      audio:
        'Line three changes speed, from 2 to 3. Fuel stays 5. Line four lowers fuel, from 5 to 4. Speed stays 3. A line only changes the box it names. That is why a logbook is so useful!',
    }),
    pickNext({
      title: 'Fill in the logbook',
      instructions: ['Keep a logbook in your head.', 'Tap what the box holds.'],
      prompt:
        'Your turn to be the logbook keeper! Read the lines, track every box, and tap what the box holds.',
      rounds: [
        {
          round_audio: 'Round one. Set speed to 2. Set fuel to 5. Change speed by 1. After line three, what does the speed box hold?',
          correct_audio: 'Yes! Speed started at 2, and line three added 1. Speed holds 3. The fuel box did not trick you!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Only look at the lines that name speed.',
          shown_steps: progCards('mm1', ['set speed to 2', 'set fuel to 5', 'change speed by 1']),
          choices: [
            boxChoice('mm1-2', 'speed', 2),
            boxChoice('mm1-3', 'speed', 3, true),
            boxChoice('mm1-5', 'speed', 5),
          ],
        },
        {
          round_audio: 'Round two. The same program, one line longer. Lower fuel by 1. After line four, what does the fuel box hold?',
          correct_audio: 'Yes! Fuel was 5, and line four took away 1. Fuel holds 4. Great logbook keeping!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: find the lines that name fuel. What did each one do?',
          shown_steps: progCards('mm2', ['set speed to 2', 'set fuel to 5', 'change speed by 1', 'lower fuel by 1']),
          choices: [
            boxChoice('mm2-5', 'fuel', 5),
            boxChoice('mm2-4', 'fuel', 4, true),
            boxChoice('mm2-3', 'fuel', 3),
          ],
        },
        {
          round_audio: 'Round three, new boxes! Set count to 5. Set steps to 1. Lower count by 2. Change steps by 1. Say count. What does Nova say?',
          correct_audio: 'Yes! Count went 5, then 3. Steps went 1, then 2. Nova says count, so Nova says 3. Two columns, no mix-ups!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: which box does the say line name? Track only that column.',
          shown_steps: progCards('mm3', ['set count to 5', 'set steps to 1', 'lower count by 2', 'change steps by 1', 'say count']),
          choices: [
            sayChoice('mm3-3', '3', true),
            sayChoice('mm3-2', '2'),
            sayChoice('mm3-5', '5'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now put the method in order.',
        'Which step comes first?',
      ],
      audio:
        'Now put the whole bug-hunt method in order. Picture Nova’s hologram. Which step comes first, and which step finds the bug at the very end?',
    }),
    pickSequence({
      title: 'Put the method in order',
      instructions: ['Read each step card.', 'Put the four steps in order.'],
      prompt:
        'Builder time! Put the four steps of the bug-hunt method in order, from step 1 to step 4.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? You cannot check a box before you write it down.',
      correct:
        'You did it! Keep a logbook, run part of the program, check each box, and find the first wrong line. That is the bug-hunt method!',
      slot_labels: ['step 1', 'step 2', 'step 3', 'step 4'],
      cards: [
        { id: 'ms-log', label: METHOD_LABELS.logbook, image: art(METHOD_CARD('logbook'), 'card'), correct_slot: 0 },
        { id: 'ms-part', label: METHOD_LABELS.part, image: art(METHOD_CARD('part'), 'card'), correct_slot: 1 },
        { id: 'ms-boxes', label: METHOD_LABELS.boxes, image: art(METHOD_CARD('boxes'), 'card'), correct_slot: 2 },
        { id: 'ms-first', label: METHOD_LABELS.first, image: art(METHOD_CARD('first'), 'card'), correct_slot: 3 },
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks at the logbook and asks: what do you notice? Every row tells you exactly what the boxes hold. So if a row has a number that looks wrong, that row is a clue. Raven says: there is always another clue, and a logbook shows you where to look.',
    }),
    body({
      paragraphs: [
        'Every row shows what the boxes hold.',
        'A wrong number in a row is a clue.',
      ],
      audio:
        'Every row shows what the boxes hold. A wrong number in a row is a clue. Let us check a logbook for wrong numbers right now.',
    }),
    // Challenge: check a two-box logbook row by row.
    code({
      lines: PROGRAM_MON_CHECK,
      audio:
        'Logbook check! Here is a six-line program. Set height to 4. Set steps to 0. Change steps by 1. Lower height by 1. Change steps by 1. Say height. Track both boxes, height and steps, after every line.',
    }),
    table({
      audio:
        'Nova wrote a logbook for this program, but some rows might be wrong. For each row, are both numbers right? Tap T for true or F for false.',
      headers: ['after', 'height', 'steps', 'true?'],
      rows: [
        ['line 2', '4', '0', '____'],
        ['line 3', '5', '1', '____'],
        ['line 4', '3', '1', '____'],
        ['line 5', '3', '1', '____'],
      ],
      answers: [
        ['line 2', '4', '0', 'T'],
        ['line 3', '5', '1', 'F'],
        ['line 4', '3', '1', 'T'],
        ['line 5', '3', '1', 'F'],
      ],
      hint: 'A line only changes the box it names.',
    }),
    h1({
      text: 'Logbook power, Crew!',
      accent: 'AMBER',
      audio:
        'Code Crew, you learned the four steps of the bug-hunt method, and you kept a logbook with two boxes! Nova says: great discovery! Tomorrow we learn step two, and Nova stops a program right in the middle. Blast off!',
    }),
    body({
      paragraphs: [
        'The method has four steps.',
        'Step 1 is keep a logbook.',
        'Each box gets its own column.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: the bug-hunt method has four steps. Step one is keep a logbook, and each box gets its own column. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: step 2, run part of the program. Stop, peek, and split the program
// in half: right boxes mean the bug is later, wrong boxes mean it is in the
// part you ran.
// ---------------------------------------------------------------------------
// Rocket's plan: speed goes 2, 3, 4, 6 and Nova says 6. Line 3 is the bug
// (it should be `change speed by 1`), so Nova says 8.
const PROGRAM_TUE = [
  'set speed to 2', 'set fuel to 5', 'change speed by 3', 'lower fuel by 2',
  'change speed by 1', 'lower fuel by 1', 'change speed by 2', 'say speed',
];
// Plan: count goes 1, 2, 3, 4 and Nova says 4. Line 6 is the bug (it should be
// `change count by 1`), so Nova says 2.
const PROGRAM_TUE_B = [
  'set count to 1', 'set steps to 0', 'change count by 1', 'change steps by 1',
  'change count by 1', 'lower count by 1', 'change steps by 1', 'say count',
];

const tuesday = day({
  week: 10,
  label: 'Tuesday',
  title: 'Run part of the program',
  minutes: 15,
  blocks: [
    h1({
      text: 'Run part of the program',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here. I wrote a long practice program super fast, and it does not work. Oops! We can improve it. Today you learn step two of the bug-hunt method. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket wrote a long practice program very fast.',
        'Nova should say 6, but Nova says 8.',
        'Eight lines is a lot to check at once.',
        'Raven has an idea. Run just part of it!',
        'Nova can stop after any line you pick.',
        'Then you peek in the boxes.',
      ],
      audio:
        'Rocket wrote a long practice program very fast. Nova should say 6, but Nova says 8. Eight lines is a lot to check at once. Raven has an idea. Run just part of it! Nova can stop after any line you pick. Then you peek in the boxes.',
    }),
    // Warm-up: review Monday (the method order, a two-box logbook).
    pickNext({
      title: 'Warm-up: the method',
      instructions: ['Read each round.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you learned the four steps and kept a two-box logbook. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. A bug is hiding. What is step one of the bug-hunt method?',
          correct_audio: 'Yes! Step one is keep a logbook. You write down every box before you check anything. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: think about Nova’s hologram. What do you need before you can check a box?',
          shown_steps: [{ id: 'tw1-bug', label: 'a bug is hiding', image: art(BUG_CARD, 'card') }],
          choices: [
            methodChoice('tw1-first', 'first'),
            methodChoice('tw1-log', 'logbook', true),
            methodChoice('tw1-part', 'part'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set speed to 3. Set fuel to 6. Lower fuel by 1. Say speed. What does Nova say?',
          correct_audio: 'Yes! Lowering fuel does not touch speed. Speed still holds 3, so Nova says 3. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: which box does the say line name? Did any line change that box?',
          shown_steps: progCards('tw2', ['set speed to 3', 'set fuel to 6', 'lower fuel by 1', 'say speed']),
          choices: [
            sayChoice('tw2-3', '3', true),
            sayChoice('tw2-5', '5'),
            sayChoice('tw2-2', '2'),
          ],
        },
      ],
    }),
    h2({
      text: 'Nova can stop early',
      image: art(partScene(PROGRAM_TUE, 4, { label: 'Nova runs lines 1 to 4 and stops at the red bar' }), 'scene'),
      image_alt: 'Nova runs lines 1 to 4 and stops at the red bar',
      audio:
        'Look at the red bar. Nova runs lines one to four, then stops right at the bar. The grey lines have not run yet. Now Nova holds up the boxes, so you can peek inside and check them.',
    }),
    body({
      paragraphs: [
        'Nova runs lines 1 to 4.',
        'Then Nova stops and shows the boxes.',
        'You check them against the plan.',
      ],
      audio:
        'Nova runs lines 1 to 4. Then Nova stops and shows the boxes. You check them against the plan. That is step two: run part of the program.',
    }),
    h2({
      text: 'Is the bug before or after?',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Here is the big idea. If the boxes are right at the stop, every line before the stop did its job. So the bug must be later. If the boxes are wrong at the stop, the bug is in the part you just ran. One stop cuts the hunt in half!',
    }),
    body({
      paragraphs: [
        'Boxes right? The bug is later.',
        'Boxes wrong? The bug is in that part.',
      ],
      audio:
        'Boxes right? The bug is later. Boxes wrong? The bug is in the part you ran. One stop cuts the hunt in half!',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Here is Rocket’s eight-line practice program. Rocket’s plan: speed goes 2, then 3, then 4, then 6, and Nova says 6. But Nova says 8. Read every line with me, then we will stop Nova in the middle.',
    }),
    body({
      paragraphs: [
        'The plan says speed is 3 after line 4.',
        'Run lines 1 to 4. What do you see?',
      ],
      audio:
        'The plan says speed should be 3 after line 4. Let us run lines 1 to 4, stop, and peek. What do you see?',
    }),
    pickNext({
      title: 'Stop and peek',
      instructions: ['Nova stops where the round says.', 'Tap the answer.'],
      prompt:
        'Your turn! Nova will stop partway through Rocket’s program. Peek in the boxes, compare them with the plan, and tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Nova runs lines one to four and stops. What does the speed box hold?',
          correct_audio: 'Yes! Speed started at 2 and line three added 3. Speed holds 5 at the stop.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Only lines one and three name speed.',
          shown_steps: progCards('tm1', PROGRAM_TUE.slice(0, 4)),
          choices: [
            boxChoice('tm1-3', 'speed', 3),
            boxChoice('tm1-5', 'speed', 5, true),
            boxChoice('tm1-8', 'speed', 8),
          ],
        },
        {
          round_audio: 'Round two. The plan says speed is 3 at the stop. Nova found 5. So where is the bug?',
          correct_audio: 'Yes! The boxes are already wrong at the stop, so the bug is in lines one to four. We never have to check lines five to eight. Great discovery!',
          try_again_audio: 'Good try! Nova beeps: boxes right means the bug is later. Are the boxes right at this stop?',
          shown_steps: progCards('tm2', PROGRAM_TUE.slice(0, 4)),
          choices: [
            { id: 'tm2-a', label: 'lines 1 to 4', is_correct: true, image: art(RANGE_CARD(1, 4, 8), 'card') },
            { id: 'tm2-b', label: 'lines 5 to 8', is_correct: false, image: art(RANGE_CARD(5, 8, 8), 'card') },
          ],
        },
        {
          round_audio: 'Round three. Nova runs again and stops after line two. Speed is 2 and fuel is 5, just like the plan. So which line is the bug?',
          correct_audio: 'Great discovery! Lines one and two were right, so the bug is line three or four. Line four only touches fuel. Line three put 3 in speed, but the plan needed 1. Bug found!',
          try_again_audio: 'So close! Nova beeps: the bug is after line two and before the first stop. Which of those lines touches speed?',
          shown_steps: progCards('tm3', PROGRAM_TUE.slice(0, 4)),
          choices: [
            lineChoice('tm3-l4', 'lower fuel by 2', false, 4),
            lineChoice('tm3-l3', 'change speed by 3', true, 3),
            lineChoice('tm3-l2', 'set fuel to 5', false, 2),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now fix the first part.',
        'Nova shows the logbook the plan wants.',
        'Build the lines that match it.',
      ],
      audio:
        'Now fix the first part of Rocket’s program. Nova shows the logbook the plan wants, with speed and fuel after every line. Build the four lines that make exactly that logbook.',
    }),
    pickSequence({
      title: 'Build it from the logbook',
      instructions: ['Read the logbook rows.', 'Build lines that match each row.'],
      prompt:
        'Builder time! The picture shows the logbook Rocket wants: speed and fuel after each line. Put the four cards in order so every row matches.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? In row one, fuel is still empty. Which card fills only speed?',
      correct:
        'You built it! Speed 2, fuel 5, speed 3, fuel 3. Every row matches the plan, so this part has no bug. Rocket says: we improved it!',
      scene: art(traceScene2(blankRows(4), [
        { name: 'speed', values: ['2', '2', '3', '3'] },
        { name: 'fuel', values: ['', '5', '5', '3'] },
      ], { label: 'The logbook Rocket wants: speed 2, 2, 3, 3 and fuel empty, 5, 5, 3' }), 'scene'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('tb-sp', 'set speed to 2', 0),
        seqCard('tb-fu', 'set fuel to 5', 1),
        seqCard('tb-ch', 'change speed by 1', 2),
        seqCard('tb-lo', 'lower fuel by 2', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? We found the bug with just two stops, and we never had to check lines five to eight at all. Stopping in the middle saved a lot of work. Raven says: look closely at the part that went wrong.',
    }),
    body({
      paragraphs: [
        'Two stops found the bug.',
        'We never checked lines 5 to 8!',
      ],
      audio:
        'Two stops found the bug. We never had to check lines 5 to 8. Running part of the program saves a lot of work.',
    }),
    // Challenge: a new program, and a stop where the boxes are RIGHT.
    code({
      lines: PROGRAM_TUE_B,
      audio:
        'A new practice program for super hunters. The plan: count goes 1, 2, 3, 4, and Nova says 4. But Nova says 2. Read all eight lines. Watch the count box and the steps box.',
    }),
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Stop where the round says.', 'Tap the answer.'],
      prompt:
        'Raven has two tricky stops for super hunters. The plan: count goes 1, 2, 3, 4. Stop, peek, and decide.',
      rounds: [
        {
          round_audio: 'Tricky one! Nova stops after line four. The plan says count is 2 and steps is 1. Nova shows count 2 and steps 1. Where is the bug?',
          correct_audio: 'Yes! The boxes match the plan, so lines one to four did their job. The bug must be later. Sharp thinking!',
          try_again_audio: 'So sneaky! Nova beeps: compare each box with the plan. Do they match?',
          shown_steps: progCards('tk1', PROGRAM_TUE_B.slice(0, 4)),
          choices: [
            hereChoice('tk1-here'),
            laterChoice('tk1-later', true),
          ],
        },
        {
          round_audio: 'Tricky two! Now Nova stops after line six. The plan says count is 4. Nova shows count 2. Which line is the bug?',
          correct_audio: 'Great discovery! Line five made count 3, just like the plan. Line six lowered count instead of adding to it. Bug found!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: lines one to four were right. Check lines five and six against the plan, one at a time.',
          shown_steps: progCards('tk2', PROGRAM_TUE_B.slice(4), 5),
          choices: [
            lineChoice('tk2-l5', 'change count by 1', false, 5),
            lineChoice('tk2-l6', 'lower count by 1', true, 6),
            lineChoice('tk2-l7', 'change steps by 1', false, 7),
          ],
        },
      ],
    }),
    h1({
      text: 'Stop, peek, and hunt!',
      accent: 'AMBER',
      audio:
        'Code Crew, you stopped Nova in the middle of a program and found two bugs! Right boxes mean the bug is later. Wrong boxes mean it is in the part you ran. Tomorrow: step three. Blast off!',
    }),
    body({
      paragraphs: [
        'Step 2 is run part of the program.',
        'Boxes right? The bug is later.',
        'Boxes wrong? The bug is in that part.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: step two is run part of the program. Boxes right? The bug is later. Boxes wrong? The bug is in the part you ran. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: step 3, check EACH box. A number can land in the wrong box, so
// one box is too small and another is too big.
// ---------------------------------------------------------------------------
// Plan: count goes 1, 2, 4 and steps goes 0, 1; Nova says 4. Line 5 is the
// bug: it should be `change count by 2`, so the 2 lands in steps instead.
const PROGRAM_WED = ['set count to 1', 'set steps to 0', 'change steps by 1', 'change count by 1', 'change steps by 2', 'say count', 'land'];
const DEMO_WRONG_BOX = ['set speed to 2', 'set fuel to 3', 'change fuel by 1', 'say speed'];
const PROGRAM_WED_B = ['set height to 2', 'set speed to 1', 'change height by 1', 'change speed by 2', 'fly up height', 'say speed'];

const wednesday = day({
  week: 10,
  label: 'Wednesday',
  title: 'Check each box',
  minutes: 15,
  blocks: [
    h1({
      text: 'Check every box!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, with a sneaky practice program. I only checked one box, and I missed the clue. Oops! Today you learn step three of the bug-hunt method. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a new practice program.',
        'It uses two boxes, count and steps.',
        'Nova should say 4, but Nova says 2.',
        'Rocket peeks at count. It is too small.',
        'Raven says, look closely at every box.',
        'The steps box has a clue too!',
      ],
      audio:
        'Rocket has a new practice program. It uses two boxes, count and steps. Nova should say 4, but Nova says 2. Rocket peeks at count. It is too small. Raven says, look closely at every box. The steps box has a clue too!',
    }),
    // Warm-up: review Tuesday (run part, then decide before or after).
    pickNext({
      title: 'Warm-up: stop and peek',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday Nova stopped programs in the middle so you could peek. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Nova runs these two lines and stops. Set speed to 4. Change speed by 1. What does speed hold?',
          correct_audio: 'Yes! 4 plus 1 is 5. Speed holds 5 at the stop. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: change adds to the number already in the box.',
          shown_steps: progCards('ww1', ['set speed to 4', 'change speed by 1']),
          choices: [
            boxChoice('ww1-4', 'speed', 4),
            boxChoice('ww1-5', 'speed', 5, true),
            boxChoice('ww1-3', 'speed', 3),
          ],
        },
        {
          round_audio: 'Warm-up round two. The plan says fuel is 4 after line three. Nova stops there and shows fuel 6. Where is the bug?',
          correct_audio: 'Yes! The box is already wrong at the stop, so the bug is in the lines Nova just ran. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: does fuel match the plan at the stop? Wrong boxes mean the bug is in the part you ran.',
          shown_steps: progCards('ww2', ['set fuel to 5', 'change fuel by 3', 'lower fuel by 2']),
          choices: [
            laterChoice('ww2-later'),
            hereChoice('ww2-here', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Step 3: check each box',
      image: art(twoBoxScene(['count', 2], ['steps', 3], { label: 'Two memory boxes at a stop: count holds 2 and steps holds 3' }), 'illustration'),
      image_alt: 'Two memory boxes at a stop: count holds 2 and steps holds 3',
      audio:
        'Step three: check each box. At every stop, peek in every box, not just the one you are worried about. Compare each box with the plan. Sometimes the best clue is in a box you almost skipped.',
    }),
    body({
      paragraphs: [
        'At each stop, peek in every box.',
        'Compare each box with the plan.',
        'One wrong box is a big clue.',
      ],
      audio:
        'At each stop, peek in every box. Compare each box with the plan. One wrong box is a big clue. Two wrong boxes can be an even bigger clue!',
    }),
    h2({
      text: 'A line can name the wrong box',
      image: art(highlightScene(DEMO_WRONG_BOX, 2, { label: 'Rocket wanted speed to grow, but line 3 changes fuel' }), 'scene'),
      image_alt: 'Line 3 changes fuel, but Rocket wanted speed to grow',
      audio:
        'Here is a sneaky kind of bug. Rocket wanted speed to grow by 1, so Nova would say 3. But look closely at line three. It says change fuel by 1. The number went into the fuel box instead! Nova ran the line exactly as written, so speed stayed 2.',
    }),
    body({
      paragraphs: [
        'Rocket meant to change speed.',
        'But line 3 says change fuel.',
        'The 1 went in the wrong box!',
      ],
      audio:
        'Rocket meant to change speed. But line 3 says change fuel. The 1 went in the wrong box! So speed is too small, and fuel is too big.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Here is Rocket’s new practice program. The plan: count goes 1, 2, 4, and steps goes 0, 1. Nova should say 4. Read all seven lines. Keep a logbook for both boxes.',
    }),
    body({
      paragraphs: [
        'The plan: count ends at 4, steps at 1.',
        'Check both boxes at the stop.',
      ],
      audio:
        'The plan: count ends at 4, and steps ends at 1. Nova will stop after line five. Check both boxes at the stop!',
    }),
    pickNext({
      title: 'Check each box',
      instructions: ['Nova stops after line 5.', 'Check every box. Tap the answer.'],
      prompt:
        'Your turn! Nova stops after line five of Rocket’s program. Check every box against the plan.',
      rounds: [
        {
          round_audio: 'Round one. Nova stops after line five. What does the steps box hold?',
          correct_audio: 'Yes! Steps went 0, then 1, then 3. Steps holds 3 at the stop.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Find every line that names steps.',
          shown_steps: progCards('wm1', PROGRAM_WED.slice(0, 5)),
          choices: [
            boxChoice('wm1-1', 'steps', 1),
            boxChoice('wm1-3', 'steps', 3, true),
            boxChoice('wm1-2', 'steps', 2),
          ],
        },
        {
          round_audio: 'Round two. The plan says steps should hold 1 at the stop. Nova found 3. Is the steps box right?',
          correct_audio: 'Yes! Steps is 2 too big. And count is 2 too small. Two wrong boxes, one clue!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: compare the plan number with Nova’s number. Are they the same?',
          shown_steps: progCards('wm2', PROGRAM_WED.slice(0, 5)),
          choices: [
            { id: 'wm2-right', label: 'box is right', is_correct: false, image: art(RIGHT_CARD, 'card') },
            { id: 'wm2-wrong', label: 'box is wrong', is_correct: true, image: art(WRONG_CARD, 'card') },
          ],
        },
        {
          round_audio: 'Round three. Count is 2 too small. Steps is 2 too big. Which line put the 2 in the wrong box?',
          correct_audio: 'Great discovery! Line five says change steps by 2, but the plan needed change count by 2. The number went in the wrong box!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: look for the line that moves the number 2. Which box should get it?',
          shown_steps: progCards('wm3', PROGRAM_WED.slice(0, 5)),
          choices: [
            lineChoice('wm3-l3', 'change steps by 1', false, 3),
            lineChoice('wm3-l5', 'change steps by 2', true, 5),
            lineChoice('wm3-l4', 'change count by 1', false, 4),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Time to fix it!',
        'Nova shows the logbook the plan wants.',
      ],
      audio:
        'Time to fix Rocket’s program! Nova shows the logbook the plan wants, with count and steps after every line. Build the lines so every row matches.',
    }),
    pickSequence({
      title: 'Fix the wrong box',
      instructions: ['Read the logbook rows.', 'Build lines that match each row.'],
      prompt:
        'Builder time! The picture shows the logbook the plan wants. Put the five cards in order so every row matches, and Nova says 4.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Check each box in every row. Which card changes the right box?',
      correct:
        'You fixed it! The 2 goes in the count box now. Count ends at 4, steps ends at 1, and Nova says 4. Every box matches!',
      scene: art(traceScene2(blankRows(5), [
        { name: 'count', values: ['1', '1', '1', '2', '4'] },
        { name: 'steps', values: ['', '0', '1', '1', '1'] },
      ], { label: 'The logbook the plan wants: count 1, 1, 1, 2, 4 and steps empty, 0, 1, 1, 1' }), 'scene'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        seqCard('wb-sc', 'set count to 1', 0),
        seqCard('wb-ss', 'set steps to 0', 1),
        seqCard('wb-cs', 'change steps by 1', 2),
        seqCard('wb-c1', 'change count by 1', 3),
        seqCard('wb-c2', 'change count by 2', 4),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? If we had only checked count, we would know something was wrong, but not where the number went. Checking steps too showed us the missing 2 landed in the wrong box. Raven says: there is always another clue, sometimes in the very next box.',
    }),
    body({
      paragraphs: [
        'One box too small, one too big.',
        'That means a number went to the wrong box.',
      ],
      audio:
        'One box too small, and one box too big, by the same amount. That pattern means a number went into the wrong box. Nova beeps: I found a pattern!',
    }),
    // Challenge: check each box in a logbook with a fly line.
    code({
      lines: PROGRAM_WED_B,
      audio:
        'Challenge time! Set height to 2. Set speed to 1. Change height by 1. Change speed by 2. Fly up height. Say speed. Check both boxes after every line.',
    }),
    table({
      audio:
        'Check each box! For each row, is the number right for this program? Tap T for true or F for false. Careful: some rows ask about a box before it changes.',
      headers: ['check', 'holds', 'true?'],
      rows: [
        ['height after line 3', '3', '____'],
        ['speed after line 3', '3', '____'],
        ['speed after line 4', '3', '____'],
        ['Nova flies up', '4', '____'],
      ],
      answers: [
        ['height after line 3', '3', 'T'],
        ['speed after line 3', '3', 'F'],
        ['speed after line 4', '3', 'T'],
        ['Nova flies up', '4', 'F'],
      ],
      hint: 'Peek in both boxes after each line.',
    }),
    h1({
      text: 'Every box, every time!',
      accent: 'AMBER',
      audio:
        'Code Crew, you checked every box and caught a number hiding in the wrong box! That is step three. Tomorrow is step four, and you put the whole method together. Blast off!',
    }),
    body({
      paragraphs: [
        'Step 3 is check each box.',
        'A number can land in the wrong box.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: step three is check each box. A number can land in the wrong box, so peek in every one. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: step 4, the first wrong line. Rows after it go wrong too, but they
// are echoes of the same bug. Plus: run one job on its own.
// ---------------------------------------------------------------------------
// Plan: height goes 1, 3, 4; 4 is not over 4, so Nova says safe. Line 5 is
// the bug (it should be `change height by 1`), so the check is true and Nova
// lands early.
const PROGRAM_THU = [
  'set height to 1', 'set fuel to 3', 'change height by 2', 'lower fuel by 1',
  'change height by 2', 'if height over 4', 'then land', 'otherwise say safe',
];
const DEMO_FIRST = ['set height to 2', 'change height by 1', 'change height by 2', 'change height by 1'];
// Plan: each refuel adds 2 fuel and says it. Line 3 is the bug.
const JOB_THU = ['job refuel:', 'change fuel by 2', 'change fuel by 2', 'say fuel'];

const thursday = day({
  week: 10,
  label: 'Thursday',
  title: 'Find the first wrong line',
  minutes: 15,
  blocks: [
    h1({
      text: 'Find the first wrong line',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and I have an idea! Today you put all four steps together, like a real bug hunter. Then you will be ready for the auto-pilot. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Today the crew puts all four steps together.',
        'Rocket wrote a practice flight with a check.',
        'The ship should say safe and keep flying.',
        'Instead, it lands early, on the soft grass.',
        'Raven smiles. Time for the whole method.',
        'Nova gets the logbook ready.',
      ],
      audio:
        'Today the crew puts all four steps together. Rocket wrote a practice flight with a check. The ship should say safe and keep flying. Instead, it lands early, on the soft grass. Raven smiles. Time for the whole method. Nova gets the logbook ready.',
    }),
    // Warm-up: review Wednesday (check each box, the wrong-box bug).
    pickNext({
      title: 'Warm-up: check each box',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you checked every box and found a number in the wrong box. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set count to 2. Set steps to 5. Change count by 1. Say count. What does Nova say?',
          correct_audio: 'Yes! Count went from 2 to 3. The steps box did not trick you. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: which box does the say line name? Track that one.',
          shown_steps: progCards('hw1', ['set count to 2', 'set steps to 5', 'change count by 1', 'say count']),
          choices: [
            sayChoice('hw1-3', '3', true),
            sayChoice('hw1-5', '5'),
            sayChoice('hw1-6', '6'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Rocket wanted speed to grow by 1. Which line put the 1 in the wrong box?',
          correct_audio: 'Yes! Line three changes fuel, but Rocket wanted speed to grow. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: which box should grow? Find the line that adds to a different box.',
          shown_steps: progCards('hw2', ['set speed to 1', 'set fuel to 4', 'change fuel by 1']),
          choices: [
            lineChoice('hw2-l1', 'set speed to 1', false, 1),
            lineChoice('hw2-l2', 'set fuel to 4', false, 2),
            lineChoice('hw2-l3', 'change fuel by 1', true, 3),
          ],
        },
      ],
    }),
    h2({
      text: 'Step 4: the first wrong line',
      image: art(planTraceScene(DEMO_FIRST, 'height', ['2', '3', '4', '5'], ['2', '3', '5', '6'], { label: 'A logbook: the plan and the height box match on rows 1 and 2, then row 3 is the first wrong row' }), 'scene'),
      image_alt: 'A plan logbook where row 3 is the first row that does not match',
      audio:
        'Nova shows a new kind of logbook. One column is the plan. The other column is what the height box really holds. Rows one and two match: green checks. Row three does not match: the plan says 4, but the box holds 5. That is the first wrong row, so line three is the bug.',
    }),
    body({
      paragraphs: [
        'Read the logbook from the top.',
        'Stop at the first row that does not match.',
        'That line is the bug!',
      ],
      audio:
        'Read the logbook from the top. Stop at the first row that does not match the plan. That line is the bug!',
    }),
    h2({
      text: 'Later rows go wrong too',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Look at row four in that logbook. It is wrong too, 6 instead of 5. But line four did its job perfectly. It added 1, just like the plan. Row four is only wrong because row three was wrong first. Nova beeps: interesting! One bug makes every row after it wrong.',
    }),
    body({
      paragraphs: [
        'One bug makes the rows after it wrong.',
        'Those rows are not new bugs.',
        'Fix the first one, and they fix too.',
      ],
      audio:
        'One bug makes the rows after it wrong. Those rows are not new bugs. Fix the first one, and the rows after it fix themselves.',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Here is Rocket’s practice flight. It has a check at the end: if height over 4, then land, otherwise say safe. Read all eight lines with me. The plan: height goes 1, then 3, then 4. And 4 is not over 4, so Nova should say safe.',
    }),
    body({
      paragraphs: [
        'The plan: height goes 1, then 3, then 4.',
        '4 is not over 4, so Nova says safe.',
      ],
      audio:
        'The plan: height goes 1, then 3, then 4. Is 4 over 4? No, 4 is the same as 4. So the check is false, and Nova should say safe. But the ship landed. Let us use the whole method!',
    }),
    pickNext({
      title: 'Hunt with all four steps',
      instructions: ['Use the whole method.', 'Tap the answer.'],
      prompt:
        'Your turn! Keep a logbook, stop Nova, check each box, and find the first wrong line in Rocket’s practice flight.',
      rounds: [
        {
          round_audio: 'Round one. Nova stops after line five. What does the height box hold?',
          correct_audio: 'Yes! Height went 1, then 3, then 5. At the stop, height holds 5.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Follow only the lines that name height.',
          shown_steps: progCards('hm1', PROGRAM_THU.slice(0, 5)),
          choices: [
            boxChoice('hm1-4', 'height', 4),
            boxChoice('hm1-5', 'height', 5, true),
            boxChoice('hm1-3', 'height', 3),
          ],
        },
        {
          round_audio: 'Round two. The plan says height goes 1, then 3, then 4. Which is the first wrong line?',
          correct_audio: 'Great discovery! Line three added 2 and matched the plan. Line five added 2, but the plan needed 1. Line five is the first wrong line!',
          try_again_audio: 'Great hunting, keep going! Nova beeps: check the height rows from the top. Which row is the first one that does not match the plan?',
          shown_steps: progCards('hm2', PROGRAM_THU.slice(0, 5)),
          choices: [
            lineChoice('hm2-l3', 'change height by 2', false, 3),
            lineChoice('hm2-l6', 'if height over 4', false, 6),
            lineChoice('hm2-l5', 'change height by 2', true, 5),
          ],
        },
        {
          round_audio: 'Round three. With the fix, height is 4 when the check runs. What does Nova do?',
          correct_audio: 'Yes! 4 is not over 4, so the check is false, and Nova runs the otherwise line. Nova says safe, just like the plan!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 4 over 4? A false check runs the otherwise line.',
          shown_steps: progCards('hm3', ['set height to 4', 'if height over 4', 'then land', 'otherwise say safe']),
          choices: [
            lineChoice('hm3-land', 'land'),
            sayChoice('hm3-safe', 'safe', true),
            lineChoice('hm3-right', 'move right'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build the fixed first part.',
        'Match the logbook the plan wants.',
      ],
      audio:
        'Now build the fixed first part of Rocket’s flight. Nova shows the logbook the plan wants. Match every row!',
    }),
    pickSequence({
      title: 'Build the fixed flight',
      instructions: ['Read the logbook rows.', 'Build lines that match each row.'],
      prompt:
        'Builder time! Put the five cards in order so height and fuel match the plan in every row.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? Look at how much height grows in each row.',
      correct:
        'You built it! Height goes 1, 3, 4, and fuel goes 3, 2. Now the check is false, Nova says safe, and the ship keeps flying. Rocket says: we improved it!',
      scene: art(traceScene2(blankRows(5), [
        { name: 'height', values: ['1', '1', '3', '3', '4'] },
        { name: 'fuel', values: ['', '3', '3', '2', '2'] },
      ], { label: 'The logbook the plan wants: height 1, 1, 3, 3, 4 and fuel empty, 3, 3, 2, 2' }), 'scene'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        seqCard('hb-sh', 'set height to 1', 0),
        seqCard('hb-sf', 'set fuel to 3', 1),
        seqCard('hb-c2', 'change height by 2', 2),
        seqCard('hb-lf', 'lower fuel by 1', 3),
        seqCard('hb-c1', 'change height by 1', 4),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? The ship landed at the check, so the check looked guilty. But the check did its job with the number it was given. The first wrong row was line five. Raven says: look closely. The place where things look wrong is not always the bug. Always find the first wrong row.',
    }),
    body({
      paragraphs: [
        'Where it looks wrong is not always the bug.',
        'Always find the first wrong row.',
      ],
      audio:
        'Where things look wrong is not always where the bug is. Always find the first wrong row in the logbook. Now, one more trick: running just one job.',
    }),
    // Challenge: run one job on its own (running part of a program).
    code({
      lines: JOB_THU,
      audio:
        'Here is a job named refuel. Every line under the job line belongs to the job. The plan: each time the job runs, fuel grows by 2, and Nova says it. Read the job lines: change fuel by 2. Change fuel by 2. Say fuel.',
    }),
    pickNext({
      title: 'Run just the job',
      instructions: ['Nova runs only the refuel job.', 'Tap the answer.'],
      prompt:
        'Running just one job is running part of the program too! Rocket fills the fuel box, then does the refuel job once.',
      rounds: [
        {
          round_audio: 'Tricky one! Set fuel to 1. Do refuel. What does Nova say at the end of the job?',
          correct_audio: 'Yes! Fuel went 1, then 3, then 5. Nova says 5. But the plan wanted 3. A bug is hiding in the job!',
          try_again_audio: 'So sneaky! Nova beeps: run every line inside the refuel job, one at a time.',
          shown_steps: progCards('hk1', ['set fuel to 1', 'do refuel']),
          choices: [
            sayChoice('hk1-3', '3'),
            sayChoice('hk1-1', '1'),
            sayChoice('hk1-5', '5', true),
          ],
        },
        {
          round_audio: 'Tricky two! Fuel started at 1. The plan says 3 at the end. Which line in the job is the first wrong line?',
          correct_audio: 'Great discovery! After line two, fuel was 3, just like the plan. Line three added 2 more. Two lines look the same, but only the second one is the bug!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: write the fuel box after each job line. Which row is the first to miss the plan?',
          shown_steps: progCards('hk2', JOB_THU),
          choices: [
            lineChoice('hk2-l2', 'change fuel by 2', false, 2),
            lineChoice('hk2-l3', 'change fuel by 2', true, 3),
            lineChoice('hk2-l4', 'say fuel', false, 4),
          ],
        },
      ],
    }),
    h1({
      text: 'You know the whole method!',
      accent: 'AMBER',
      audio:
        'Code Crew, you used all four steps of the bug-hunt method! Logbook, run part, check each box, first wrong line. You even ran one job on its own. Nova says: great discovery! Tomorrow you build your own programs. Blast off!',
    }),
    body({
      paragraphs: [
        'Step 4 is find the first wrong line.',
        'Later wrong rows are echoes.',
        'You can run just one job.',
        'Tomorrow: your own flights!',
      ],
      audio:
        'Remember: step four is find the first wrong line. Later wrong rows are only echoes of that one bug. And you can run just one job to check it. Tomorrow you build your own flights!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free builds (free_sequence: 5 cards, 4 slots, never gradable),
// each followed by a logbook check the kid does on their own flight.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set height to 2', 'fly up height', 'change height by 1', 'fly up height', 'lower height by 2', 'say height'];

const friday = day({
  week: 10,
  label: 'Friday',
  title: 'Build it, then hunt it',
  minutes: 15,
  blocks: [
    h1({
      text: 'Build it, then hunt it!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Flight day, Code Crew! Rocket here, and today you are the coder AND the bug hunter. You build your own programs, Nova flies them, and you keep the logbook. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Today you write the practice programs.',
        'You pick the lines, and Nova flies them.',
        'Then you keep the logbook yourself.',
        'Did your boxes do what you planned?',
        'If not, you know just what to do!',
      ],
      audio:
        'Today you write the practice programs. You pick the lines, and Nova flies them. Then you keep the logbook yourself. Did your boxes do what you planned? If not, you know just what to do!',
    }),
    // Warm-up: review Thursday (the first wrong line).
    pickNext({
      title: 'Warm-up: first wrong line',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you found the first wrong line. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The plan: speed goes 2, then 3, then 4, and Nova says 4. Which is the first wrong line?',
          correct_audio: 'Yes! Line two matched the plan, 3. Line three added 3 instead of 1. First wrong line found. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: write the speed box after each line. Where does it first miss the plan?',
          shown_steps: progCards('fw1', ['set speed to 2', 'change speed by 1', 'change speed by 3', 'say speed']),
          choices: [
            lineChoice('fw1-l2', 'change speed by 1', false, 2),
            lineChoice('fw1-l3', 'change speed by 3', true, 3),
            lineChoice('fw1-l4', 'say speed', false, 4),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set fuel to 5. Lower fuel by 1. Lower fuel by 1. Say fuel. What does Nova say?',
          correct_audio: 'Yes! 5, then 4, then 3. Nova says 3. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: each lower line takes away 1. Count them.',
          shown_steps: progCards('fw2', ['set fuel to 5', 'lower fuel by 1', 'lower fuel by 1', 'say fuel']),
          choices: [
            sayChoice('fw2-4', '4'),
            sayChoice('fw2-3', '3', true),
            sayChoice('fw2-5', '5'),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(programScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set height to 2, fly up height, change height by 1, fly up height, lower height by 2, say height' }), 'illustration'),
      image_alt: 'Rocket example flight program with six lines',
      audio:
        'Before you build, Rocket shows you his own practice flight. Six lines! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set height to 2. Line two: fly up height. Nova flies up 2. Line three: change height by 1. Now the box holds 3. Line four: fly up height. Nova flies up 3 more. Line five: lower height by 2. Now the box holds 1. Line six: say height. Nova says 1.',
    }),
    body({
      paragraphs: [
        'Nova flies up 2, then up 3.',
        'Then height is lowered to 1.',
        'Nova says 1.',
      ],
      audio:
        'Nova flies up 2 spaces, then up 3 more. Then line five lowers the height box to 1. So Nova says 1.',
    }),
    h2({
      text: 'Rocket keeps a logbook',
      image: art(traceScene(EXAMPLE_FLIGHT, ['2', '2', '3', '3', '1', '1'], { boxName: 'height', label: 'Rocket logbook: height holds 2, 2, 3, 3, 1, 1' }), 'scene'),
      image_alt: 'Rocket logbook for his example flight',
      audio:
        'After Nova flies, Rocket keeps a logbook. Height holds 2, then 2, then 3, then 3, then 1, then 1. Every row matches his plan, so there is no bug to hunt. When you build, keep a logbook too!',
    }),
    body({
      paragraphs: [
        'You get five cards. Pick four.',
        'Press play and watch Nova fly.',
        'Then say each box out loud.',
      ],
      audio:
        'You get five cards, but only four slots. Pick your favorite four, put them in any order, and press play. Then say what the box holds after each line, like a logbook out loud.',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four lines are ready, press play. Nova reads your program top to bottom and runs every line, exactly as written. If something surprises you, that is a clue, not a mistake!',
    }),
    freeSequence({
      title: 'Build a practice flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your practice program.',
      playIntro: 'Nova reads your practice program from the top. Here comes your flight!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-set', label: 'set height to 2', say: 'Set height to 2! Nova puts 2 in the height box.', image: art(LINE('set height to 2'), 'card') },
        { id: 'f-chg', label: 'change height by 1', say: 'Change height by 1! Nova adds one to the height box.', image: art(LINE('change height by 1'), 'card') },
        { id: 'f-low', label: 'lower height by 1', say: 'Lower height by 1! Nova takes one away from the height box.', image: art(LINE('lower height by 1'), 'card') },
        { id: 'f-fly', label: 'fly up height', say: 'Fly up height! Nova peeks in the box and flies up that many spaces.', image: art(LINE('fly up height'), 'card') },
        { id: 'f-say', label: 'say height', say: 'Say height! Nova peeks in the height box and says the number.', image: art(LINE('say height'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'Did Nova do what you planned?',
        'If not, find the first wrong line!',
      ],
      audio:
        'Did Nova do what you planned? If not, great! Now you have a bug to hunt. Keep a logbook, and find the first wrong line. Then swap a card and try again.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'This one uses the count box.',
      ],
      audio:
        'One flight is never enough! Here comes flight number two, with five new cards and the count box. Count the beeps!',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: set count to 3, change count by 2, lower count by 1, beep count times, say count. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-set', label: 'set count to 3', say: 'Set count to 3! Nova puts 3 in the count box.', image: art(LINE('set count to 3'), 'card') },
        { id: 'f2-chg', label: 'change count by 2', say: 'Change count by 2! Nova adds two to the count box.', image: art(LINE('change count by 2'), 'card') },
        { id: 'f2-low', label: 'lower count by 1', say: 'Lower count by 1! Nova takes one away from the count box.', image: art(LINE('lower count by 1'), 'card') },
        { id: 'f2-beep', label: 'beep count times', say: 'Beep count times! Nova peeks in the count box and beeps that many times.', image: art(LINE('beep count times'), 'card') },
        { id: 'f2-say', label: 'say count', say: 'Say count! Nova peeks in the count box and says the number.', image: art(LINE('say count'), 'card') },
      ],
    }),
    h1({
      text: 'What a hunt!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a hunt! Rocket is cheering, Raven is taking notes, and Nova is doing happy loops. You built programs and checked them yourself. Next week, the crew opens the auto-pilot at last. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built and checked two programs!',
        'Show someone your program.',
        'Say what the box holds after each line.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'You built two programs and checked them like a real bug hunter! Now go show someone your program. Read each line out loud, and say what the box holds after each line. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). Two paper boxes (cups), a grown-up robot who
// claps, and a practice program with one bug. The kid runs the four steps.
// ---------------------------------------------------------------------------
// Plan: claps 2, then claps 3. Line 4 is the bug (it should be `change count
// by 1`), so the second clap is 4 claps.
const PROGRAM_SAT = ['set count to 2', 'clap count times', 'set steps to 0', 'change count by 2', 'change steps by 1', 'clap count times'];

const saturday = day({
  week: 10,
  label: 'Saturday',
  title: 'Crew Quest: be the bug hunter',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today your grown-up is the robot, and YOU are the bug hunter with the four steps.',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you make two paper memory boxes.',
        'Your grown-up helper will act out the lines.',
        'One line in the quest program is a bug.',
        'Can you find it with the four steps?',
      ],
      audio:
        'It is the weekend, Code Crew. Today you make two paper memory boxes. Your grown-up helper will act out the lines. One line in the quest program is a bug. Can you find it with the four steps?',
    }),
    h2({
      text: 'Make two memory boxes',
      image: art(twoBoxScene(['count', ''], ['steps', ''], { label: 'Two empty memory boxes named count and steps' }), 'illustration'),
      image_alt: 'Two empty memory boxes named count and steps',
      audio:
        'Find two cups or small boxes. Make a paper name tag that says count, and another that says steps. Stick one on each cup. Then write the numbers 0 to 5 on little squares of paper. Those are your number papers. Grab a pencil and a sheet of paper for your logbook, too.',
    }),
    body({
      paragraphs: [
        'Find two cups or small boxes.',
        'Make name tags: count and steps.',
        'Write 0 to 5 on little papers.',
      ],
      audio:
        'Find two cups or small boxes. Make name tags that say count and steps. Write 0 to 5 on little papers. Draw a logbook with two columns, one for each box.',
    }),
    h2({
      text: 'The quest program',
      image: art(programScene(PROGRAM_SAT, { label: 'The quest program: set count to 2, clap count times, set steps to 0, change count by 2, change steps by 1, clap count times' }), 'illustration'),
      image_alt: 'The quest program with six lines',
      audio:
        'Here is the quest program. The plan: your grown-up claps 2 times, and later claps 3 times. But one line is a bug. Read the program with me first.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Line one: set count to 2. Line two: clap count times. Line three: set steps to 0. Line four: change count by 2. Line five: change steps by 1. Line six: clap count times. The plan says 2 claps, then 3 claps.',
    }),
    body({
      paragraphs: [
        'The plan: 2 claps, then 3 claps.',
        'Read one line. Update your cups.',
        'Your grown-up claps when a line says clap.',
      ],
      audio:
        'The plan: 2 claps, then 3 claps. Read one line out loud, and update your cups. Your grown-up peeks in the count cup and claps when a line says clap. Write each row in your logbook.',
    }),
    h2({
      text: 'Use the four steps',
      image: art(methodScene(), 'scene'),
      image_alt: 'The four steps of the bug-hunt method',
      audio:
        'Raven says: let’s investigate. Step one, keep your logbook. Step two, stop after line two. Did your grown-up clap 2 times, like the plan? Then the bug is later. Step three, check both cups at each stop. Step four, find the first row that does not match the plan.',
    }),
    body({
      paragraphs: [
        'Stop after line 2. Were there 2 claps?',
        'Keep going. Check both cups.',
        'Find the first row that does not match.',
      ],
      audio:
        'Stop after line 2. Were there 2 claps? Then keep going, and check both cups at every row. Find the first row that does not match the plan. That line is the bug!',
    }),
    h2({
      text: 'Level up: fix it',
      audio:
        'Want to level up your quest? When you find the bug, tell your grown-up what the line should say instead. Then run the whole program again with your fix. Does your grown-up clap exactly 3 times at the end? Great discovery!',
    }),
    body({
      paragraphs: [
        'Tell your grown-up the fix.',
        'Run it again. Count the claps!',
      ],
      audio:
        'Tell your grown-up your fix, in your own words. Then run it again and count the claps together!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Make two memory boxes with a grown-up.',
        'Read the program one line at a time.',
        'Use the four steps to find the bug.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Make two memory boxes, read the program one line at a time, and use the four steps to find the bug while your grown-up claps. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your cups, your papers, your pencil, and your grown-up robot.',
    }),
    body({
      paragraphs: [
        'Keep the logbook. Count every clap.',
        'Find the first wrong line.',
        'Have fun this weekend!',
      ],
      audio:
        'Keep the logbook and count every clap. Find the first wrong line. Have fun this weekend, Code Crew. On Monday, we finally open the auto-pilot!',
    }),
  ],
});

export const week10 = week({
  num: 10,
  title: 'The Bug-Hunt Method',
  subtitle: 'Four steps to find a bug',
  concept:
    'Bug hunters follow a method: keep a logbook of every box, run part of the program, check each box against the plan, and find the first logbook row that does not match. That line is the bug; the wrong rows after it are echoes of the same bug.',
  // 1A-AP-14: debug (identify and fix) errors in a program (the whole week).
  // 1A-AP-09: model how programs store and change data with numbers (the
  // two-box logbooks). 1A-AP-10: develop programs with sequences (the
  // rebuild-from-logbook builds and Friday flights). 1A-AP-15: describe the
  // steps taken using correct terms (naming the four steps; Saturday's
  // tell-your-grown-up fix).
  csta: ['1A-AP-14', '1A-AP-09', '1A-AP-10', '1A-AP-15'],
  // RF.2.4: read grade-level text fluently (every program line and card).
  // 2.OA.B.2: add and subtract within 20 mentally (tracking change and lower
  // lines). SL.2.1: collaborative conversation (Saturday's quest partner).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2', 'CCSS.ELA-LITERACY.SL.2.1'],
  vocab: [
    { term: 'method', def: 'Steps you follow the same way every time.' },
    { term: 'logbook', def: 'A list of what each box holds after every line.' },
    { term: 'plan', def: 'What the program is supposed to do.' },
    { term: 'first wrong line', def: 'The first logbook row that does not match the plan.' },
  ],
  print_note:
    'Print this week so your coder can keep a pencil logbook with one column for each memory box.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
