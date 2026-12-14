// Week 3: "Count With a Box". A `steps` memory box COUNTS. Kids start the
// box at 0, add one with `change steps by 1`, then put that line under
// `repeat 3 times:` so the box counts every round, and predict the final
// number before Nova flies. Kids still read program lines and answer by
// tapping (zero typing).
//
// Loop rule (G1 canon, Week 5 and 6 of Grade 1): a repeat line runs ALL the
// lines under it. So every repeat in this week sits BELOW the lines that run
// once, and everything under it is inside the loop. A `say steps` under the
// repeat therefore runs every round (Nova says 1, then 2, then 3).
//
// Day arc: Mon count by hand (start at 0, change by 1 after each move), Tue
// the repeat does the counting, Wed a round by round logbook (say inside the
// loop), Thu predict the final number (start, rounds, how much each round
// adds), Fri two free builds with a repeat card, Sat an offline Crew Quest
// counting real hops.
//
// Mystery (PLAN.md): Raven finds that the auto-pilot has a `steps` box that
// counts every step of a test flight, and asks what steps holds at the drop.
// The answer (steps reaches 5) is the Week 4 clue and is NOT given here.
//
// Cast (Character Bible canon): Rocket introduces each challenge, Raven asks
// what-do-you-notice and investigates, Nova runs program lines exactly as
// written and gives HINTS, never answers. Mistakes are celebrated.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, programScene, day, week,
  BOX, SAY, boxScene, traceScene, flightScene,
} from './blocks.mjs';
import { stepsPathScene } from './art-w03.mjs';

// ---------------------------------------------------------------------------
// Card helpers (same shapes as week01.mjs)
// ---------------------------------------------------------------------------
const isKeyword = (l) => /^(repeat|if|then)\b/.test(l);
const lineArt = (l, num) => art(isKeyword(l) ? KEYWORD(l, num) : LINE(l, num), 'card');
const progCards = (id, lines) =>
  lines.map((l, i) => ({ id: `${id}-l${i + 1}`, label: l, image: lineArt(l, i + 1) }));
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const lineCard = (id, label, slot, extra = {}) => ({ id, label, image: lineArt(label), correct_slot: slot, ...extra });

// ---------------------------------------------------------------------------
// Monday: count by hand. Warm-up reviews Week 2 (two boxes, copy, lower).
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set steps to 0', 'move right', 'change steps by 1', 'move right', 'change steps by 1', 'say steps'];

const monday = day({
  week: 3,
  label: 'Monday',
  title: 'A box that counts',
  minutes: 15,
  blocks: [
    h1({
      text: 'Welcome back, Code Crew!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome back, Code Crew! Rocket here, and I have an idea! This week a memory box learns to COUNT. Raven found a brand new box in the auto-pilot, and Nova is ready to fly. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven finds one more box in the auto-pilot.',
        'Its name tag says steps.',
        'Nova watches the steps box during a test flight.',
        'Each time the ship moves, steps goes up by one.',
        'The steps box is counting!',
        'Rocket wants to learn how a box can count.',
      ],
      audio:
        'Raven finds one more box in the auto-pilot program. Its name tag says steps. Nova watches the steps box during a test flight over the open field. Each time the ship moves, steps goes up by one. The steps box is counting! Rocket wants to learn how a box can count.',
    }),
    // Warm-up: review Week 2 (two boxes, copy, lower).
    pickNext({
      title: 'Warm-up: two-box powers',
      instructions: ['Read each little program.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Last week you copied boxes, lowered boxes, and tracked two boxes at once. Three quick rounds!',
      rounds: [
        {
          round_audio: 'Round one. Set height to 3. Set speed to height. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed got a copy of 3. Copy power, still charged!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Speed copies height. What is in height?',
          shown_steps: progCards('mw1', ['set height to 3', 'set speed to height', 'say speed']),
          choices: [
            sayChoice('mw1-3', '3', true),
            sayChoice('mw1-word', 'height'),
            sayChoice('mw1-0', '0'),
          ],
        },
        {
          round_audio: 'Round two. Set height to 6. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! 6 take away 2 is 4. Lower power, still charged!',
          try_again_audio: 'Good try! Nova beeps: here is a hint. Lower takes away. Count back from the set number.',
          shown_steps: progCards('mw2', ['set height to 6', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('mw2-8', '8'),
            sayChoice('mw2-4', '4', true),
            sayChoice('mw2-6', '6'),
          ],
        },
        {
          round_audio: 'Round three. Set height to 5. Set speed to height. Lower height by 2. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed kept its copy of 5. The lower line only touched height. Two-box champion!',
          try_again_audio: 'Great thinking, keep going! Nova beeps: which box does the lower line name? Which box does Nova say?',
          shown_steps: progCards('mw3', ['set height to 5', 'set speed to height', 'lower height by 2', 'say speed']),
          choices: [
            sayChoice('mw3-3', '3'),
            sayChoice('mw3-7', '7'),
            sayChoice('mw3-5', '5', true),
          ],
        },
      ],
    }),
    h2({
      text: 'A box that counts',
      image: art(stepsPathScene(3), 'illustration'),
      image_alt: 'A test ship moves right 3 steps and the steps box holds 3',
      audio:
        'Look at Nova’s picture of the test flight. The ship starts on the green square. It moves right one step, then another, then another. Under each step is a number: 1, 2, 3. And the steps box holds 3. The box counted every step!',
    }),
    body({
      paragraphs: [
        'The ship moves one step at a time.',
        'After each step, the box adds one.',
        'Three steps, so the box holds 3.',
      ],
      audio:
        'The ship moves one step at a time. After each step, the steps box adds one. Three steps, so the box holds 3.',
    }),
    h2({
      text: 'Start at zero',
      image: art(boxScene('steps', 0, { label: 'A memory box named steps holding 0' }), 'illustration'),
      image_alt: 'A memory box named steps holding 0',
      audio:
        'Before you count anything, you start at zero. That is the first line of every counter: set steps to 0. Zero means nothing counted yet.',
    }),
    body({
      paragraphs: [
        'Set steps to 0 starts the count.',
        'Zero means nothing counted yet.',
        'Change steps by 1 counts one more.',
      ],
      audio:
        'Set steps to 0 starts the count. Zero means nothing counted yet. Then change steps by 1 counts one more, every time it runs.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read this counter with me. Line one: set steps to 0. Line two: move right. Line three: change steps by 1. Line four: move right. Line five: change steps by 1. Line six: say steps. Touch each line. What will Nova say?',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven says: look closely. Every move right line has a change steps by 1 line right after it. Move, count. Move, count. The move lines do not touch the box. Only the change lines do. Two change lines, so steps holds 2, and Nova says 2.',
    }),
    body({
      paragraphs: [
        'Move, count. Move, count.',
        'Only the change lines touch the box.',
        'So Nova says 2.',
      ],
      audio:
        'Move, count. Move, count. Only the change lines touch the box, so the box holds 2, and Nova says 2.',
    }),
    pickNext({
      title: 'Count the steps',
      instructions: ['Count the change lines.', 'Tap what Nova says.'],
      prompt:
        'Your turn! Each program counts with the steps box. Track the box line by line, then tap what Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Move right. Change steps by 1. Say steps. What does Nova say?',
          correct_audio: 'Yes! One step, one count. Nova says 1. You read your first counter!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? The box starts at 0. How many change lines add to it?',
          shown_steps: progCards('mm1', ['set steps to 0', 'move right', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('mm1-0', '0'),
            sayChoice('mm1-1', '1', true),
            sayChoice('mm1-2', '2'),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 0. Change steps by 1. Change steps by 1. Change steps by 1. Say steps. What does Nova say?',
          correct_audio: 'Yes! 0, then 1, 2, 3. Three change lines, three counts. Nova says 3!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: count the change lines on your fingers.',
          shown_steps: progCards('mm2', ['set steps to 0', 'change steps by 1', 'change steps by 1', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('mm2-3', '3', true),
            sayChoice('mm2-1', '1'),
            sayChoice('mm2-4', '4'),
          ],
        },
        {
          round_audio: 'Round three, level up! Set steps to 2. Change steps by 1. Change steps by 1. Say steps. What does Nova say?',
          correct_audio: 'Yes! The box started at 2, then counted up to 3, then 4. Nova says 4. Sharp eyes!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: look at the set line. Where does the box start this time?',
          shown_steps: progCards('mm3', ['set steps to 2', 'change steps by 1', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('mm3-2', '2'),
            sayChoice('mm3-3', '3'),
            sayChoice('mm3-4', '4', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a one-step counter.',
        'Start at 0. Move, count, then say.',
      ],
      audio:
        'Now build a one-step counter. Start the box at 0. Then move, then count, then Nova says the count.',
    }),
    pickSequence({
      title: 'Build a one-step counter',
      instructions: ['Read each card.', 'Start at 0. Move, count, then say.'],
      prompt:
        'Builder time! Put the four lines in order: start the box at 0, move right, count one, and say steps.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? A counter always starts at 0. Which card does that?',
      correct:
        'You built it! Steps starts at 0, Nova moves right, the box counts 1, and Nova says 1. A perfect counter!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('mb-set', 'set steps to 0', 0),
        lineCard('mb-move', 'move right', 1),
        lineCard('mb-count', 'change steps by 1', 2),
        lineCard('mb-say', 'say steps', 3),
      ],
    }),
    // Challenge: check a logbook of the Monday counter.
    table({
      audio:
        'Logbook check! The program is: set steps to 0, move right, change steps by 1, move right, change steps by 1, say steps. For each row, is the logbook right? Tap T for true or F for false.',
      headers: ['after', 'steps holds', 'true?'],
      rows: [
        ['line 1', '0', '____'],
        ['line 2', '1', '____'],
        ['line 3', '1', '____'],
        ['line 4', '2', '____'],
        ['line 5', '2', '____'],
      ],
      answers: [
        ['line 1', '0', 'T'],
        ['line 2', '1', 'F'],
        ['line 3', '1', 'T'],
        ['line 4', '2', 'F'],
        ['line 5', '2', 'T'],
      ],
      hint: 'Only change lines add to the box.',
    }),
    h2({
      text: 'So many lines!',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Rocket scratches his head. To count 3 steps, we need a move line and a change line three times. What about 10 steps? That is so many lines! Rocket says: there has to be a faster way. Do you remember a Grade 1 power that runs lines again and again? We will use it tomorrow!',
    }),
    body({
      paragraphs: [
        'Counting ten steps takes so many lines.',
        'Is there a faster way?',
        'We find out tomorrow!',
      ],
      audio:
        'Counting ten steps would take twenty lines. Is there a faster way? We find out tomorrow!',
    }),
    h1({
      text: 'Your box can count!',
      accent: 'AMBER',
      audio:
        'Code Crew, you taught a memory box to count! You started at zero, you added one after every step, and you checked a logbook. Rocket is doing a happy dance. Blast off!',
    }),
    body({
      paragraphs: [
        'Set steps to 0 starts the count.',
        'Change steps by 1 counts one more.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: set steps to 0 starts the count, and change steps by 1 counts one more. Tomorrow we find a faster way to count. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: the repeat does the counting (`repeat 3 times:` over
// `change steps by 1`). Starting at 0 and adding 1, the count matches the
// repeat number.
// ---------------------------------------------------------------------------
const PROGRAM_TUE = ['set steps to 0', 'repeat 3 times:', 'move right', 'change steps by 1'];

const tuesday = day({
  week: 3,
  label: 'Tuesday',
  title: 'Repeat does the counting',
  minutes: 15,
  blocks: [
    h1({
      text: 'Repeat and count!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I have an idea! Yesterday our counter needed so many lines. Today we bring back a Grade 1 power to do the counting for us. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket counted steps the long way yesterday.',
        'It took so many lines!',
        'Raven remembers a power from Grade 1.',
        'A repeat line runs the lines under it.',
        'Can a repeat and a box work together?',
        'Nova beeps. Let us test it!',
      ],
      audio:
        'Rocket counted steps the long way yesterday. It took so many lines! Then Raven remembers a power from Grade 1. A repeat line runs the lines under it, again and again. Can a repeat and a memory box work together? Nova beeps. Let us test it!',
    }),
    // Warm-up: review Monday (count by hand).
    pickNext({
      title: 'Warm-up: count by hand',
      instructions: ['Count the change lines.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Yesterday you counted with change lines. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Change steps by 1. Change steps by 1. Say steps. What does Nova say?',
          correct_audio: 'Yes! Two change lines, so Nova says 2. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: start at 0, and add 1 for each change line.',
          shown_steps: progCards('tw1', ['set steps to 0', 'change steps by 1', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('tw1-1', '1'),
            sayChoice('tw1-2', '2', true),
            sayChoice('tw1-0', '0'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 3. Change steps by 1. Say steps. What does Nova say?',
          correct_audio: 'Yes! The box started at 3 and counted one more. Nova says 4. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: where does the box start? Then add one.',
          shown_steps: progCards('tw2', ['set steps to 3', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('tw2-4', '4', true),
            sayChoice('tw2-1', '1'),
            sayChoice('tw2-3', '3'),
          ],
        },
      ],
    }),
    h2({
      text: 'Repeat and a box',
      image: art(programScene(PROGRAM_TUE, { label: 'The program: set steps to 0, repeat 3 times, move right, change steps by 1' }), 'illustration'),
      image_alt: 'The program: set steps to 0, repeat 3 times, move right, change steps by 1',
      audio:
        'Here is the short way. Line one: set steps to 0. Line two, the golden line: repeat 3 times. The repeat runs ALL the lines under it, three whole times. So Nova moves right and counts, moves right and counts, moves right and counts.',
    }),
    body({
      paragraphs: [
        'The repeat runs all the lines under it.',
        'Move, count. Move, count. Move, count.',
        'Steps ends at 3!',
      ],
      audio:
        'The repeat runs all the lines under it. Move, count. Move, count. Move, count. Three rounds, so steps ends at 3!',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Read it with me. Line one: set steps to 0. Line two: repeat 3 times. Line three: move right. Line four: change steps by 1. Lines three and four live under the repeat, so they run three times. What does steps hold at the end?',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? Yesterday we needed seven lines to count 3 steps. Today we need only four! And look at the numbers. The box started at 0, and each round added 1. Three rounds, and the box holds 3. The count matches the repeat number.',
    }),
    body({
      paragraphs: [
        'Start at 0. Add 1 each round.',
        'The count matches the repeat number!',
      ],
      audio:
        'Start at 0, and add 1 each round. Then the count matches the repeat number. Three rounds, 3 steps!',
    }),
    pickNext({
      title: 'Count with repeat',
      instructions: ['Read the repeat number.', 'Tap what steps holds at the end.'],
      prompt:
        'Your turn! Each program counts with a repeat. Read the repeat number, then tap what the steps box holds at the end.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 2 times: change steps by 1. What does the steps box hold at the end?',
          correct_audio: 'Yes! Two rounds, one count each round. The box holds 2!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? How many rounds does the repeat run?',
          shown_steps: progCards('tm1', ['set steps to 0', 'repeat 2 times:', 'change steps by 1']),
          choices: [
            boxChoice('tm1-1', 'steps', 1),
            boxChoice('tm1-2', 'steps', 2, true),
            boxChoice('tm1-3', 'steps', 3),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 0. Repeat 4 times: move right, change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Four rounds, four moves, four counts. The box holds 4!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: each round adds 1. Read the repeat number.',
          shown_steps: progCards('tm2', ['set steps to 0', 'repeat 4 times:', 'move right', 'change steps by 1']),
          choices: [
            boxChoice('tm2-1', 'steps', 1),
            boxChoice('tm2-5', 'steps', 5),
            boxChoice('tm2-4', 'steps', 4, true),
          ],
        },
        {
          round_audio: 'Round three, level up! Set steps to 1. Repeat 3 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! The box started at 1, then 2, 3, 4. It did not start at 0 this time. Counting champion!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: look at the set line. Where does the box start?',
          shown_steps: progCards('tm3', ['set steps to 1', 'repeat 3 times:', 'change steps by 1']),
          choices: [
            boxChoice('tm3-4', 'steps', 4, true),
            boxChoice('tm3-3', 'steps', 3),
            boxChoice('tm3-1', 'steps', 1),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a counter with a repeat.',
        'Count 3 steps the short way.',
      ],
      audio:
        'Now build a counter with a repeat. Count 3 steps the short way: start at 0, and let the repeat do the rest.',
    }),
    // Inside the repeat, move and count may come in either order: both
    // programs move 3 times and end with steps at 3.
    pickSequence({
      title: 'Build a repeat counter',
      instructions: ['Start at 0 on top.', 'Put the repeat above the lines it runs.'],
      prompt:
        'Builder time! Put the four lines in order: start the box at 0, then the repeat, then the two lines it runs. The move and count lines can go in either order!',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? A repeat runs the lines under it. Which lines should it run?',
      correct:
        'You built it! Steps starts at 0, and the repeat moves and counts three times. The box holds 3. Four lines, three steps!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('tb-set', 'set steps to 0', 0),
        lineCard('tb-rep', 'repeat 3 times:', 1),
        lineCard('tb-move', 'move right', 2, { acceptable_slots: [2, 3] }),
        lineCard('tb-count', 'change steps by 1', 3, { acceptable_slots: [2, 3] }),
      ],
    }),
    h2({
      text: 'Set goes above the repeat',
      image: charArt('nova-hint'),
      image_alt: charAlt('nova-hint'),
      audio:
        'Nova beeps: I found a pattern! The set steps to 0 line always sits ABOVE the repeat. It runs once, at the start. What if it slid under the repeat? Then it would run every round, and put the box back to 0 every single time!',
    }),
    body({
      paragraphs: [
        'The set line runs once, at the start.',
        'Under the repeat, it would run every round!',
      ],
      audio:
        'The set line runs once, at the start. If it were under the repeat, it would run every round, and the count would start over each time.',
    }),
    // Challenge: a set line inside the loop, and a change by 2.
    pickNext({
      title: 'Tricky counters!',
      instructions: ['Find the lines under the repeat.', 'Tap what steps holds at the end.'],
      prompt:
        'Raven has two tricky counters for super readers. Find every line under the repeat before you tap!',
      rounds: [
        {
          round_audio: 'Tricky one! Repeat 3 times: set steps to 0, change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Every round, the set line puts the box back to 0, then it counts to 1. It ends at 1, not 3. What a sneaky bug!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. The set line is under the repeat. What does it do every round?',
          shown_steps: progCards('tk1', ['repeat 3 times:', 'set steps to 0', 'change steps by 1']),
          choices: [
            boxChoice('tk1-3', 'steps', 3),
            boxChoice('tk1-1', 'steps', 1, true),
            boxChoice('tk1-0', 'steps', 0),
          ],
        },
        {
          round_audio: 'Tricky two! Set steps to 0. Repeat 2 times: change steps by 2. What does steps hold at the end?',
          correct_audio: 'Yes! Each round adds 2. Two rounds: 2, then 4. The box holds 4!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: look at the number at the end of the change line. Each round adds that much.',
          shown_steps: progCards('tk2', ['set steps to 0', 'repeat 2 times:', 'change steps by 2']),
          choices: [
            boxChoice('tk2-2', 'steps', 2),
            boxChoice('tk2-3', 'steps', 3),
            boxChoice('tk2-4', 'steps', 4, true),
          ],
        },
      ],
    }),
    table({
      audio:
        'Last check! Read each program. At the end, does steps hold 3? Tap T for true or F for false. Watch out: one program never counts at all.',
      headers: ['program', 'steps ends at 3?'],
      rows: [
        ['set steps to 0, repeat 3 times: change steps by 1', '____'],
        ['set steps to 0, repeat 2 times: change steps by 1', '____'],
        ['set steps to 1, repeat 2 times: change steps by 1', '____'],
        ['set steps to 0, repeat 3 times: move right', '____'],
      ],
      answers: [
        ['set steps to 0, repeat 3 times: change steps by 1', 'T'],
        ['set steps to 0, repeat 2 times: change steps by 1', 'F'],
        ['set steps to 1, repeat 2 times: change steps by 1', 'T'],
        ['set steps to 0, repeat 3 times: move right', 'F'],
      ],
      hint: 'Only a change line makes the count grow.',
    }),
    h1({
      text: 'Repeat counted for you!',
      accent: 'AMBER',
      audio:
        'Code Crew, you put a repeat and a memory box together, and the box counted every round! You even spotted a sneaky set line inside a repeat. Tomorrow, Nova keeps a logbook of every round. Blast off!',
    }),
    body({
      paragraphs: [
        'The repeat runs the lines under it.',
        'A change line inside counts every round.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: the repeat runs the lines under it, and a change line inside the repeat counts every round. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: a round by round logbook. `say steps` under the repeat runs
// every round, so Nova says 1, then 2, then 3.
// ---------------------------------------------------------------------------
const PROGRAM_WED = ['set steps to 0', 'repeat 3 times:', 'move right', 'change steps by 1', 'say steps'];
const PROGRAM_WED_CHECK = ['set steps to 2', 'repeat 3 times:', 'move right', 'change steps by 2'];

const wednesday = day({
  week: 3,
  label: 'Wednesday',
  title: 'Round by round',
  minutes: 15,
  blocks: [
    h1({
      text: 'Watch every round!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a new puzzle! The repeat runs so fast, it is hard to see what the box does each round. I have an idea: let Nova slow it down. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Nova flies a test loop over the open field.',
        'Raven wants to watch the steps box closely.',
        'What does it hold after each round?',
        'Rocket says a logbook can show every round.',
        'Nova projects a round by round logbook.',
      ],
      audio:
        'Nova flies a test loop over the open field. Raven wants to watch the steps box closely. What does it hold after each round of the repeat? Rocket says a logbook can show every round. So Nova projects a round by round logbook, big and bright.',
    }),
    // Warm-up: review Tuesday (the repeat does the counting).
    pickNext({
      title: 'Warm-up: repeat and count',
      instructions: ['Read the repeat number.', 'Tap what steps holds.'],
      prompt:
        'Warm-up time! Yesterday the repeat did the counting. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Repeat 3 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Three rounds, three counts. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: how many rounds does the repeat run?',
          shown_steps: progCards('ww1', ['set steps to 0', 'repeat 3 times:', 'change steps by 1']),
          choices: [
            boxChoice('ww1-3', 'steps', 3, true),
            boxChoice('ww1-0', 'steps', 0),
            boxChoice('ww1-1', 'steps', 1),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 2. Repeat 2 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 2, then 3, then 4. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: where does the box start? Then add one each round.',
          shown_steps: progCards('ww2', ['set steps to 2', 'repeat 2 times:', 'change steps by 1']),
          choices: [
            boxChoice('ww2-2', 'steps', 2),
            boxChoice('ww2-4', 'steps', 4, true),
            boxChoice('ww2-3', 'steps', 3),
          ],
        },
      ],
    }),
    h2({
      text: 'A logbook for every round',
      image: art(traceScene(['start', 'round 1', 'round 2', 'round 3'], ['0', '1', '2', '3'], { boxName: 'steps', label: 'A round by round logbook: steps holds 0 at the start, then 1, 2, and 3' }), 'scene'),
      image_alt: 'A logbook: steps holds 0, then 1, 2, and 3 after each round',
      audio:
        'Nova projects the round by round logbook. At the start, steps holds 0. After round 1, it holds 1. After round 2, it holds 2. After round 3, it holds 3. One row for every round of the repeat.',
    }),
    body({
      paragraphs: [
        'One row for the start.',
        'One row for every round.',
        'The box grows by one each row.',
      ],
      audio:
        'One row for the start. One row for every round of the repeat. The box grows by one on each row.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Now a new program. Line one: set steps to 0. Line two: repeat 3 times. Line three: move right. Line four: change steps by 1. Line five: say steps. Lines three, four, and five are all under the repeat. So what does Nova say, and how many times?',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven says: let’s investigate. The say steps line is under the repeat too! So Nova says a number every single round. Round 1: move, count to 1, say 1. Round 2: move, count to 2, say 2. Round 3: move, count to 3, say 3. Nova says 1, 2, 3. The last thing Nova says is 3.',
    }),
    body({
      paragraphs: [
        'Say steps is under the repeat too.',
        'Nova says a number every round.',
        'Nova says 1, then 2, then 3.',
      ],
      audio:
        'Say steps is under the repeat too, so Nova says a number every round. Nova says 1, then 2, then 3. The last number is 3.',
    }),
    pickNext({
      title: 'What does Nova say last?',
      instructions: ['Track the box round by round.', 'Tap the LAST number Nova says.'],
      prompt:
        'Your turn! In each program, Nova says a number every round. Track the box round by round, then tap the last number Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 2 times: change steps by 1, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! Nova says 1, then 2. The last number is 2!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Make a logbook row for each round.',
          shown_steps: progCards('wm1', ['set steps to 0', 'repeat 2 times:', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('wm1-1', '1'),
            sayChoice('wm1-3', '3'),
            sayChoice('wm1-2', '2', true),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 5. Repeat 2 times: change steps by 1, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! The box started at 5. Nova says 6, then 7. The last number is 7!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: where does the box start? Add one for each round.',
          shown_steps: progCards('wm2', ['set steps to 5', 'repeat 2 times:', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('wm2-7', '7', true),
            sayChoice('wm2-6', '6'),
            sayChoice('wm2-2', '2'),
          ],
        },
        {
          round_audio: 'Round three, level up! Set steps to 0. Repeat 3 times: change steps by 2, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! Nova counts by twos: 2, 4, 6. The last number is 6. Skip counting champion!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: each round adds the number at the end of the change line.',
          shown_steps: progCards('wm3', ['set steps to 0', 'repeat 3 times:', 'change steps by 2', 'say steps']),
          choices: [
            sayChoice('wm3-3', '3'),
            sayChoice('wm3-6', '6', true),
            sayChoice('wm3-4', '4'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a counting song.',
        'Nova must say 1, then 2, then 3.',
      ],
      audio:
        'Now build a counting song. Rocket wants Nova to say 1, then 2, then 3. Careful: should Nova count first, or say first?',
    }),
    pickSequence({
      title: 'Make Nova say 1, 2, 3',
      instructions: ['Read each card.', 'Nova must say 1, then 2, then 3.'],
      prompt:
        'Builder time! Put the four lines in order so Nova says 1, then 2, then 3. Think about what happens inside each round.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? In round 1, should the box count before Nova says it?',
      correct:
        'You built it! Steps starts at 0. Each round, the box counts first, then Nova says it: 1, 2, 3. What a counting song!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('wb-set', 'set steps to 0', 0),
        lineCard('wb-rep', 'repeat 3 times:', 1),
        lineCard('wb-count', 'change steps by 1', 2),
        lineCard('wb-say', 'say steps', 3),
      ],
    }),
    h2({
      text: 'Logbook check',
      image: charArt('nova-hint'),
      image_alt: charAlt('nova-hint'),
      audio:
        'Nova wrote a round by round logbook for a new program, and wants you to check it. This counter starts at 2, and counts by twos. Bug hunters check every row!',
    }),
    body({
      paragraphs: [
        'This counter starts at 2.',
        'Each round adds 2.',
        'Check every row of the logbook.',
      ],
      audio:
        'This counter starts at 2, and each round adds 2. Check every row of Nova’s logbook, one at a time.',
    }),
    code({
      lines: PROGRAM_WED_CHECK,
      audio:
        'Here is the program. Line one: set steps to 2. Line two: repeat 3 times. Line three: move right. Line four: change steps by 2. Track the box after the start, and after every round.',
    }),
    // Challenge: check a round by round logbook (start 2, add 2, 3 rounds).
    table({
      audio:
        'Logbook check! For each row, is the number right? Tap T for true or F for false.',
      headers: ['after', 'steps holds', 'true?'],
      rows: [
        ['start', '2', '____'],
        ['round 1', '4', '____'],
        ['round 2', '5', '____'],
        ['round 3', '8', '____'],
      ],
      answers: [
        ['start', '2', 'T'],
        ['round 1', '4', 'T'],
        ['round 2', '5', 'F'],
        ['round 3', '8', 'T'],
      ],
      hint: 'Every round adds the same amount.',
    }),
    h1({
      text: 'Round by round experts!',
      accent: 'AMBER',
      audio:
        'Code Crew, you tracked a box round by round, you built a counting song, and you checked Nova’s logbook like a real bug hunter! Tomorrow, Rocket asks a big question: can you know the final number before Nova even flies? Blast off!',
    }),
    body({
      paragraphs: [
        'A logbook shows every round.',
        'Lines under the repeat run every round.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a logbook shows every round, and every line under the repeat runs every round. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: predict the final number (where it starts, how many rounds, how
// much each round adds). Raven asks what the auto-pilot steps box holds at
// the drop: the question is set up here and answered in Week 4.
// ---------------------------------------------------------------------------
const PROGRAM_THU = ['set steps to 1', 'repeat 3 times:', 'move right', 'change steps by 1'];

const thursday = day({
  week: 3,
  label: 'Thursday',
  title: 'Predict the final number',
  minutes: 15,
  blocks: [
    h1({
      text: 'Predict the number!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, with a big question. Can we know the final number in the box BEFORE Nova flies? I think we can. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a big question for the crew.',
        'Can we know the final number before Nova flies?',
        'Raven says yes, if we read closely.',
        'Look at where the box starts.',
        'Look at the repeat and the change line.',
        'Then we can predict the end!',
      ],
      audio:
        'Rocket has a big question for the crew. Can we know the final number before Nova even flies? Raven says yes, if we read closely. Look at where the box starts. Look at the repeat number, and the change line. Then we can predict the end!',
    }),
    // Warm-up: review Wednesday (say inside the loop, round by round).
    pickNext({
      title: 'Warm-up: round by round',
      instructions: ['Track each round.', 'Tap the LAST number Nova says.'],
      prompt:
        'Warm-up time! Yesterday Nova said a number every round. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Repeat 2 times: change steps by 1, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! Nova says 1, then 2. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: make a logbook row for each round.',
          shown_steps: progCards('hw1', ['set steps to 0', 'repeat 2 times:', 'change steps by 1', 'say steps']),
          choices: [
            sayChoice('hw1-2', '2', true),
            sayChoice('hw1-1', '1'),
            sayChoice('hw1-0', '0'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 1. Repeat 2 times: change steps by 2, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! Start at 1, then 3, then 5. Nova says 3, then 5. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: where does the box start, and how much does each round add?',
          shown_steps: progCards('hw2', ['set steps to 1', 'repeat 2 times:', 'change steps by 2', 'say steps']),
          choices: [
            sayChoice('hw2-3', '3'),
            sayChoice('hw2-4', '4'),
            sayChoice('hw2-5', '5', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Three things to read',
      image: art(programScene(['set steps to 2', 'repeat 3 times:', 'change steps by 1'], { label: 'The program: set steps to 2, repeat 3 times, change steps by 1' }), 'illustration'),
      image_alt: 'The program: set steps to 2, repeat 3 times, change steps by 1',
      audio:
        'To predict the final number, read three things. One: where does the box start? Here, at 2. Two: how many rounds? The repeat says 3. Three: how much does each round add? The change line says 1. So start at 2, and count on 1, 3 times: 3, 4, 5. The box ends at 5.',
    }),
    body({
      paragraphs: [
        'Where does the box start?',
        'How many rounds does the repeat run?',
        'How much does each round add?',
      ],
      audio:
        'Where does the box start? How many rounds does the repeat run? How much does each round add? Read those three things, and you can predict the end.',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Try it on this program. Line one: set steps to 1. Line two: repeat 3 times. Line three: move right. Line four: change steps by 1. Where does it start? How many rounds? How much each round? Predict the final number before you read on!',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven checks the prediction. The box starts at 1. The repeat runs 3 rounds. Each round adds 1. So: 2, 3, 4. The box ends at 4. And the move right line? It does not touch the box at all, so we can skip it when we count.',
    }),
    body({
      paragraphs: [
        'Start at 1. Three rounds. Add 1 each.',
        'The box ends at 4.',
        'The move line does not touch the box.',
      ],
      audio:
        'Start at 1. Three rounds. Add 1 each round. The box ends at 4. The move line does not touch the box, so it does not change the count.',
    }),
    pickNext({
      title: 'Predict the final number',
      instructions: ['Read the start, rounds, and change.', 'Tap what steps holds at the end.'],
      prompt:
        'Your turn! Predict each final number. Read where the box starts, how many rounds, and how much each round adds.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 2. Repeat 2 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 2, two rounds, add 1 each: 3, 4. The box holds 4!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Start at the set number, then count on once for each round.',
          shown_steps: progCards('hm1', ['set steps to 2', 'repeat 2 times:', 'change steps by 1']),
          choices: [
            boxChoice('hm1-2', 'steps', 2),
            boxChoice('hm1-4', 'steps', 4, true),
            boxChoice('hm1-3', 'steps', 3),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 0. Repeat 3 times: change steps by 2. What does steps hold at the end?',
          correct_audio: 'Yes! Count by twos, three times: 2, 4, 6. The box holds 6!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: this change line adds more than 1 each round.',
          shown_steps: progCards('hm2', ['set steps to 0', 'repeat 3 times:', 'change steps by 2']),
          choices: [
            boxChoice('hm2-3', 'steps', 3),
            boxChoice('hm2-5', 'steps', 5),
            boxChoice('hm2-6', 'steps', 6, true),
          ],
        },
        {
          round_audio: 'Round three, level up! Set steps to 3. Repeat 3 times: move right, change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 3, three rounds: 4, 5, 6. The move line did not trick you. Prediction pro!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: skip the line that does not touch the box. Then count on from the start.',
          shown_steps: progCards('hm3', ['set steps to 3', 'repeat 3 times:', 'move right', 'change steps by 1']),
          choices: [
            boxChoice('hm3-6', 'steps', 6, true),
            boxChoice('hm3-3', 'steps', 3),
            boxChoice('hm3-4', 'steps', 4),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a counter that ends with 6.',
        'Nova must say 6 last.',
      ],
      audio:
        'Now build a counter that ends with 6. Nova must say 6 as the very last number. Use the cards to plan it.',
    }),
    pickSequence({
      title: 'End with 6',
      instructions: ['Read each card.', 'The last number Nova says is 6.'],
      prompt:
        'Builder time! Put the four lines in order: start at 2, repeat 2 times, add 2, and say steps. Nova will say 4, then 6.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The set line runs once. Which lines should run every round?',
      correct:
        'You built it! Steps starts at 2. Round 1: add 2, say 4. Round 2: add 2, say 6. You predicted it and built it!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('hb-set', 'set steps to 2', 0),
        lineCard('hb-rep', 'repeat 2 times:', 1),
        lineCard('hb-count', 'change steps by 2', 2),
        lineCard('hb-say', 'say steps', 3),
      ],
    }),
    h2({
      text: 'Raven wonders',
      image: art(flightScene(), 'illustration'),
      image_alt: 'A test ship flight path that drops down at the same spot',
      audio:
        'Raven looks at the flight map again, and thinks very hard. The auto-pilot has a steps box that counts every step of the flight. The ship always drops at the same spot. So Raven wonders: when the ship drops, what number is in the steps box? Nova beeps: interesting! Next week we will find out.',
    }),
    body({
      paragraphs: [
        'The auto-pilot counts steps too.',
        'What does steps hold at the drop?',
        'Next week we find out!',
      ],
      audio:
        'The auto-pilot counts steps too. What does the steps box hold when the ship drops? Raven writes the question in her notebook. Next week we find out!',
    }),
    // Challenge: predict the end of five programs, including one that lowers.
    pickNext({
      title: 'Tricky predictions!',
      instructions: ['Read every line.', 'Tap the answer.'],
      prompt:
        'Raven has two tricky predictions for super readers. Read every name tag and every first word!',
      rounds: [
        {
          round_audio: 'Tricky one! Set steps to 0. Set count to 0. Repeat 2 times: change steps by 1, change count by 2, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! The say line names steps, and steps counts by ones: 1, 2. Count did not trick you!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Which box does the say line name? Follow only that box.',
          shown_steps: progCards('hk1', ['set steps to 0', 'set count to 0', 'repeat 2 times:', 'change steps by 1', 'change count by 2', 'say steps']),
          choices: [
            sayChoice('hk1-4', '4'),
            sayChoice('hk1-2', '2', true),
            sayChoice('hk1-3', '3'),
          ],
        },
        {
          round_audio: 'Tricky two! Set steps to 4. Repeat 2 times: lower steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Lower takes away each round: 3, then 2. A box can count down too!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: read the first word of the line under the repeat.',
          shown_steps: progCards('hk2', ['set steps to 4', 'repeat 2 times:', 'lower steps by 1']),
          choices: [
            boxChoice('hk2-6', 'steps', 6),
            boxChoice('hk2-2', 'steps', 2, true),
            boxChoice('hk2-3', 'steps', 3),
          ],
        },
      ],
    }),
    table({
      audio:
        'Last check! Read each program. At the end, does steps hold 4? Tap T for true or F for false.',
      headers: ['program', 'steps ends at 4?'],
      rows: [
        ['set steps to 1, repeat 3 times: change steps by 1', '____'],
        ['set steps to 0, repeat 2 times: change steps by 2', '____'],
        ['set steps to 2, repeat 3 times: change steps by 1', '____'],
        ['set steps to 0, repeat 3 times: change steps by 1', '____'],
      ],
      answers: [
        ['set steps to 1, repeat 3 times: change steps by 1', 'T'],
        ['set steps to 0, repeat 2 times: change steps by 2', 'T'],
        ['set steps to 2, repeat 3 times: change steps by 1', 'F'],
        ['set steps to 0, repeat 3 times: change steps by 1', 'F'],
      ],
      hint: 'Start, then count on once for each round.',
    }),
    h1({
      text: 'Prediction pros!',
      accent: 'AMBER',
      audio:
        'Code Crew, you predicted final numbers before Nova even flew! Start, rounds, and how much each round adds. Raven has a new question about the auto-pilot, and tomorrow you build your own counting flights. Blast off!',
    }),
    body({
      paragraphs: [
        'Read where the box starts.',
        'Read the rounds and the change line.',
        'Then predict the end!',
        'Tomorrow: your own flights!',
      ],
      audio:
        'Remember: read where the box starts, read the rounds, and read the change line. Then predict the end! Tomorrow you build your own flights. See you then!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free counting builds (free_sequence: 5 cards, 4 slots, never
// gradable), each with a repeat card, and different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set steps to 0', 'set height to 2', 'fly up height', 'repeat 3 times:', 'move right', 'change steps by 1'];

const friday = day({
  week: 3,
  label: 'Friday',
  title: 'Build counting flights',
  minutes: 15,
  blocks: [
    h1({
      text: 'Flight day, Code Crew!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Flight day, Code Crew! Rocket here, and today is building day! You get to write your own counting flights, with a golden repeat card, and Nova will fly them. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a surprise for the crew.',
        'Today you write two counting flights!',
        'Each flight has a repeat card.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Rocket has a surprise for the crew. Today, you write two counting flights! Each flight has a golden repeat card. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (predict the final number).
    pickNext({
      title: 'Warm-up: predict it',
      instructions: ['Read the start, rounds, and change.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you predicted final numbers. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 1. Repeat 2 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 1, then 2, then 3. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: start at the set number and count on once each round.',
          shown_steps: progCards('fw1', ['set steps to 1', 'repeat 2 times:', 'change steps by 1']),
          choices: [
            boxChoice('fw1-2', 'steps', 2),
            boxChoice('fw1-3', 'steps', 3, true),
            boxChoice('fw1-1', 'steps', 1),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 0. Repeat 4 times: change steps by 2, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! 2, 4, 6, 8. Nova says 8 last. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: count by the number in the change line, once for each round.',
          shown_steps: progCards('fw2', ['set steps to 0', 'repeat 4 times:', 'change steps by 2', 'say steps']),
          choices: [
            sayChoice('fw2-4', '4'),
            sayChoice('fw2-8', '8', true),
            sayChoice('fw2-6', '6'),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(programScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set steps to 0, set height to 2, fly up height, repeat 3 times, move right, change steps by 1' }), 'illustration'),
      image_alt: 'Rocket example flight program with six lines',
      audio:
        'Before you build, Rocket shows you his own counting flight. Six lines, with two boxes! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set steps to 0. Line two: set height to 2. Line three: fly up height. Nova flies up 2. Line four: repeat 3 times. Lines five and six are under it: move right, change steps by 1. Nova moves right 3 times, and steps counts to 3. Your flights can be totally different!',
    }),
    body({
      paragraphs: [
        'Nova flies up 2 spaces.',
        'Then Nova moves right 3 times.',
        'The steps box counts to 3!',
      ],
      audio:
        'Nova flies up 2 spaces. Then the repeat runs 3 rounds, so Nova moves right 3 times, and the steps box counts to 3!',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about the golden repeat card? It runs every card under it. So where you put the repeat changes everything! Put it near the top, and lots of lines repeat. Put it near the bottom, and only a few lines repeat.',
    }),
    body({
      paragraphs: [
        'The repeat runs every card under it.',
        'Where you put it changes the flight!',
      ],
      audio:
        'The repeat runs every card under it. So where you put the repeat changes the whole flight. Try it high, then try it low!',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four lines are ready, press play. Nova reads your program top to bottom and flies every line, exactly as written, round after round. Your words become Nova’s flight!',
    }),
    body({
      paragraphs: [
        'You get five cards. Pick four.',
        'Put them in any order.',
        'Press play and watch Nova count!',
      ],
      audio:
        'You get five cards, but only four slots. Pick your favorite four, put them in any order, and press play. Then watch Nova fly and count!',
    }),
    freeSequence({
      title: 'Build a counting flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your counting flight.',
      playIntro: 'Nova reads your counting flight from the top. Here comes round one!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-set', label: 'set steps to 0', say: 'Set steps to 0! Nova starts the count at zero.', image: lineArt('set steps to 0') },
        { id: 'f-rep', label: 'repeat 3 times:', say: 'Repeat 3 times! Nova runs every line under this card three whole times.', image: lineArt('repeat 3 times:') },
        { id: 'f-move', label: 'move right', say: 'Move right! Nova zooms one step to the right.', image: lineArt('move right') },
        { id: 'f-count', label: 'change steps by 1', say: 'Change steps by 1! Nova adds one to the steps box.', image: lineArt('change steps by 1') },
        { id: 'f-say', label: 'say steps', say: 'Say steps! Nova peeks in the steps box and says the number out loud.', image: lineArt('say steps') },
      ],
    }),
    body({
      paragraphs: [
        'You wrote a counting flight!',
        'Did Nova count the way you planned?',
        'If not, that is a clue. Try again!',
      ],
      audio:
        'You wrote a real counting flight! Did Nova count the way you planned? If not, that is not a mistake to hide. That is a clue! Move your repeat card and try again.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'This time the count box beeps.',
        'Can you make Nova beep 5 times?',
      ],
      audio:
        'Here comes flight number two, with five new cards and the count box. Here is a challenge, if you want it: can you make Nova beep 5 times at the end? Or build any flight you like!',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: set count to 1, repeat 2 times, change count by 2, beep count times, flash lights. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-set', label: 'set count to 1', say: 'Set count to 1! Nova puts 1 in the count box.', image: lineArt('set count to 1') },
        { id: 'f2-rep', label: 'repeat 2 times:', say: 'Repeat 2 times! Nova runs every line under this card two whole times.', image: lineArt('repeat 2 times:') },
        { id: 'f2-chg', label: 'change count by 2', say: 'Change count by 2! Nova adds two to the count box.', image: lineArt('change count by 2') },
        { id: 'f2-beep', label: 'beep count times', say: 'Beep count times! Nova peeks in the count box and beeps that many times.', image: lineArt('beep count times') },
        { id: 'f2-flash', label: 'flash lights', say: 'Flash lights! Nova sparkles bright blue.', image: lineArt('flash lights') },
      ],
    }),
    h1({
      text: 'What a flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a flight! Rocket is cheering, Raven is taking notes, and Nova is still counting loops. Remember Raven’s question: what does the steps box hold when the test ship drops? Next week we hunt for the answer. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two counting flights!',
        'Show someone your program.',
        'Predict the final number together.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two counting flights! Now go show someone your program. Read each line out loud, and predict the final number together. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). A paper steps box counts real hops. The
// grown-up hops, the kid keeps the count. Level up: predict first.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = ['set steps to 0', 'repeat 3 times:', 'hop forward', 'change steps by 1'];

const saturday = day({
  week: 3,
  label: 'Saturday',
  title: 'Crew Quest: count the hops',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today YOU keep the steps box, and your grown-up becomes a hopping robot!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you make a real steps box.',
        'You need a cup and some paper.',
        'You also need a grown-up helper.',
        'They hop. You keep the count.',
      ],
      audio:
        'It is the weekend, Code Crew. Today you make a real steps box. You need a cup and some paper. You also need a grown-up helper, and a safe, open space to hop in. They hop, and you keep the count.',
    }),
    h2({
      text: 'Make your steps box',
      image: art(boxScene('steps', '', { label: 'An empty memory box named steps' }), 'illustration'),
      image_alt: 'An empty memory box named steps',
      audio:
        'Here is how to make your steps box. Find a cup or a small box. Make a paper name tag that says steps, and stick it on the front. Then write the numbers 0, 1, 2, 3, 4, and 5 on little squares of paper. Do not forget the zero!',
    }),
    body({
      paragraphs: [
        'Find a cup or a small box.',
        'Write steps on a paper name tag.',
        'Write 0 to 5 on little papers.',
      ],
      audio:
        'Find a cup or a small box. Write steps on a paper name tag and stick it on. Then write the numbers 0 to 5 on little papers. Your steps box is ready!',
    }),
    h2({
      text: 'The quest program',
      image: art(programScene(PROGRAM_SAT, { label: 'The quest program: set steps to 0, repeat 3 times, hop forward, change steps by 1' }), 'illustration'),
      image_alt: 'The quest program with four lines',
      audio:
        'Here is the quest program. Four lines. Read them with me first: set steps to 0. Repeat 3 times. Hop forward. Change steps by 1. The two lines under the repeat run every round.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Line one: set steps to 0. Put the 0 paper in your cup. Line two: repeat 3 times. Get ready for three rounds! Line three: hop forward. Your grown-up hops one hop. Line four: change steps by 1. You swap in the next number. Then back up to the repeat for the next round!',
    }),
    body({
      paragraphs: [
        'Put 0 in the cup.',
        'Each round: your grown-up hops once.',
        'Then you swap in the next number.',
      ],
      audio:
        'Put the 0 paper in the cup. Each round, your grown-up hops forward once. Then you swap in the next number. Three rounds in all.',
    }),
    h2({
      text: 'Raven says: predict first',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. Before anyone hops, predict! Where does the box start? How many rounds? How much does each round add? Say your prediction out loud. Then run the program and check the cup at the end. Did it match?',
    }),
    body({
      paragraphs: [
        'Predict the final number first.',
        'Then run the program.',
        'Check the cup. Did it match?',
      ],
      audio:
        'Predict the final number first. Then run the program, round by round. Check the cup at the end. Did it match your prediction?',
    }),
    h2({
      text: 'Level up: swap the roles',
      audio:
        'Want to level up your quest? Change the repeat to 4 times, or 5 times. Predict again, then run it again. Then swap roles: you hop, and your grown-up keeps the steps box. Watch closely. Does your grown-up swap the paper after every single hop?',
    }),
    body({
      paragraphs: [
        'Try repeat 4 times, or 5 times.',
        'Then swap roles with your grown-up.',
        'Check every count. Robots are exact!',
      ],
      audio:
        'Try repeat 4 times, or 5 times. Then swap roles with your grown-up, and check every count. Robots are exact!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Make a steps box with a grown-up.',
        'Predict the final number first.',
        'Count every hop with your paper box.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Make a steps box, predict the final number, and count every hop with your paper box. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your cup, your number papers, and your hopping grown-up robot. Nova is cheering you on.',
    }),
    body({
      paragraphs: [
        'Predict, then hop and count.',
        'Swap roles and do it again.',
        'Have fun this weekend!',
      ],
      audio:
        'Predict, then hop and count. Swap roles and do it again. Have fun this weekend, Code Crew. On Monday, we hunt for the number in the steps box!',
    }),
  ],
});

export const week03 = week({
  num: 3,
  title: 'Count With a Box',
  subtitle: 'A steps box counts every round',
  concept:
    'A memory box can count. Set steps to 0 before a repeat, put change steps by 1 under the repeat, and the box adds one every round. To predict the final number, read where the box starts, how many rounds the repeat runs, and how much each round adds.',
  // 1A-AP-09: model the way programs store and manipulate data with numbers
  // (a steps box that counts). 1A-AP-10: develop programs with sequences and
  // simple loops (repeat builds and the Friday counting flights).
  csta: ['1A-AP-09', '1A-AP-10'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line and card is read by the kid). 2.OA.B.2: add within 20 mentally
  // (counting on by ones and twos to predict the final number).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'counter', def: 'A memory box that adds one each time something happens.' },
    { term: 'round', def: 'One run of the lines under a repeat.' },
    { term: 'predict', def: 'Work out what will happen before the program runs.' },
  ],
  print_note:
    'Print this week so your coder can keep a round by round pencil logbook of the steps box.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
