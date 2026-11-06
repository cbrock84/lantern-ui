// Week 9: "Read Ten Lines". The bug-hunt phase opens (PLAN.md weeks 9 to 12):
// before the crew can read the whole auto-pilot, kids practise reading and
// predicting long programs, 8 to 10 lines, that mix boxes, loops, checks and
// jobs. The reading strategy of the week: split the program into CHUNKS
// (small groups of lines that each do one thing), then track the boxes chunk
// by chunk in a logbook.
//
// Day arc: Mon read in chunks (boxes, loop, check), Tue loops in long
// programs (`repeat count times:`, a logbook through the loop), Wed checks
// after a loop (then or otherwise?), Thu a job called inside a loop, plus the
// folded outline of the auto-pilot job `check height`, Fri plan first, then
// two free builds of six lines, Sat an offline Crew Quest: predict a nine line
// program out loud with a grown-up, then act it out.
//
// Mystery (PLAN.md): this week may show the `check height` job's outline, but
// never its lines. Thursday shows it FOLDED (name only, lines hidden). No
// program here checks the steps box, uses `over 4`, or reads `lower height by
// 2`, so nothing hints at the Week 11 bug or its fix.
//
// Layout convention (as Week 8, see art-w08.mjs): a line ending in a colon
// owns the lines tucked under it (two leading spaces). A check is two or three
// lines at the same level: the if line, the then line, the otherwise line.
//
// Cast (Character Bible canon): Rocket introduces each challenge, Raven asks
// what-do-you-notice and investigates, Nova runs lines EXACTLY as written and
// gives hints, never answers. Mistakes are celebrated.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, day, week,
  BOX, SAY, FLY, boxScene, twoBoxScene, traceScene,
} from './blocks.mjs';
import { progScene, chunkScene, PROG, JOBLINE, TIMES, jobScene } from './art-w09.mjs';

// ---------------------------------------------------------------------------
// Card helpers (as Week 8)
// ---------------------------------------------------------------------------
const isKeyword = (l) => /^(repeat|if|then|otherwise)\b/.test(l.trim());
const isJobLine = (l) => /^(job|do)\b/.test(l.trim());
const lineArt = (text, num) => {
  const t = text.trim();
  return isJobLine(t) ? JOBLINE(t, num) : isKeyword(t) ? KEYWORD(t, num) : LINE(t, num);
};
// A program (or one chunk of it) shown whole on ONE card.
const progCard = (id, lines, label = 'the program') => ({ id, label, image: art(PROG(lines), 'card') });
// A memory box shown as a given (a shown step, not a choice).
const boxShown = (id, name, value) => ({ id, label: `${name} holds ${value}`, image: art(BOX(name, value), 'card') });
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const flyChoice = (id, n, correct = false) => ({
  id, label: n === 0 ? 'stay still' : `${n} ${n === 1 ? 'space' : 'spaces'}`, is_correct: correct, image: art(FLY(n), 'card'),
});
const lineChoice = (id, text, correct = false) => ({
  id, label: text, is_correct: correct, image: art(lineArt(text), 'card'),
});
const timesChoice = (id, n, correct = false) => ({
  id, label: `${n} ${n === 1 ? 'time' : 'times'}`, is_correct: correct, image: art(TIMES(n, n === 1 ? 'time' : 'times'), 'card'),
});
const seqCard = (id, text, slot) => ({
  id, label: text, image: art(lineArt(text), 'card'),
  ...(Array.isArray(slot) ? { acceptable_slots: slot } : { correct_slot: slot }),
});
const freeCard = (id, text, say, image) => ({ id, label: text, say, image: image ?? art(lineArt(text), 'card') });

const CHECK_LINES = ['then land', 'otherwise say safe'];

// ---------------------------------------------------------------------------
// Monday: read a long program in chunks.
// ---------------------------------------------------------------------------
const PROGRAM_MON = [
  'set height to 2',
  'set speed to 1',
  'repeat 3 times:',
  '  change speed by 1',
  'fly up height',
  'if speed over 3',
  'then land',
  'otherwise say safe',
];
const CHUNKS_MON = [
  { from: 1, to: 2, name: 'boxes' },
  { from: 3, to: 4, name: 'loop' },
  { from: 5, to: 5, name: 'fly' },
  { from: 6, to: 8, name: 'check' },
];

const monday = day({
  week: 9,
  label: 'Monday',
  title: 'Read it in chunks',
  minutes: 15,
  blocks: [
    h1({
      text: 'Ten lines? No problem!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to week nine, Code Crew! Rocket here, and I have an idea! The bug hunt is getting closer. To find the bug, we need to read long programs, eight, nine, even ten lines. Raven has a trick that makes long programs easy. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The crew wants to read the whole auto-pilot.',
        'But the auto-pilot is a long program.',
        'Rocket says it looks really big.',
        'Raven says, we can read it in chunks.',
        'A chunk is a small group of lines.',
        'This week, you read programs with ten lines!',
      ],
      audio:
        'The crew wants to read the whole auto-pilot. But the auto-pilot is a long program. Rocket says it looks really big. Raven smiles and says, we can read it in chunks. A chunk is a small group of lines that does one thing. This week, you read programs with ten lines!',
    }),
    // Warm-up: review Week 8 (jobs that use boxes).
    pickNext({
      title: 'Warm-up: jobs use boxes',
      instructions: ['Read each program.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Last week, jobs used memory boxes. A job peeks in the box when it runs, and it can change the box. Three quick rounds!',
      rounds: [
        {
          round_audio: 'Round one. The climb job flies up height. Set height to 3. Do climb. How high does Nova fly?',
          correct_audio: 'Yes! The job peeks in the box and finds 3. Up 3 spaces. Your job power still works!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Which box does the job peek in? What is inside?',
          shown_steps: [progCard('mw1-prog', ['job climb:', '  fly up height', 'set height to 3', 'do climb'])],
          choices: [
            flyChoice('mw1-1', 1),
            flyChoice('mw1-3', 3, true),
            flyChoice('mw1-0', 0),
          ],
        },
        {
          round_audio: 'Round two. The grow job adds 2. Set height to 2. Do grow. Say height. What does Nova say?',
          correct_audio: 'Yes! 2 plus 2 is 4. The job changed the box, and Nova says 4!',
          try_again_audio: 'Good try! Nova beeps: look inside the grow job. How much does it add?',
          shown_steps: [progCard('mw2-prog', ['job grow:', '  change height by 2', 'set height to 2', 'do grow', 'say height'])],
          choices: [
            sayChoice('mw2-2', '2'),
            sayChoice('mw2-4', '4', true),
            sayChoice('mw2-3', '3'),
          ],
        },
        {
          round_audio: 'Round three. The climb job flies up height. Do climb comes first. Then set height to 5. How high does Nova fly?',
          correct_audio: 'Yes! The job ran before the box was filled, so Nova stays still. Set it, then do it!',
          try_again_audio: 'So close! Nova beeps: here is a hint. When the do line runs, is the box filled yet?',
          shown_steps: [progCard('mw3-prog', ['job climb:', '  fly up height', 'do climb', 'set height to 5'])],
          choices: [
            flyChoice('mw3-5', 5),
            flyChoice('mw3-0', 0, true),
            flyChoice('mw3-1', 1),
          ],
        },
      ],
    }),
    h2({
      text: 'An eight line program',
      image: art(progScene(PROGRAM_MON, { label: 'An eight line program with two boxes, a loop, and a check' }), 'illustration'),
      image_alt: 'An eight line program with two boxes, a loop, and a check',
      audio:
        'Here is a long program. Eight lines! It has two boxes, a repeat loop, a fly line, and a check with then and otherwise. It looks big. But do not worry. Raven will show you how to read it one chunk at a time.',
    }),
    body({
      paragraphs: [
        'Eight lines can look big.',
        'But you know every kind of line!',
        'Boxes, loops, and checks.',
      ],
      audio:
        'Eight lines can look big. But you already know every kind of line in it! Set lines for boxes, a repeat loop, and a check.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read it with me, slowly. Set height to 2. Set speed to 1. Repeat 3 times: change speed by 1. Fly up height. If speed over 3, then land, otherwise say safe. Touch each line as I read.',
    }),
    h2({
      text: 'Find the chunks',
      image: art(chunkScene(PROGRAM_MON, CHUNKS_MON, { label: 'The same program split into four chunks: boxes, loop, fly, check' }), 'illustration'),
      image_alt: 'The program split into chunks: boxes, loop, fly, check',
      audio:
        'Raven draws brackets on the program. What do you notice? Lines one and two fill the boxes. Lines three and four are the loop. Line five flies. Lines six, seven, and eight are the check. Four small chunks! Read one chunk, write down the boxes, then read the next chunk.',
    }),
    body({
      paragraphs: [
        'Chunk one fills the boxes.',
        'Chunk two is the loop.',
        'Then Nova flies, and then the check.',
        'Read one chunk at a time.',
      ],
      audio:
        'Chunk one fills the boxes. Chunk two is the loop. Then Nova flies, and then comes the check. Read one chunk at a time, and keep track of the boxes as you go.',
    }),
    pickNext({
      title: 'Read chunk by chunk',
      instructions: ['Read each chunk card.', 'Tap the answer.'],
      prompt:
        'Your turn! Each card shows one chunk of the eight line program. Track the boxes chunk by chunk, then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one, the loop chunk. Set speed to 1. Repeat 3 times: change speed by 1. After the loop, what does speed hold?',
          correct_audio: 'Yes! 1, then 2, 3, 4. Three rounds, three adds. Speed holds 4!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? The change line runs one time for each round of the loop.',
          shown_steps: [progCard('mm1-chunk', ['set speed to 1', 'repeat 3 times:', '  change speed by 1'], 'the loop chunk')],
          choices: [
            boxChoice('mm1-3', 'speed', 3),
            boxChoice('mm1-4', 'speed', 4, true),
            boxChoice('mm1-2', 'speed', 2),
          ],
        },
        {
          round_audio: 'Round two, the fly chunk. Line five says fly up height. How high does Nova fly?',
          correct_audio: 'Yes! Fly up height peeks in the height box, and it still holds 2. The loop only changed speed!',
          try_again_audio: 'Good thinking! Nova beeps: which box does the fly line name? Did the loop touch that box?',
          shown_steps: [progCard('mm2-chunk', ['set height to 2', 'set speed to 1', 'repeat 3 times:', '  change speed by 1', 'fly up height'], 'lines 1 to 5')],
          choices: [
            flyChoice('mm2-4', 4),
            flyChoice('mm2-2', 2, true),
            flyChoice('mm2-3', 3),
          ],
        },
        {
          round_audio: 'Round three, the check chunk. Speed holds 4. If speed over 3, then land, otherwise say safe. Which line runs?',
          correct_audio: 'Yes! 4 is over 3, so the check is true, and the then line runs. Nova lands!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 4 over 3? A true check runs the then line.',
          shown_steps: [
            boxShown('mm3-box', 'speed', 4),
            progCard('mm3-chunk', ['if speed over 3', ...CHECK_LINES], 'the check chunk'),
          ],
          choices: [
            lineChoice('mm3-then', 'then land', true),
            lineChoice('mm3-other', 'otherwise say safe'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a loop chunk.',
        'Speed starts at 1.',
        'Nova must say 3.',
      ],
      audio:
        'Now build a loop chunk of your own! Speed starts at 1. The loop adds 1 each round. Rocket wants Nova to say 3 at the end. Where does the change line go?',
    }),
    pickSequence({
      title: 'Build a loop chunk',
      instructions: ['Start speed at 1.', 'Loop, then Nova says 3.'],
      prompt:
        'Builder time! Put the four lines in order: fill the speed box, then the repeat line, then the line inside the repeat, then say speed.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Read the slot names. Which card belongs inside the repeat?',
      correct:
        'You built it! Speed starts at 1. The loop adds 1, two times. 1, 2, 3. Nova says 3. A perfect chunk!',
      slot_labels: ['line 1', 'line 2', 'inside the repeat', 'line 4'],
      cards: [
        seqCard('mb-set', 'set speed to 1', 0),
        seqCard('mb-rep', 'repeat 2 times:', 1),
        seqCard('mb-chg', 'change speed by 1', 2),
        seqCard('mb-say', 'say speed', 3),
      ],
    }),
    h2({
      text: 'Check the whole program',
      image: art(twoBoxScene(['height', 2], ['speed', 4], { label: 'At the end: height holds 2 and speed holds 4' }), 'illustration'),
      image_alt: 'At the end: height holds 2 and speed holds 4',
      audio:
        'You read every chunk. Here are the two boxes at the end of the program. Height still holds 2. Speed holds 4. Now you can check facts about the whole program.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Here is the eight line program again. Read it chunk by chunk: the boxes, the loop, the fly line, and the check.',
    }),
    // Challenge: true or false about the whole eight line program.
    table({
      audio:
        'Is it true or false for this program? Tap T for true or F for false. Use your chunks!',
      headers: ['about the program', 'true?'],
      rows: [
        ['speed ends at 4', '____'],
        ['Nova flies up 4', '____'],
        ['Nova lands', '____'],
        ['Nova says safe', '____'],
      ],
      answers: [
        ['speed ends at 4', 'T'],
        ['Nova flies up 4', 'F'],
        ['Nova lands', 'T'],
        ['Nova says safe', 'F'],
      ],
      hint: 'Track each box, one chunk at a time.',
    }),
    h1({
      text: 'You read eight lines!',
      accent: 'AMBER',
      audio:
        'Code Crew, you read an eight line program, chunk by chunk! Raven’s trick worked. Rocket says it does not look so big anymore. Tomorrow we read loops in long programs. Blast off!',
    }),
    body({
      paragraphs: [
        'A chunk is a small group of lines.',
        'Read one chunk at a time.',
        'Track the boxes as you go.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a chunk is a small group of lines. Read one chunk at a time, and track the boxes as you go. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: loops inside long programs (a box counts the loop).
// ---------------------------------------------------------------------------
const PROGRAM_TUE = [
  'set count to 3',
  'set height to 1',
  'repeat count times:',
  '  change height by 2',
  'say height',
  'change count by 1',
  'repeat count times:',
  '  flash lights',
  'land',
];

const tuesday = day({
  week: 9,
  label: 'Tuesday',
  title: 'Loops in long programs',
  minutes: 15,
  blocks: [
    h1({
      text: 'Loops in long programs!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here! Long programs love loops. Today we read a nine line program with two loops, and one box that counts them. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket finds two loops in one program.',
        'Both loops use the count box.',
        'But the count box changes in the middle.',
        'Raven asks, do both loops run the same?',
        'Nova gets her logbook ready.',
      ],
      audio:
        'Rocket finds two loops in one program. Both loops use the count box to know how many times to run. But the count box changes in the middle of the program. Raven asks, do both loops run the same number of times? Nova gets her logbook ready.',
    }),
    // Warm-up: review Monday (chunks, then and otherwise).
    pickNext({
      title: 'Warm-up: chunk power',
      instructions: ['Read each chunk.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you read programs in chunks. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 5. If height over 3, then land, otherwise say safe. Which line runs?',
          correct_audio: 'Yes! 5 is over 3, so the then line runs. Nova lands. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 5 over 3? Then pick the matching line.',
          shown_steps: [progCard('tw1-prog', ['set height to 5', 'if height over 3', ...CHECK_LINES])],
          choices: [
            lineChoice('tw1-other', 'otherwise say safe'),
            lineChoice('tw1-then', 'then land', true),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set speed to 2. Repeat 2 times: change speed by 1. Say speed. What does Nova say?',
          correct_audio: 'Yes! 2, then 3, then 4. Nova says 4. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: how many rounds does the loop run? Each one adds 1.',
          shown_steps: [progCard('tw2-prog', ['set speed to 2', 'repeat 2 times:', '  change speed by 1', 'say speed'])],
          choices: [
            sayChoice('tw2-3', '3'),
            sayChoice('tw2-2', '2'),
            sayChoice('tw2-4', '4', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Two loops, one count box',
      image: art(progScene(PROGRAM_TUE, { label: 'A nine line program with two loops that both use the count box' }), 'illustration'),
      image_alt: 'A nine line program with two loops that use the count box',
      audio:
        'Here is the nine line program. Look for the chunks. Lines one and two fill the boxes. Lines three and four are a loop. Line five says height. Line six changes the count box. Lines seven and eight are another loop. Line nine lands.',
    }),
    body({
      paragraphs: [
        'Repeat count times peeks in the count box.',
        'The box tells the loop how many rounds.',
      ],
      audio:
        'Repeat count times peeks in the count box. The number in the box tells the loop how many rounds to run.',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Read it with me. Set count to 3. Set height to 1. Repeat count times: change height by 2. Say height. Change count by 1. Repeat count times: flash lights. Land.',
    }),
    h2({
      text: 'Nova tracks the loop',
      image: art(traceScene(
        ['set height to 1', 'change height by 2', 'change height by 2', 'change height by 2', 'say height'],
        ['1', '3', '5', '7', '7'],
        { boxName: 'height', label: 'A logbook of the first loop: height holds 1, then 3, 5, and 7' },
      ), 'scene'),
      image_alt: 'A logbook of the first loop: height goes 1, 3, 5, 7',
      audio:
        'Nova’s logbook shows the first loop, one round at a time. Count holds 3, so the loop runs 3 rounds. Height starts at 1. Round one: 3. Round two: 5. Round three: 7. Then Nova says height, and the box still holds 7.',
    }),
    body({
      paragraphs: [
        'Count holds 3, so three rounds.',
        'Height goes 1, 3, 5, 7.',
        'Each round adds 2.',
      ],
      audio:
        'Count holds 3, so the loop runs three rounds. Height goes 1, 3, 5, 7. Each round adds 2.',
    }),
    pickNext({
      title: 'Loop by loop',
      instructions: ['Track the boxes through each loop.', 'Tap the answer.'],
      prompt:
        'Your turn! Track the boxes through each loop, round by round. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Lines one to five. What does Nova say on line five?',
          correct_audio: 'Yes! Three rounds of adding 2. 1, 3, 5, 7. Nova says 7!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? How many rounds does count say? Add 2 for each one.',
          shown_steps: [progCard('tm1-chunk', PROGRAM_TUE.slice(0, 5), 'lines 1 to 5')],
          choices: [
            sayChoice('tm1-5', '5'),
            sayChoice('tm1-7', '7', true),
            sayChoice('tm1-3', '3'),
          ],
        },
        {
          round_audio: 'Round two. Count holds 3. Then change count by 1. Repeat count times: flash lights. How many times does Nova flash?',
          correct_audio: 'Yes! Count grew to 4 before the second loop, so Nova flashes 4 times. Sharp reading!',
          try_again_audio: 'Good thinking! Nova beeps: the change line runs before the second loop. What does count hold when the loop peeks?',
          shown_steps: [
            boxShown('tm2-box', 'count', 3),
            progCard('tm2-chunk', ['change count by 1', 'repeat count times:', '  flash lights'], 'lines 6 to 8'),
          ],
          choices: [
            timesChoice('tm2-3', 3),
            timesChoice('tm2-4', 4, true),
            timesChoice('tm2-1', 1),
          ],
        },
        {
          round_audio: 'Round three, a new program. Set count to 2. Set height to 4. Repeat count times: lower height by 1. Say height. What does Nova say?',
          correct_audio: 'Yes! Two rounds, and each takes 1 away. 4, 3, 2. Nova says 2!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: the loop runs count times. Does lower add or take away?',
          shown_steps: [progCard('tm3-prog', ['set count to 2', 'set height to 4', 'repeat count times:', '  lower height by 1', 'say height'])],
          choices: [
            sayChoice('tm3-6', '6'),
            sayChoice('tm3-3', '3'),
            sayChoice('tm3-2', '2', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a loop that counts with a box.',
        'Height starts at 1.',
        'Nova must say 5.',
      ],
      audio:
        'Now build it! Use the count box to count the loop. Height starts at 1, and the loop adds 2 each round. Rocket wants Nova to say 5.',
    }),
    pickSequence({
      title: 'Make Nova say 5',
      instructions: ['Fill both boxes first.', 'Loop, then Nova says 5.'],
      prompt:
        'Builder time! Fill the count box and the height box first. Then the repeat line, the line inside the repeat, and say height.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? A loop can only peek in the count box after it is filled.',
      correct:
        'You built it! Count holds 2, so the loop runs two rounds. Height goes 1, 3, 5. Nova says 5. Loop master!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'inside the repeat', 'line 5'],
      cards: [
        seqCard('tb-count', 'set count to 2', [0, 1]),
        seqCard('tb-height', 'set height to 1', [0, 1]),
        seqCard('tb-rep', 'repeat count times:', 2),
        seqCard('tb-chg', 'change height by 2', 3),
        seqCard('tb-say', 'say height', 4),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks closely. What do you notice? The two loops have the very same repeat line: repeat count times. But the first loop ran 3 rounds, and the second ran 4. The count box changed in between. A loop peeks in the box right when it starts!',
    }),
    body({
      paragraphs: [
        'Both loops say repeat count times.',
        'But count changed in between.',
        'So the loops ran different rounds!',
      ],
      audio:
        'Both loops say repeat count times. But count changed in between. So the loops ran a different number of rounds!',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Logbook check! Here is the nine line program again. Track both boxes, line by line.',
    }),
    // Challenge: check a logbook for the nine line program.
    table({
      audio:
        'Check Nova’s logbook for this program. For each row, is it right? Tap T for true or F for false.',
      headers: ['after', 'the logbook says', 'true?'],
      rows: [
        ['line 2', 'height is 1', '____'],
        ['line 5', 'height is 7', '____'],
        ['line 6', 'count is 3', '____'],
        ['line 9', 'count is 4', '____'],
      ],
      answers: [
        ['line 2', 'height is 1', 'T'],
        ['line 5', 'height is 7', 'T'],
        ['line 6', 'count is 3', 'F'],
        ['line 9', 'count is 4', 'T'],
      ],
      hint: 'Line 6 changes the count box.',
    }),
    h1({
      text: 'Loops? You got this!',
      accent: 'AMBER',
      audio:
        'Code Crew, you tracked two loops in a nine line program! You even noticed that one box counted both loops, and it changed in the middle. Tomorrow we add checks after the loops. Blast off!',
    }),
    body({
      paragraphs: [
        'A box can count a loop.',
        'The loop peeks when it starts.',
        'Track every round in a logbook.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: a box can count a loop, and the loop peeks in the box when it starts. Track every round in a logbook. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: checks after a loop. Which line runs, then or otherwise?
// ---------------------------------------------------------------------------
const PROGRAM_WED = [
  'set fuel to 5',
  'set height to 2',
  'repeat 2 times:',
  '  lower fuel by 1',
  '  change height by 1',
  'if fuel under 4',
  'then land',
  'otherwise say safe',
  'say height',
];

const wednesday = day({
  week: 9,
  label: 'Wednesday',
  title: 'Then or otherwise?',
  minutes: 15,
  blocks: [
    h1({
      text: 'Then or otherwise?',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a puzzle! A loop changes a box, and then a check looks at that box. Will the then line run, or the otherwise line? I have a guess, but let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Test ships use fuel as they fly.',
        'Rocket writes a program with a fuel box.',
        'A loop takes fuel away, bit by bit.',
        'Then a check looks at the fuel box.',
        'Raven asks, which line will run?',
        'You need to know the fuel first.',
      ],
      audio:
        'Test ships use fuel as they fly. Rocket writes a program with a fuel box. A loop takes fuel away, bit by bit. Then a check looks at the fuel box. Raven asks, which line will run? To answer, you need to know the fuel first.',
    }),
    // Warm-up: review Tuesday (loops in long programs).
    pickNext({
      title: 'Warm-up: loop rounds',
      instructions: ['Count the loop rounds.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you tracked loops in long programs. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 1. Repeat 3 times: change height by 1. Say height. What does Nova say?',
          correct_audio: 'Yes! 1, 2, 3, 4. Nova says 4. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count the rounds. Add 1 for each.',
          shown_steps: [progCard('ww1-prog', ['set height to 1', 'repeat 3 times:', '  change height by 1', 'say height'])],
          choices: [
            sayChoice('ww1-4', '4', true),
            sayChoice('ww1-3', '3'),
            sayChoice('ww1-1', '1'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set count to 2. Repeat count times: clap wings. How many times does Nova clap?',
          correct_audio: 'Yes! Count holds 2, so the loop runs 2 rounds. Two claps. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: peek in the count box. That is how many rounds.',
          shown_steps: [progCard('ww2-prog', ['set count to 2', 'repeat count times:', '  clap wings'])],
          choices: [
            timesChoice('ww2-1', 1),
            timesChoice('ww2-2', 2, true),
            timesChoice('ww2-3', 3),
          ],
        },
      ],
    }),
    h2({
      text: 'A check after a loop',
      image: art(chunkScene(PROGRAM_WED, [
        { from: 1, to: 2, name: 'boxes' },
        { from: 3, to: 5, name: 'loop' },
        { from: 6, to: 8, name: 'check' },
        { from: 9, to: 9, name: 'say' },
      ], { label: 'A nine line program in chunks: boxes, loop, check, say' }), 'illustration'),
      image_alt: 'A nine line program in chunks: boxes, loop, check, say',
      audio:
        'Here is Rocket’s fuel program, already split into chunks. Boxes: fuel and height. A loop with two lines inside: lower fuel by 1, and change height by 1. Then a check: if fuel under 4, then land, otherwise say safe. Last: say height.',
    }),
    body({
      paragraphs: [
        'The loop changes two boxes.',
        'Then the check reads the fuel box.',
        'Work out the fuel before the check!',
      ],
      audio:
        'The loop changes two boxes, fuel and height. Then the check looks at the fuel box. Work out the fuel first, before you read the check.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Read it with me. Set fuel to 5. Set height to 2. Repeat 2 times: lower fuel by 1, change height by 1. If fuel under 4, then land, otherwise say safe. Say height.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven says: let’s investigate. Before the loop, fuel holds 5. After two rounds, fuel holds 3. Now the check: is 3 under 4? Yes! So the check is true, the then line runs, and Nova lands. The otherwise line is skipped. Only one of the two lines ever runs.',
    }),
    body({
      paragraphs: [
        'After the loop, fuel holds 3.',
        'Is 3 under 4? Yes!',
        'So the then line runs.',
      ],
      audio:
        'After the loop, fuel holds 3. Is 3 under 4? Yes! So the check is true, and the then line runs. Nova lands.',
    }),
    pickNext({
      title: 'Which line runs?',
      instructions: ['Work out the box first.', 'Then read the check.'],
      prompt:
        'Your turn! Work out the box first. Then read the check, and tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set fuel to 5. Repeat 2 times: lower fuel by 1. After the loop, what does fuel hold?',
          correct_audio: 'Yes! 5, then 4, then 3. Fuel holds 3!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Lower takes away. How many rounds?',
          shown_steps: [progCard('wm1-chunk', ['set fuel to 5', 'repeat 2 times:', '  lower fuel by 1'], 'the loop chunk')],
          choices: [
            boxChoice('wm1-3', 'fuel', 3, true),
            boxChoice('wm1-4', 'fuel', 4),
            boxChoice('wm1-7', 'fuel', 7),
          ],
        },
        {
          round_audio: 'Round two. Fuel holds 3. If fuel under 4, then land, otherwise say safe. Which line runs?',
          correct_audio: 'Yes! 3 is under 4, so the check is true. The then line runs, and Nova lands!',
          try_again_audio: 'Good thinking! Nova beeps: is 3 under 4? A true check runs the then line.',
          shown_steps: [
            boxShown('wm2-box', 'fuel', 3),
            progCard('wm2-chunk', ['if fuel under 4', ...CHECK_LINES], 'the check chunk'),
          ],
          choices: [
            lineChoice('wm2-then', 'then land', true),
            lineChoice('wm2-other', 'otherwise say safe'),
          ],
        },
        {
          round_audio: 'Round three, level up! Now fuel starts at 9. The same loop takes away 1, two times. Then the same check. Which line runs?',
          correct_audio: 'Yes! Fuel ends at 7, and 7 is not under 4. The check is false, so the otherwise line runs. Nova says safe!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: work out the fuel first. Is that number under 4?',
          shown_steps: [progCard('wm3-prog', ['set fuel to 9', 'repeat 2 times:', '  lower fuel by 1', 'if fuel under 4', ...CHECK_LINES])],
          choices: [
            lineChoice('wm3-then', 'then land'),
            lineChoice('wm3-other', 'otherwise say safe', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a program that says safe.',
        'Fuel starts at 6 and goes down 1.',
        'Then the check runs.',
      ],
      audio:
        'Now build it! Fuel starts at 6, and one line takes 1 away. Then the check: if fuel is 5, then say safe, otherwise land. Rocket wants Nova to say safe.',
    }),
    pickSequence({
      title: 'Make Nova say safe',
      instructions: ['Get the fuel ready first.', 'Then the three check lines.'],
      prompt:
        'Builder time! Put the five lines in order. Fill the fuel box, take 1 away, then the if line, the then line, and the otherwise line.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The check looks at the fuel box. Is the fuel ready before the check?',
      correct:
        'You built it! Fuel starts at 6, goes down to 5. Is fuel 5? Yes! So Nova says safe. You wrote a check that works!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        seqCard('wb-set', 'set fuel to 6', 0),
        seqCard('wb-lower', 'lower fuel by 1', 1),
        seqCard('wb-if', 'if fuel is 5', 2),
        seqCard('wb-then', 'then say safe', 3),
        seqCard('wb-other', 'otherwise land', 4),
      ],
    }),
    h2({
      text: 'Raven has tricky ones',
      image: art(boxScene('height', ''), 'illustration'),
      image_alt: 'An empty memory box named height, waiting for a number',
      audio:
        'Raven has two tricky programs. In each one, a line changes the height box before the check. So read every line, keep the box up to date, and only then read the check.',
    }),
    // Challenge: the box changes right before the check.
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Change the box before the check.', 'Tap the line that runs.'],
      prompt:
        'Raven saved her trickiest checks! A line changes the box before the check reads it. Track the box, then tap the line that runs.',
      rounds: [
        {
          round_audio: 'Tricky one! Set height to 3. Change height by 1. If height is 3, then flash lights, otherwise land. Which line runs?',
          correct_audio: 'Yes! The box changed to 4 before the check. 4 is not 3, so the otherwise line runs. Nova lands!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. What does the box hold after the change line?',
          shown_steps: [progCard('wc1-prog', ['set height to 3', 'change height by 1', 'if height is 3', 'then flash lights', 'otherwise land'])],
          choices: [
            lineChoice('wc1-then', 'then flash lights'),
            lineChoice('wc1-other', 'otherwise land', true),
          ],
        },
        {
          round_audio: 'Tricky two! Set height to 1. Repeat 3 times: change height by 1. If height over 3, then land, otherwise say safe. Which line runs?',
          correct_audio: 'Yes! Height grows to 4, and 4 is over 3. The check is true, so Nova lands!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: count the loop rounds first. What is the height when the check runs?',
          shown_steps: [progCard('wc2-prog', ['set height to 1', 'repeat 3 times:', '  change height by 1', 'if height over 3', ...CHECK_LINES])],
          choices: [
            lineChoice('wc2-other', 'otherwise say safe'),
            lineChoice('wc2-then', 'then land', true),
          ],
        },
      ],
    }),
    h1({
      text: 'Checks after loops? Done!',
      accent: 'AMBER',
      audio:
        'Code Crew, you worked out the box first, and then you read the check. That is exactly how coders read long programs! Tomorrow, jobs join the long programs, and Nova shows us part of the auto-pilot. Blast off!',
    }),
    body({
      paragraphs: [
        'Work out the box first.',
        'Then read the check.',
        'Only one line runs: then or otherwise.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: work out the box first, then read the check. Only one line runs: then, or otherwise. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: a job called inside a loop (ten lines), and the folded outline
// of the auto-pilot job `check height` (name only, never its lines).
// ---------------------------------------------------------------------------
const CLIMB_JOB = ['job climb:', '  change height by 1', '  fly up height'];
const PROGRAM_THU = [
  ...CLIMB_JOB,
  'set height to 1',
  'set count to 3',
  'repeat count times:',
  '  do climb',
  'if height over 3',
  'then land',
  'otherwise say safe',
];

const thursday = day({
  week: 9,
  label: 'Thursday',
  title: 'A job inside a loop',
  minutes: 15,
  blocks: [
    h1({
      text: 'Ten lines with a job!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and today is a big day. We read a program that is ten lines long! It has a job, a loop, and a check, all together. The auto-pilot is built just like this. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The auto-pilot has jobs, loops, and checks.',
        'Today the crew reads a program like that.',
        'It has ten lines!',
        'Nova also has something to show the crew.',
        'It is one of the auto-pilot jobs.',
        'Raven cannot wait to see it.',
      ],
      audio:
        'The auto-pilot has jobs, loops, and checks. Today the crew reads a program built the same way. It has ten lines! Nova also has something to show the crew. It is one of the auto-pilot jobs. Raven cannot wait to see it.',
    }),
    // Warm-up: review Wednesday (then or otherwise).
    pickNext({
      title: 'Warm-up: then or otherwise',
      instructions: ['Work out the box first.', 'Tap the line that runs.'],
      prompt:
        'Warm-up time! Yesterday you worked out the box first, and then read the check. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set fuel to 2. If fuel under 3, then land, otherwise say safe. Which line runs?',
          correct_audio: 'Yes! 2 is under 3, so the then line runs. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 2 under 3?',
          shown_steps: [progCard('hw1-prog', ['set fuel to 2', 'if fuel under 3', ...CHECK_LINES])],
          choices: [
            lineChoice('hw1-then', 'then land', true),
            lineChoice('hw1-other', 'otherwise say safe'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set fuel to 5. Lower fuel by 3. If fuel is 2, then flash lights, otherwise land. Which line runs?',
          correct_audio: 'Yes! 5 take away 3 is 2. The check is true, so Nova flashes the lights. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: work out the fuel after the lower line first.',
          shown_steps: [progCard('hw2-prog', ['set fuel to 5', 'lower fuel by 3', 'if fuel is 2', 'then flash lights', 'otherwise land'])],
          choices: [
            lineChoice('hw2-other', 'otherwise land'),
            lineChoice('hw2-then', 'then flash lights', true),
          ],
        },
      ],
    }),
    h2({
      text: 'A job inside a loop',
      image: art(chunkScene(PROGRAM_THU, [
        { from: 1, to: 3, name: 'job' },
        { from: 4, to: 5, name: 'boxes' },
        { from: 6, to: 7, name: 'loop' },
        { from: 8, to: 10, name: 'check' },
      ], { label: 'A ten line program in chunks: job, boxes, loop, check' }), 'illustration'),
      image_alt: 'A ten line program in chunks: job, boxes, loop, check',
      audio:
        'Here is the ten line program in chunks. The job chunk: job climb, which adds 1 to height and flies up height. The boxes chunk: height and count. The loop chunk: repeat count times, do climb. And the check chunk: if height over 3, then land, otherwise say safe.',
    }),
    body({
      paragraphs: [
        'Do climb sits inside the loop.',
        'So the job runs every round!',
      ],
      audio:
        'Look where do climb sits. It is tucked inside the loop. So the climb job runs every single round of the loop!',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Read all ten lines with me. Job climb: change height by 1, fly up height. Set height to 1. Set count to 3. Repeat count times: do climb. If height over 3, then land, otherwise say safe.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? The job chunk sits at the top, but Nova skips it until a do line calls it. The loop runs 3 rounds, so do climb runs 3 times. Each time, the job adds 1 to height, and Nova flies up a little higher: 2, then 3, then 4.',
    }),
    body({
      paragraphs: [
        'The loop runs 3 rounds.',
        'Climb runs once each round.',
        'Height goes 2, then 3, then 4.',
      ],
      audio:
        'The loop runs 3 rounds. The climb job runs once each round. So height goes 2, then 3, then 4.',
    }),
    pickNext({
      title: 'Read the ten lines',
      instructions: ['Read one chunk at a time.', 'Tap the answer.'],
      prompt:
        'Your turn! Read the ten line program one chunk at a time. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set count to 3. Repeat count times: do climb. How many times does the climb job run?',
          correct_audio: 'Yes! Count holds 3, so the loop runs 3 rounds, and the job runs once each round. 3 times!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? The do line is inside the loop. How many rounds?',
          shown_steps: [progCard('hm1-chunk', ['set count to 3', 'repeat count times:', '  do climb'], 'the loop chunk')],
          choices: [
            timesChoice('hm1-1', 1),
            timesChoice('hm1-3', 3, true),
            timesChoice('hm1-4', 4),
          ],
        },
        {
          round_audio: 'Round two. The climb job adds 1 to height. Height starts at 1, and the job runs 3 times. After the loop, what does height hold?',
          correct_audio: 'Yes! 1, then 2, 3, 4. Height holds 4. Chunk reader!',
          try_again_audio: 'Good thinking! Nova beeps: each run of the job adds 1. Start at 1 and count up.',
          shown_steps: [
            progCard('hm2-job', CLIMB_JOB, 'the job chunk'),
            progCard('hm2-loop', ['set height to 1', 'set count to 3', 'repeat count times:', '  do climb'], 'the loop chunk'),
          ],
          choices: [
            boxChoice('hm2-3', 'height', 3),
            boxChoice('hm2-5', 'height', 5),
            boxChoice('hm2-4', 'height', 4, true),
          ],
        },
        {
          round_audio: 'Round three. Height holds 4. If height over 3, then land, otherwise say safe. Which line runs?',
          correct_audio: 'Yes! 4 is over 3, so the then line runs. Nova lands. You read all ten lines!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 4 over 3? Pick the line for that answer.',
          shown_steps: [
            boxShown('hm3-box', 'height', 4),
            progCard('hm3-chunk', ['if height over 3', ...CHECK_LINES], 'the check chunk'),
          ],
          choices: [
            lineChoice('hm3-other', 'otherwise say safe'),
            lineChoice('hm3-then', 'then land', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a job inside a loop.',
        'The wave job flashes the lights.',
        'Wave two times, then land.',
      ],
      audio:
        'Now build it! Make a job called wave that flashes the lights. Then use the count box and a loop to run the wave job two times. Then land.',
    }),
    pickSequence({
      title: 'Wave two times, then land',
      instructions: ['Job at the top, loop below.', 'Read the slot names.'],
      prompt:
        'Builder time! Six lines. The wave job goes at the top with its line inside. Then fill the count box, then the loop with do wave inside, and land last.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Read each slot name. Which card goes inside the job, and which goes inside the repeat?',
      correct:
        'You built it! The wave job waits at the top. Count holds 2, so the loop calls do wave two times. Flash, flash, and land. Ten line reader, six line builder!',
      slot_labels: ['job line', 'inside the job', 'line 1', 'line 2', 'inside the repeat', 'last line'],
      cards: [
        seqCard('hb-job', 'job wave:', 0),
        seqCard('hb-flash', 'flash lights', 1),
        seqCard('hb-set', 'set count to 2', 2),
        seqCard('hb-rep', 'repeat count times:', 3),
        seqCard('hb-do', 'do wave', 4),
        seqCard('hb-land', 'land', 5),
      ],
    }),
    h2({
      text: 'A folded auto-pilot job',
      image: art(jobScene('check height', null, { closed: true, label: 'The check height job from the auto-pilot, folded shut. Its lines are hidden.' }), 'illustration'),
      image_alt: 'The check height job, folded shut, its lines hidden',
      audio:
        'Nova projects one job from the real auto-pilot. It is the check height job! Remember our clue: the drop happens inside this job. But look, it is folded shut. We can see its name, but not its lines. Raven says: not yet. First we learn a bug hunt method. Then we open it together.',
    }),
    body({
      paragraphs: [
        'This is the check height job.',
        'The drop happens inside it.',
        'Nova keeps it folded for now.',
        'We will open it in the bug hunt!',
      ],
      audio:
        'This is the check height job. Our clue says the drop happens inside it. Nova keeps it folded for now. We will open it in the bug hunt, very soon!',
    }),
    // Challenge: true or false about the ten line program.
    table({
      audio:
        'Challenge! Think about the ten line program with the climb job. Is it true or false? Tap T for true or F for false.',
      headers: ['about the ten lines', 'true?'],
      rows: [
        ['climb runs 3 times', '____'],
        ['height ends at 3', '____'],
        ['the last climb flies up 4', '____'],
        ['Nova says safe', '____'],
      ],
      answers: [
        ['climb runs 3 times', 'T'],
        ['height ends at 3', 'F'],
        ['the last climb flies up 4', 'T'],
        ['Nova says safe', 'F'],
      ],
      hint: 'The climb job adds 1 before it flies.',
    }),
    h1({
      text: 'You read ten lines!',
      accent: 'AMBER',
      audio:
        'Code Crew, you read a ten line program with a job, a loop, and a check! And you saw the outside of the check height job. Rocket is bouncing. Tomorrow you build your own long programs. Blast off!',
    }),
    body({
      paragraphs: [
        'A do line inside a loop runs every round.',
        'Ten lines are just a few chunks.',
        'Tomorrow: your own long flights!',
      ],
      audio:
        'Remember: a do line inside a loop runs the job every round. And ten lines are just a few chunks. Tomorrow you build your own long flights. See you then!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: plan first, then two free builds of six lines (7 cards, 6 slots,
// never gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FRI = [
  ...CLIMB_JOB,
  'set height to 1',
  'repeat 2 times:',
  '  do climb',
  'if height is 3',
  'then flash lights',
  'otherwise say safe',
  'land',
];

const friday = day({
  week: 9,
  label: 'Friday',
  title: 'Build a long flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Long flight day, Crew!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Long flight day, Code Crew! Rocket here, and today you build the longest programs yet: six lines each! You plan the flight, you build it, and Nova flies it. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a challenge for the crew.',
        'Today you build six line programs!',
        'First, plan what Nova will do.',
        'Then build it and press play.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Rocket has a challenge for the crew. Today you build six line programs! First, plan what Nova will do. Then build it and press play. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (a job inside a loop).
    pickNext({
      title: 'Warm-up: job in a loop',
      instructions: ['Count the loop rounds.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday a job ran inside a loop. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The wave job flashes the lights. Repeat 2 times: do wave. How many times does Nova flash?',
          correct_audio: 'Yes! Two rounds, one wave each round. Two flashes. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: the do line is inside the loop. How many rounds?',
          shown_steps: [progCard('fw1-prog', ['job wave:', '  flash lights', 'repeat 2 times:', '  do wave'])],
          choices: [
            timesChoice('fw1-1', 1),
            timesChoice('fw1-4', 4),
            timesChoice('fw1-2', 2, true),
          ],
        },
        {
          round_audio: 'Warm-up round two. The grow job adds 1. Set height to 2. Repeat 3 times: do grow. Say height. What does Nova say?',
          correct_audio: 'Yes! 2, then 3, 4, 5. Nova says 5. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: the job runs once each round. Add 1 each time.',
          shown_steps: [progCard('fw2-prog', ['job grow:', '  change height by 1', 'set height to 2', 'repeat 3 times:', '  do grow', 'say height'])],
          choices: [
            sayChoice('fw2-5', '5', true),
            sayChoice('fw2-3', '3'),
            sayChoice('fw2-6', '6'),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows a long example',
      image: art(progScene(EXAMPLE_FRI, { label: 'Rocket example: a ten line program with a climb job, a loop, and a check' }), 'illustration'),
      image_alt: 'Rocket example: a ten line program with a job, a loop, a check',
      audio:
        'Before you build, Rocket shows his own long flight. Ten lines! A climb job, a loop that runs it two times, a check, and a landing. Read it with me.',
    }),
    code({
      lines: EXAMPLE_FRI,
      audio:
        'Job climb: change height by 1, fly up height. Set height to 1. Repeat 2 times: do climb. Height goes to 2, then 3. If height is 3, then flash lights, otherwise say safe. Height is 3, so Nova flashes the lights. Then land.',
    }),
    body({
      paragraphs: [
        'Height goes 2, then 3.',
        'Height is 3, so Nova flashes!',
        'Then Nova lands.',
      ],
      audio:
        'Height goes 2, then 3. The check asks: is height 3? Yes, so Nova flashes the lights. Then Nova lands.',
    }),
    h2({
      text: 'Plan it first',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a planning tip. Before you press play, say your plan out loud. What will be in the box? How many rounds will the loop run? Which line will the check pick? Then press play and compare. If Nova does something new, that is not a mistake to hide. That is a clue!',
    }),
    body({
      paragraphs: [
        'Say your plan out loud first.',
        'Then press play and compare.',
        'A surprise is a clue!',
      ],
      audio:
        'Say your plan out loud first. Then press play and compare. If Nova surprises you, that is a clue, not a mistake!',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your six lines are ready, press play. Nova reads your program from the top and says each line, exactly as written. Your words become Nova’s flight!',
    }),
    body({
      paragraphs: [
        'You get seven cards. Pick six.',
        'Put them in any order.',
        'Plan, press play, and compare!',
      ],
      audio:
        'You get seven cards, but only six slots. Pick your favorite six, put them in any order, say your plan, and press play!',
    }),
    freeSequence({
      title: 'Build a long flight',
      instructions: ['Drag six cards into the slots.', 'Say your plan, then press play.'],
      prompt:
        'Builder time! Drag any six cards into the six line slots, in any order you like. Say your plan out loud, then press play and listen to Nova read your program.',
      playIntro: 'Nova reads your long flight from the top. Did it match your plan?',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5', 'line 6'],
      cards: [
        freeCard('f-set', 'set height to 1', 'Set height to 1! Nova puts 1 in the height box.'),
        freeCard('f-rep', 'repeat 2 times:', 'Repeat 2 times! Nova runs the next line two times.'),
        freeCard('f-chg', 'change height by 1', 'Change height by 1! Nova adds one to the height box.'),
        freeCard('f-fly', 'fly up height', 'Fly up height! Nova peeks in the box and flies up that many spaces.'),
        freeCard('f-if', 'if height over 2', 'If height over 2! Nova peeks in the box and checks.'),
        freeCard('f-then', 'then land', 'Then land! If the check was true, Nova glides down to land.'),
        freeCard('f-flash', 'flash lights', 'Flash lights! Nova sparkles bright blue.'),
      ],
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'Nova knows a job named cheer.',
        'Cheer beeps count times.',
      ],
      audio:
        'One flight is never enough! Here comes flight number two. Nova knows a job named cheer. Inside it is one line: beep count times. Seven new cards, six slots. Plan it first!',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag six cards into the slots.', 'Say your plan, then press play.'],
      prompt:
        'Flight two! The cheer job beeps count times. Read your seven new cards, pick any six, put them in your order, say your plan, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5', 'line 6'],
      cards: [
        freeCard('f2-set', 'set count to 2', 'Set count to 2! Nova puts 2 in the count box.'),
        freeCard('f2-rep', 'repeat count times:', 'Repeat count times! Nova peeks in the count box to know how many rounds.'),
        freeCard('f2-spin', 'spin around', 'Spin around! Nova twirls in a circle.'),
        freeCard('f2-chg', 'change count by 1', 'Change count by 1! Nova adds one to the count box.'),
        freeCard('f2-do', 'do cheer', 'Do cheer! Nova runs the cheer job and beeps count times.'),
        freeCard('f2-if', 'if count is 3', 'If count is 3! Nova peeks in the count box and checks.'),
        freeCard('f2-bow', 'then take a bow', 'Then take a bow! If the check was true, Nova bows down low.', charArt('nova-hint')),
      ],
    }),
    h1({
      text: 'What long flights!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What long flights! You planned them, built them, and compared. Rocket is cheering, Raven is taking notes, and Nova is doing loops. The check height job is still folded, waiting for our bug hunt. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two long flights!',
        'Show someone your program.',
        'Tell them your plan first.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders plan and build, and today you built two long flights! Now show someone your program. Tell them your plan first, then read each line out loud. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). Read a nine line program with a grown-up,
// both predict the ending out loud, then act it out and compare. The kid keeps
// the memory box. No gradable activity; the partner box is the hand-off.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = [
  'job cheer:',
  '  clap count times',
  'set count to 1',
  'repeat 3 times:',
  '  change count by 1',
  'do cheer',
  'if count over 3',
  'then take a bow',
  'otherwise wave hello',
];

const saturday = day({
  week: 9,
  label: 'Saturday',
  title: 'Crew Quest: predict, then play',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today you both read a nine line program, you both predict the ending, and then you act it out to see who was right!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you read a nine line program.',
        'A grown-up reads it with you.',
        'You both guess the ending out loud.',
        'Then you act it out and check!',
      ],
      audio:
        'It is the weekend, Code Crew. Today you read a nine line program. A grown-up reads it with you. You both guess the ending out loud. Then you act it out and check who was right!',
    }),
    h2({
      text: 'The quest program',
      image: art(progScene(PROGRAM_SAT, { label: 'The quest program with a cheer job, a loop, and a check' }), 'illustration'),
      image_alt: 'The nine line quest program with a job, a loop, and a check',
      audio:
        'Here is the quest program. Nine lines. A cheer job that claps count times. A count box that starts at 1. A loop that adds 1, three times. Then do cheer. Then a check: if count over 3, then take a bow, otherwise wave hello.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Read it together, one chunk at a time. Job cheer: clap count times. Set count to 1. Repeat 3 times: change count by 1. Do cheer. If count over 3, then take a bow, otherwise wave hello.',
    }),
    body({
      paragraphs: [
        'Predict first, out loud.',
        'How many claps will there be?',
        'Bow or wave? Say why!',
      ],
      audio:
        'Before anyone moves, predict! How many claps will there be? Will the robot bow, or wave? Say your guess out loud, and say why. Your grown-up says a guess too.',
    }),
    h2({
      text: 'Make your memory box',
      image: art(boxScene('count', ''), 'illustration'),
      image_alt: 'An empty memory box named count',
      audio:
        'Now get your memory box from the other quests, or make a new one. A cup with a count name tag, and little papers with the numbers 1 to 5. You keep the box. Your grown-up is the robot.',
    }),
    body({
      paragraphs: [
        'Use a cup with a count tag.',
        'Use little papers for 1 to 5.',
        'You keep the box up to date.',
      ],
      audio:
        'Use a cup with a count name tag, and little papers for the numbers 1 to 5. You keep the box up to date, line by line.',
    }),
    h2({
      text: 'Raven says: read in chunks',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a tip. Read in chunks. The job chunk: skip it until do cheer. The loop chunk: swap the paper three times, one number higher each time. Then do cheer: your robot claps what the cup says. Then the check chunk: look in the cup, and decide bow or wave.',
    }),
    body({
      paragraphs: [
        'Skip the job until do cheer.',
        'Swap the paper each loop round.',
        'Then check the cup: bow or wave?',
      ],
      audio:
        'Skip the job until do cheer. Swap the paper each round of the loop. Then check the cup to decide: bow or wave?',
    }),
    h2({
      text: 'Act it out and compare',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Now act it out, line by line, just like Nova runs a program. Count every clap out loud. When the robot bows or waves, compare with your predictions. Were you right? If not, find the line where your guess and the robot went different ways. That is a great discovery!',
    }),
    body({
      paragraphs: [
        'Count every clap out loud.',
        'Did it match your prediction?',
        'If not, find the line that surprised you.',
      ],
      audio:
        'Count every clap out loud. Did it match your prediction? If not, find the line that surprised you. That is how bug hunters think!',
    }),
    h2({
      text: 'Level up: swap one number',
      audio:
        'Want to level up? Change line three to set count to 0, using a new paper. Now predict again. How many claps? Bow or wave? Then act it out. One small number can change the whole ending!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Read the nine lines with a grown-up.',
        'Both predict the ending out loud.',
        'Act it out and compare.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Read the nine lines with a grown-up, both predict the ending out loud, then act it out and compare. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your cup, your papers, and your grown-up robot.',
    }),
    body({
      paragraphs: [
        'Predict first. Then play.',
        'Count every clap together.',
        'Have fun this weekend!',
      ],
      audio:
        'Predict first, then play. Count every clap together. Have fun this weekend, Code Crew. On Monday, we learn the bug hunt method!',
    }),
  ],
});

export const week09 = week({
  num: 9,
  title: 'Read Ten Lines',
  subtitle: 'Read a long program in chunks',
  concept:
    'A long program is a few chunks: small groups of lines that each do one thing (fill the boxes, a loop, a check, a job). Read one chunk at a time, keep a logbook of the boxes, and predict the ending before the program runs.',
  // 1A-AP-09: model the way programs store and manipulate data (tracking
  //   boxes through loops, checks and jobs in a logbook).
  // 1A-AP-10: develop programs with sequences and simple loops (the loop and
  //   job builds, the six line Friday flights).
  // 1A-AP-12: develop plans that describe a program's sequence of events,
  //   goals and expected outcomes (Friday: say the plan, then play and
  //   compare; Saturday: predict the ending before acting it out).
  csta: ['1A-AP-09', '1A-AP-10', '1A-AP-12'],
  // RF.2.4: read grade-level text with accuracy and fluency (8 to 10 line
  //   programs, read chunk by chunk). 2.OA.B.2: add and subtract within 20
  //   mentally (1 plus 2 plus 2 plus 2, 5 take away 1 take away 1).
  //   SL.2.1: collaborative conversations with adults (Saturday: kid and
  //   grown-up each predict out loud, then compare and discuss).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2', 'CCSS.ELA-LITERACY.SL.2.1'],
  vocab: [
    { term: 'chunk', def: 'A small group of lines that does one thing.' },
    { term: 'predict', def: 'Say what a program will do before it runs.' },
    { term: 'loop', def: 'Lines that run again and again, a set number of times.' },
    { term: 'check', def: 'An if line. It picks the then line or the otherwise line.' },
  ],
  print_note:
    'Print this week so your coder can draw chunk brackets on long programs and keep a pencil logbook beside them.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});

// Program-length rule for this week: every program block is 8 to 10 lines
// (PLAN.md: "read and predict 8 to 10 line programs"). Chunk cards in
// prediction rounds are cards, not program blocks. build.mjs reads this.
export const week09Rules = { minProgramLines: 8, maxProgramLines: 10 };
