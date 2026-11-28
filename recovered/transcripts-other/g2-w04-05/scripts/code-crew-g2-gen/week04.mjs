// Week 4: "Loop Logbooks". The last free week. Kids trace loops lap by lap in
// a logbook, meet a repeat counted by a box (`repeat steps times:`), and
// catch an off-by-one bug (a loop that runs 4 laps when 5 were needed). The
// mystery clue lands: Nova's flight logbooks show the test ship drops on the
// lap where the `steps` box reaches 5 (Thursday: one logbook; Saturday: every
// logbook, and the drop follows the box, not the lap number).
//
// Loop convention (see art-w04.mjs): the lines a repeat runs are PUSHED IN
// with two leading spaces ('  change steps by 1'). A line that is not pushed
// in runs once, after the loop. Card art draws pushed-in lines beside a gold
// bar; code blocks show the indent as written.
//
// Day arc: Mon a logbook row per lap, Tue say inside the loop and two boxes
// in one loop, Wed repeat steps times, Thu off by one plus the clue logbook,
// Fri two free loop flights, Sat an offline Crew Quest where the kid is the
// auto-pilot's steps box.
//
// Cast (Character Bible canon): Rocket introduces each challenge, Raven asks
// what-do-you-notice and investigates, Nova (the AI drone-bird) runs program
// lines exactly as written, keeps the logbook, and gives HINTS, never
// answers. Mistakes are celebrated. Try-again lines point at where to look,
// they never state the answer.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, day, week,
  BOX, SAY, boxScene,
} from './blocks.mjs';
import { LOOPLINE, LAPS, loopScene, lapLogScene, lapFlightScene, isPushedIn, isKeywordLine } from './art-w04.mjs';

// ---------------------------------------------------------------------------
// Card helpers
// ---------------------------------------------------------------------------
// One program line as card art: pushed-in loop lines, keyword lines, plain.
const lineArt = (l, num) =>
  art(isPushedIn(l) ? LOOPLINE(l, num) : isKeywordLine(l) ? KEYWORD(l, num) : LINE(l, num), 'card');
// A program shown as numbered line cards (warm-ups, prediction rounds).
const progCards = (id, lines) =>
  lines.map((l, i) => ({ id: `${id}-l${i + 1}`, label: l, image: lineArt(l, i + 1) }));
// Choice cards. Exactly one per round passes correct: true.
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const lapChoice = (id, n, correct = false) => ({
  id, label: String(n), is_correct: correct, image: art(LAPS(n), 'card'),
});
// A build card (no line number: the kid decides the order).
const buildCard = (id, label, slot) => ({
  id, label, image: lineArt(label),
  ...(Array.isArray(slot) ? { acceptable_slots: slot } : { correct_slot: slot }),
});
const freeCard = (id, label, say, image) => ({ id, label, say, image: image ?? lineArt(label) });

// ---------------------------------------------------------------------------
// Monday: a logbook row for every lap (review Week 3: steps counts in a loop).
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set steps to 0', 'repeat 3 times:', '  change steps by 1', '  move right', 'land'];
const PROGRAM_MON_CHECK = ['set steps to 2', 'repeat 3 times:', '  change steps by 1', '  move right'];

const monday = day({
  week: 4,
  label: 'Monday',
  title: 'A logbook for every lap',
  minutes: 15,
  blocks: [
    h1({
      text: 'Welcome to Week 4, Crew!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to Week 4, Code Crew! Rocket here, and I have an idea! This week we follow loops lap by lap, and we keep a logbook for every single lap. Raven thinks the logbooks might hold a clue about the auto-pilot. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The test ships are flying again this week.',
        'The auto-pilot flies each ship in laps.',
        'Nova writes down every lap in a logbook.',
        'Raven wants to read those logbooks.',
        'Maybe the logbooks hold a clue about the drop.',
        'First, the crew practices with small loops.',
      ],
      audio:
        'The test ships are flying again this week. The auto-pilot flies each ship in laps, around and around the same little loop of lines. Nova writes down every lap in a logbook. Raven wants to read those logbooks. Maybe the logbooks hold a clue about the drop. First, the crew practices with small loops.',
    }),
    // Warm-up: review Week 3 (a steps box counts inside repeat 3 times).
    pickNext({
      title: 'Warm-up: count with a box',
      instructions: ['Read each little program.', 'Tap what the steps box holds.'],
      prompt:
        'Warm-up time! Last week the steps box counted inside a repeat. Read each program, then tap what the steps box holds at the very end.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 3 times: change steps by 1. What does the steps box hold at the end?',
          correct_audio: 'Yes! Three laps, and each lap adds 1. The steps box holds 3. Your counting power still works!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Count the laps. Each lap adds 1.',
          shown_steps: progCards('mw1', ['set steps to 0', 'repeat 3 times:', '  change steps by 1']),
          choices: [
            boxChoice('mw1-1', 'steps', 1),
            boxChoice('mw1-3', 'steps', 3, true),
            boxChoice('mw1-4', 'steps', 4),
          ],
        },
        {
          round_audio: 'Round two. This time steps starts at 2. Repeat 3 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 2, then 3, 4, 5. The steps box holds 5. Warmed up!',
          try_again_audio: 'Good try! Nova beeps: here is a hint. Look at the first line. The box does not start at 0 this time.',
          shown_steps: progCards('mw2', ['set steps to 2', 'repeat 3 times:', '  change steps by 1']),
          choices: [
            boxChoice('mw2-3', 'steps', 3),
            boxChoice('mw2-6', 'steps', 6),
            boxChoice('mw2-5', 'steps', 5, true),
          ],
        },
      ],
    }),
    h2({
      text: 'Lines inside the loop',
      image: art(loopScene(PROGRAM_MON, { label: 'The program: set steps to 0, repeat 3 times, change steps by 1 and move right pushed in, then land' }), 'illustration'),
      image_alt: 'A program with two lines pushed in under a repeat line',
      audio:
        'Look closely at this program. Two lines are pushed in, under the golden repeat line. Pushed-in lines are inside the loop. Nova runs them once every lap. The land line is not pushed in. It sits outside the loop, so Nova runs it only once, at the very end.',
    }),
    body({
      paragraphs: [
        'The pushed-in lines are inside the loop.',
        'Nova runs them once every lap.',
        'Land is not pushed in.',
        'So Nova lands once, at the end.',
      ],
      audio:
        'The pushed-in lines are inside the loop. Nova runs them once every lap. Land is not pushed in. So Nova lands only once, at the very end. Coders push lines in so everyone can see what the loop runs.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read it with me. Line one: set steps to 0. Line two: repeat 3 times. Lines three and four are pushed in: change steps by 1, and move right. Nova runs those two lines three times. Line five: land. Touch each line as I read it again.',
    }),
    h2({
      text: 'A logbook for every lap',
      image: art(lapLogScene({ headers: ['lap', 'steps'], rows: [['start', '0'], ['lap 1', '1'], ['lap 2', '2'], ['lap 3', '3']], label: 'A lap logbook: steps holds 0 at the start, then 1, 2, and 3' }), 'scene'),
      image_alt: 'A lap logbook: steps holds 0, then 1, 2, and 3',
      audio:
        'Nova projects a lap logbook. It has one row for every lap. At the start, the steps box holds 0. After lap 1, it holds 1. After lap 2, it holds 2. After lap 3, it holds 3. Then the loop is done, and Nova lands.',
    }),
    body({
      paragraphs: [
        'A loop logbook has one row per lap.',
        'After lap 1, steps holds 1.',
        'After lap 3, steps holds 3.',
      ],
      audio:
        'A loop logbook has one row for every lap. After lap 1, steps holds 1. After lap 3, steps holds 3. Bug hunters read logbooks row by row.',
    }),
    pickNext({
      title: 'Where does steps end?',
      instructions: ['Follow the loop lap by lap.', 'Tap the answer.'],
      prompt:
        'Your turn! Keep a lap logbook in your head. Follow the loop lap by lap, then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 4 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Four laps, one more each lap: 1, 2, 3, 4. The steps box holds 4. Great tracking!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Look at the repeat line. How many laps?',
          shown_steps: progCards('mm1', ['set steps to 0', 'repeat 4 times:', '  change steps by 1']),
          choices: [
            boxChoice('mm1-3', 'steps', 3),
            boxChoice('mm1-4', 'steps', 4, true),
            boxChoice('mm1-5', 'steps', 5),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 5. Repeat 2 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 5, then 6, then 7. Two laps, two adds. The steps box holds 7!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: start with the number from line one, then add one for each lap.',
          shown_steps: progCards('mm2', ['set steps to 5', 'repeat 2 times:', '  change steps by 1']),
          choices: [
            boxChoice('mm2-5', 'steps', 5),
            boxChoice('mm2-6', 'steps', 6),
            boxChoice('mm2-7', 'steps', 7, true),
          ],
        },
        {
          round_audio: 'Round three, level up! Set steps to 1. Repeat 2 times: change steps by 2. Then say steps, not pushed in. What does Nova say?',
          correct_audio: 'Yes! 1, then 3, then 5. Each lap added 2, and Nova says 5 once, after the loop. Loop master!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: look at the number at the end of the change line. How much does each lap add?',
          shown_steps: progCards('mm3', ['set steps to 1', 'repeat 2 times:', '  change steps by 2', 'say steps']),
          choices: [
            sayChoice('mm3-3', '3'),
            sayChoice('mm3-5', '5', true),
            sayChoice('mm3-4', '4'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a loop flight.',
        'Nova moves right 3 times.',
        'Then Nova lands, just once.',
      ],
      audio:
        'Now build a loop flight! Rocket wants the steps box to count 3 laps while Nova moves right 3 times. Then Nova lands, just once. The pushed-in cards go right under the repeat card.',
    }),
    pickSequence({
      title: 'Build a three lap flight',
      instructions: ['Pushed-in cards go under the repeat.', 'Land goes last.'],
      prompt:
        'Builder time! Put the five cards in order. The two pushed-in cards go right under the repeat card, and land goes at the very end.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Which cards have the gold bar? They belong right under the repeat.',
      correct:
        'You built it! Steps starts at 0, the loop runs 3 laps, and each lap Nova counts one and moves right. Then Nova lands once. The two pushed-in cards can swap places and it still works!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        buildCard('mb-set', 'set steps to 0', 0),
        buildCard('mb-rep', 'repeat 3 times:', 1),
        buildCard('mb-chg', '  change steps by 1', [2, 3]),
        buildCard('mb-move', '  move right', [2, 3]),
        buildCard('mb-land', 'land', 4),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven taps her wrist computer. What do you notice? When steps starts at 0, the logbook number matches the lap number. Lap 1, steps is 1. Lap 2, steps is 2. But if steps starts at 2, every row is 2 more. Look closely at where the box starts!',
    }),
    body({
      paragraphs: [
        'Start at 0, and steps matches the lap.',
        'Start at 2, and steps is 2 ahead.',
        'Always check where the box starts.',
      ],
      audio:
        'Start at 0, and steps matches the lap number. Start at 2, and steps is always 2 ahead. So always check where the box starts!',
    }),
    // Challenge: check a lap logbook when the box does not start at 0.
    code({
      lines: PROGRAM_MON_CHECK,
      audio:
        'Logbook time! Read this program. Set steps to 2. Repeat 3 times, with two pushed-in lines: change steps by 1, and move right. Track the steps box after every lap.',
    }),
    table({
      audio:
        'Check the logbook! The program is: set steps to 2, then repeat 3 times, change steps by 1, move right. For each row, is the number right? Tap T for true or F for false.',
      headers: ['after', 'steps holds', 'true?'],
      rows: [
        ['start', '2', '____'],
        ['lap 1', '3', '____'],
        ['lap 2', '5', '____'],
        ['lap 3', '5', '____'],
      ],
      answers: [
        ['start', '2', 'T'],
        ['lap 1', '3', 'T'],
        ['lap 2', '5', 'F'],
        ['lap 3', '5', 'T'],
      ],
      hint: 'Each lap adds 1 to the box.',
    }),
    h1({
      text: 'You tracked every lap!',
      accent: 'AMBER',
      audio:
        'Code Crew, you tracked a loop lap by lap, and you checked a whole lap logbook! Rocket is doing loop-de-loops. Tomorrow, Nova speaks inside the loop. Blast off!',
    }),
    body({
      paragraphs: [
        'Pushed-in lines run every lap.',
        'A logbook has a row per lap.',
        'Check where the box starts.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: pushed-in lines run every lap. A loop logbook has one row for every lap. And always check where the box starts. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: say inside the loop (Nova speaks every lap) + two boxes in one
// loop, two logbook columns.
// ---------------------------------------------------------------------------
const PROGRAM_TUE = ['set steps to 0', 'repeat 3 times:', '  change steps by 1', '  say steps'];
const PROGRAM_TUE_TWO = ['set steps to 0', 'set height to 2', 'repeat 3 times:', '  change steps by 1', '  change height by 1'];
const PROGRAM_TUE_CHECK = ['set steps to 0', 'set height to 5', 'repeat 3 times:', '  change steps by 1', '  lower height by 1'];

const tuesday = day({
  week: 4,
  label: 'Tuesday',
  title: 'Say it every lap',
  minutes: 15,
  blocks: [
    h1({
      text: 'Say it every lap!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I have an idea! What if Nova says the number out loud on every lap? Then we could hear the loop count. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket wants to hear the auto-pilot count.',
        'He puts a say line inside the loop.',
        'Now Nova will speak on every lap.',
        'Raven gets her notebook ready.',
        'She wants to write down every number.',
      ],
      audio:
        'Rocket wants to hear the auto-pilot count. He puts a say line inside the loop. Now Nova will speak on every lap. Raven gets her notebook ready. She wants to write down every number Nova says.',
    }),
    // Warm-up: review Monday (a logbook row per lap; land runs once).
    pickNext({
      title: 'Warm-up: lap by lap',
      instructions: ['Follow the loop.', 'Tap what steps holds.'],
      prompt:
        'Warm-up time! Yesterday you tracked loops lap by lap. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Repeat 2 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Two laps, two adds. Steps holds 2. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count the laps in the repeat line.',
          shown_steps: progCards('tw1', ['set steps to 0', 'repeat 2 times:', '  change steps by 1']),
          choices: [
            boxChoice('tw1-2', 'steps', 2, true),
            boxChoice('tw1-1', 'steps', 1),
            boxChoice('tw1-3', 'steps', 3),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 3. Repeat 2 times: change steps by 1. Then land. What does steps hold when Nova lands?',
          correct_audio: 'Yes! 3, then 4, then 5. Land is not pushed in, so it runs once, after the loop. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: start from line one. The land line is not pushed in, so it is not a lap.',
          shown_steps: progCards('tw2', ['set steps to 3', 'repeat 2 times:', '  change steps by 1', 'land']),
          choices: [
            boxChoice('tw2-4', 'steps', 4),
            boxChoice('tw2-5', 'steps', 5, true),
            boxChoice('tw2-6', 'steps', 6),
          ],
        },
      ],
    }),
    h2({
      text: 'Nova speaks every lap',
      image: art(loopScene(PROGRAM_TUE, { label: 'The program: set steps to 0, repeat 3 times, change steps by 1 and say steps pushed in' }), 'illustration'),
      image_alt: 'A loop with say steps pushed in under the repeat',
      audio:
        'Look! This time the say line is pushed in. It is inside the loop. So Nova says the steps box on every lap. Lap 1, Nova says 1. Lap 2, Nova says 2. Lap 3, Nova says 3.',
    }),
    body({
      paragraphs: [
        'The say line is inside the loop.',
        'So Nova speaks on every lap.',
        'Nova says 1, then 2, then 3.',
      ],
      audio:
        'The say line is inside the loop. So Nova speaks on every lap. Nova says 1, then 2, then 3. You can hear the loop count!',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Read it with me. Line one: set steps to 0. Line two: repeat 3 times. Line three, pushed in: change steps by 1. Line four, pushed in: say steps. Count along with Nova: 1, 2, 3!',
    }),
    h2({
      text: 'Two boxes, one loop',
      image: art(lapLogScene({ headers: ['lap', 'steps', 'height'], rows: [['start', '0', '2'], ['lap 1', '1', '3'], ['lap 2', '2', '4'], ['lap 3', '3', '5']], label: 'A lap logbook with two columns: steps goes 0, 1, 2, 3 and height goes 2, 3, 4, 5' }), 'scene'),
      image_alt: 'A lap logbook with a steps column and a height column',
      audio:
        'A loop can change two boxes. This program sets steps to 0 and height to 2. Then, every lap, it adds 1 to steps and adds 1 to height. Nova gives each box its own column in the logbook. Steps goes 0, 1, 2, 3. Height goes 2, 3, 4, 5.',
    }),
    body({
      paragraphs: [
        'A logbook can track two boxes.',
        'Each box gets its own column.',
        'Both boxes grow by 1 each lap.',
      ],
      audio:
        'A logbook can track two boxes. Each box gets its own column. In this loop, both boxes grow by 1 each lap. Read one column at a time.',
    }),
    pickNext({
      title: 'What does Nova say last?',
      instructions: ['Nova speaks every lap.', 'Tap the last number Nova says.'],
      prompt:
        'Your turn! In each program, Nova speaks inside the loop. Follow every lap, then tap the very last number Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 4 times: change steps by 1, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! Nova says 1, 2, 3, 4. The last number is 4. Great listening!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? How many laps, and what does each lap add?',
          shown_steps: progCards('tm1', ['set steps to 0', 'repeat 4 times:', '  change steps by 1', '  say steps']),
          choices: [
            sayChoice('tm1-1', '1'),
            sayChoice('tm1-4', '4', true),
            sayChoice('tm1-5', '5'),
          ],
        },
        {
          round_audio: 'Round two. A height box! Set height to 1. Repeat 3 times: change height by 1, say height. What is the last number Nova says?',
          correct_audio: 'Yes! Nova says 2, 3, 4. The last number is 4. The box started at 1, and you spotted it!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: where does the height box start? Add one for each lap.',
          shown_steps: progCards('tm2', ['set height to 1', 'repeat 3 times:', '  change height by 1', '  say height']),
          choices: [
            sayChoice('tm2-3', '3'),
            sayChoice('tm2-4', '4', true),
            sayChoice('tm2-1', '1'),
          ],
        },
        {
          round_audio: 'Round three, super tricky! Set steps to 0. Repeat 2 times: say steps FIRST, then change steps by 1. What is the last number Nova says?',
          correct_audio: 'Yes! Nova speaks before the box changes. Lap 1, Nova says 0. Lap 2, Nova says 1. Order matters inside a loop too!',
          try_again_audio: 'Wow, this one is sneaky! Nova beeps: which pushed-in line comes first? What is in the box right then?',
          shown_steps: progCards('tm3', ['set steps to 0', 'repeat 2 times:', '  say steps', '  change steps by 1']),
          choices: [
            sayChoice('tm3-2', '2'),
            sayChoice('tm3-1', '1', true),
            sayChoice('tm3-0', '0'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a counting flight.',
        'Nova must say 1, then 2.',
        'Steps starts at 0.',
      ],
      audio:
        'Build a counting flight! Rocket wants Nova to say 1, then 2. The steps box starts at 0. Think carefully: should Nova add one first, or speak first?',
    }),
    pickSequence({
      title: 'Build a counting flight',
      instructions: ['Make Nova say 1, then 2.', 'Pushed-in cards go under the repeat.'],
      prompt:
        'Builder time! Put the four cards in order so Nova says 1, and then 2. Watch the order of the two pushed-in cards.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? If Nova speaks before the box changes, what does Nova say first?',
      correct:
        'You built it! Steps starts at 0. Each lap adds 1, then Nova speaks. Nova says 1, then 2. Perfect counting!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        buildCard('tb-set', 'set steps to 0', 0),
        buildCard('tb-rep', 'repeat 2 times:', 1),
        buildCard('tb-chg', '  change steps by 1', 2),
        buildCard('tb-say', '  say steps', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks closely at the two-box logbook. What do you notice? Each column tells its own story. You can read the steps column all the way down, then the height column all the way down. One box can even go down while the other goes up!',
    }),
    body({
      paragraphs: [
        'Read one column at a time.',
        'One box can go up.',
        'The other box can go down!',
      ],
      audio:
        'Read one column at a time. One box can go up, and the other box can go down. Let us check a logbook like that.',
    }),
    // Challenge: a two-column logbook where one box goes up and one goes down.
    code({
      lines: PROGRAM_TUE_CHECK,
      audio:
        'Logbook time! Set steps to 0. Set height to 5. Repeat 3 times, with two pushed-in lines: change steps by 1, and lower height by 1. Steps goes up. Height goes down.',
    }),
    table({
      audio:
        'Check the two-column logbook! The program is: set steps to 0, set height to 5, then repeat 3 times, change steps by 1, lower height by 1. Is each row right? Tap T for true or F for false.',
      headers: ['after', 'steps', 'height', 'true?'],
      rows: [
        ['lap 1', '1', '4', '____'],
        ['lap 2', '2', '4', '____'],
        ['lap 3', '3', '2', '____'],
      ],
      answers: [
        ['lap 1', '1', '4', 'T'],
        ['lap 2', '2', '4', 'F'],
        ['lap 3', '3', '2', 'T'],
      ],
      hint: 'Steps goes up 1. Height goes down 1.',
    }),
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Read every line carefully.', 'Check the name tags.'],
      prompt:
        'Raven has two tricky programs with two boxes. Read every line, and check the name tags!',
      rounds: [
        {
          round_audio: 'Tricky one! Set steps to 0. Set height to 5. Repeat 2 times: change steps by 1, lower height by 1. What does the height box hold at the end?',
          correct_audio: 'Yes! Height goes 5, then 4, then 3. The steps box did not trick you!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Follow only the height column. Which line changes height?',
          shown_steps: progCards('tk1', ['set steps to 0', 'set height to 5', 'repeat 2 times:', '  change steps by 1', '  lower height by 1']),
          choices: [
            boxChoice('tk1-3', 'height', 3, true),
            boxChoice('tk1-5', 'height', 5),
            boxChoice('tk1-2', 'height', 2),
          ],
        },
        {
          round_audio: 'Tricky two! Set height to 2. Set steps to 0. Repeat 3 times: change steps by 1. Then say height, not pushed in. What does Nova say?',
          correct_audio: 'Yes! The loop only changed steps. Height was never touched, so Nova says 2. Amazing detective work!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: does any pushed-in line touch the height box?',
          shown_steps: progCards('tk2', ['set height to 2', 'set steps to 0', 'repeat 3 times:', '  change steps by 1', 'say height']),
          choices: [
            sayChoice('tk2-2', '2', true),
            sayChoice('tk2-3', '3'),
            sayChoice('tk2-5', '5'),
          ],
        },
      ],
    }),
    h1({
      text: 'Nova counted every lap!',
      accent: 'AMBER',
      audio:
        'Code Crew, you heard the loop count, and you tracked two boxes at once! Raven filled a whole page of her notebook. Tomorrow, a box gets to decide how many laps. Blast off!',
    }),
    body({
      paragraphs: [
        'A say line in the loop speaks every lap.',
        'Each box gets its own column.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: a say line inside the loop speaks on every lap. In a logbook, each box gets its own column. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: repeat steps times. A box decides how many laps the loop runs.
// ---------------------------------------------------------------------------
const PROGRAM_WED = ['set steps to 3', 'repeat steps times:', '  flash lights', 'land'];
const PROGRAM_WED_CHECK = ['set steps to 2', 'set height to 1', 'repeat steps times:', '  change height by 2', 'say height'];

const wednesday = day({
  week: 4,
  label: 'Wednesday',
  title: 'Repeat steps times',
  minutes: 15,
  blocks: [
    h1({
      text: 'A box can count laps!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a puzzle! Nova found a repeat line with no number in it at all. Instead it has the name of a box. How many laps will it run? Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Nova finds a new kind of repeat line.',
        'It does not say 3 times or 4 times.',
        'It says repeat steps times.',
        'Rocket scratches his head.',
        'How many laps is that?',
        'Raven smiles. Look inside the steps box!',
      ],
      audio:
        'Nova finds a new kind of repeat line in the auto-pilot. It does not say 3 times or 4 times. It says repeat steps times. Rocket scratches his head. How many laps is that? Raven smiles. Look inside the steps box!',
    }),
    // Warm-up: review Tuesday (say inside the loop speaks every lap).
    pickNext({
      title: 'Warm-up: say it every lap',
      instructions: ['Nova speaks every lap.', 'Tap the last number.'],
      prompt:
        'Warm-up time! Yesterday Nova spoke inside the loop. Tap the last number Nova says. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Repeat 3 times: change steps by 1, say steps. What is the last number Nova says?',
          correct_audio: 'Yes! 1, 2, 3. The last number is 3. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: say each lap out loud with me. What comes last?',
          shown_steps: progCards('ww1', ['set steps to 0', 'repeat 3 times:', '  change steps by 1', '  say steps']),
          choices: [
            sayChoice('ww1-3', '3', true),
            sayChoice('ww1-1', '1'),
            sayChoice('ww1-4', '4'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 4. Repeat 2 times: lower height by 1, say height. What is the last number Nova says?',
          correct_audio: 'Yes! Height goes down: 3, then 2. The last number is 2. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: lower takes away. Where does the height box start?',
          shown_steps: progCards('ww2', ['set height to 4', 'repeat 2 times:', '  lower height by 1', '  say height']),
          choices: [
            sayChoice('ww2-3', '3'),
            sayChoice('ww2-2', '2', true),
            sayChoice('ww2-4', '4'),
          ],
        },
      ],
    }),
    h2({
      text: 'Repeat steps times',
      image: art(loopScene(PROGRAM_WED, { label: 'The program: set steps to 3, repeat steps times, flash lights pushed in, land' }), 'illustration'),
      image_alt: 'A loop that says repeat steps times',
      audio:
        'Here it is: repeat steps times. When Nova reads this line, Nova peeks in the steps box. The box holds 3. So the loop runs 3 laps, and Nova flashes the lights 3 times. Then Nova lands.',
    }),
    body({
      paragraphs: [
        'Nova peeks in the steps box.',
        'The box holds 3.',
        'So the loop runs 3 laps.',
      ],
      audio:
        'Nova peeks in the steps box. The box holds 3. So the loop runs 3 laps. The box tells the loop how many laps to run.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Read it with me. Line one: set steps to 3. Line two: repeat steps times. Line three, pushed in: flash lights. Line four: land. Flash, flash, flash, land!',
    }),
    h2({
      text: 'Change the box, change the laps',
      image: art(boxScene('steps', 5, { label: 'A memory box named steps holding 5' }), 'illustration'),
      image_alt: 'A memory box named steps holding the number 5',
      audio:
        'Now Rocket changes just one number. He writes set steps to 5 instead of 3. The repeat line stays the same. But now the steps box holds 5, so the loop runs 5 laps. One number changes the whole loop!',
    }),
    body({
      paragraphs: [
        'Set steps to 5 instead.',
        'Now the loop runs 5 laps.',
        'One number changes the whole loop!',
      ],
      audio:
        'Set steps to 5 instead. Now the loop runs 5 laps. One number changes the whole loop! That is the power of a box.',
    }),
    pickNext({
      title: 'How many laps?',
      instructions: ['Peek in the box.', 'Tap the answer.'],
      prompt:
        'Your turn! Peek in the box that the repeat line names. Then tap how many laps the loop runs, or what Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 4. Repeat steps times: flash lights. How many laps does the loop run?',
          correct_audio: 'Yes! The steps box holds 4, so the loop runs 4 laps. Four flashes!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Peek in the steps box. What did line one put there?',
          shown_steps: progCards('wm1', ['set steps to 4', 'repeat steps times:', '  flash lights']),
          choices: [
            lapChoice('wm1-3', 3),
            lapChoice('wm1-4', 4, true),
            lapChoice('wm1-1', 1),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 2. Change steps by 1. Repeat steps times: clap wings. How many laps?',
          correct_audio: 'Yes! The box grew from 2 to 3 before the repeat line. So the loop runs 3 laps. Clap, clap, clap!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: work out the box first. What does it hold when the repeat line runs?',
          shown_steps: progCards('wm2', ['set steps to 2', 'change steps by 1', 'repeat steps times:', '  clap wings']),
          choices: [
            lapChoice('wm2-2', 2),
            lapChoice('wm2-3', 3, true),
            lapChoice('wm2-1', 1),
          ],
        },
        {
          round_audio: 'Round three, level up! Set steps to 5. Set count to 0. Repeat steps times: change count by 1. Then say count. What does Nova say?',
          correct_audio: 'Yes! Steps says 5 laps, and each lap adds 1 to count. Count holds 5, and Nova says 5. Two boxes, working together!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: which box sets the laps? Which box does each lap change?',
          shown_steps: progCards('wm3', ['set steps to 5', 'set count to 0', 'repeat steps times:', '  change count by 1', 'say count']),
          choices: [
            sayChoice('wm3-5', '5', true),
            sayChoice('wm3-0', '0'),
            sayChoice('wm3-1', '1'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a flight with 3 flashes.',
        'Steps starts at 2.',
        'Add one before the loop.',
      ],
      audio:
        'Build a flight with 3 flashes! The steps box starts at 2. Add one to it before the loop, so the loop runs 3 laps.',
    }),
    pickSequence({
      title: 'Build a flight with 3 flashes',
      instructions: ['Fill the box, add one, then loop.'],
      prompt:
        'Builder time! Put the four cards in order so the loop runs 3 laps and Nova flashes 3 times.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The box must hold 3 before the repeat line peeks inside.',
      correct:
        'You built it! Steps starts at 2, grows to 3, and the loop runs 3 laps. Flash, flash, flash!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        buildCard('wb-set', 'set steps to 2', 0),
        buildCard('wb-chg', 'change steps by 1', 1),
        buildCard('wb-rep', 'repeat steps times:', 2),
        buildCard('wb-flash', '  flash lights', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven investigates. What do you notice? The repeat line peeks in the box when it runs. So the box must be filled BEFORE the repeat line. And if the box is still empty? Then there is nothing to count, and the loop runs zero laps!',
    }),
    body({
      paragraphs: [
        'Fill the box before the repeat.',
        'An empty box means zero laps.',
      ],
      audio:
        'Fill the box before the repeat line. An empty box means zero laps. Nova only counts what is in the box.',
    }),
    // Challenge: a logbook for a loop counted by a box.
    code({
      lines: PROGRAM_WED_CHECK,
      audio:
        'Logbook time! Set steps to 2. Set height to 1. Repeat steps times, with one pushed-in line: change height by 2. Then say height, not pushed in. Track the height box.',
    }),
    table({
      audio:
        'Check the logbook! Steps holds 2, so the loop runs 2 laps. Each lap adds 2 to height. Is each row right? Tap T for true or F for false.',
      headers: ['after', 'height', 'true?'],
      rows: [
        ['line 2', '1', '____'],
        ['lap 1', '3', '____'],
        ['lap 2', '4', '____'],
        ['Nova says', '5', '____'],
      ],
      answers: [
        ['line 2', '1', 'T'],
        ['lap 1', '3', 'T'],
        ['lap 2', '4', 'F'],
        ['Nova says', '5', 'T'],
      ],
      hint: 'Each lap adds 2 to height.',
    }),
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Read every line carefully.', 'Tap what Nova says.'],
      prompt:
        'Raven has two tricky programs for super readers. Peek in every box before the loop runs!',
      rounds: [
        {
          round_audio: 'Tricky one! Set count to 0. Repeat steps times: change count by 1. Then say count. What does Nova say?',
          correct_audio: 'Yes! No line ever filled the steps box, so the loop ran zero laps. Count stayed at 0. Sharp eyes!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Which line fills the steps box? Look for it.',
          shown_steps: progCards('wk1', ['set count to 0', 'repeat steps times:', '  change count by 1', 'say count']),
          choices: [
            sayChoice('wk1-1', '1'),
            sayChoice('wk1-0', '0', true),
            sayChoice('wk1-3', '3'),
          ],
        },
        {
          round_audio: 'Tricky two! Set steps to 2. Set count to 5. Repeat steps times: lower count by 2. Then say count. What does Nova say?',
          correct_audio: 'Yes! Two laps, and each lap takes away 2. 5, then 3, then 1. Nova says 1!',
          try_again_audio: 'Great try, this one is tricky! Nova beeps: how many laps? And how much does each lap take away?',
          shown_steps: progCards('wk2', ['set steps to 2', 'set count to 5', 'repeat steps times:', '  lower count by 2', 'say count']),
          choices: [
            sayChoice('wk2-1', '1', true),
            sayChoice('wk2-3', '3'),
            sayChoice('wk2-5', '5'),
          ],
        },
      ],
    }),
    h1({
      text: 'The box counted the laps!',
      accent: 'AMBER',
      audio:
        'Code Crew, you cracked the repeat steps times puzzle! A box can decide how many laps a loop runs. You even spotted a loop with an empty box. Tomorrow, Rocket makes a counting mistake, and you help fix it. Blast off!',
    }),
    body({
      paragraphs: [
        'Repeat steps times peeks in the box.',
        'The box sets the number of laps.',
        'Fill the box first!',
        'Great work, Crew!',
      ],
      audio:
        'Remember: repeat steps times peeks in the box, and the box sets the number of laps. Fill the box first! Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: off by one (4 laps when 5 were needed) + the clue logbook: the
// ship drops on the lap where steps holds 5.
// ---------------------------------------------------------------------------
const PROGRAM_THU_BUG = ['set steps to 0', 'repeat 4 times:', '  change steps by 1', '  move right', 'say steps'];
const CLUE_LOG = {
  headers: ['lap', 'steps', 'height'],
  rows: [['lap 1', '1', '3'], ['lap 2', '2', '3'], ['lap 3', '3', '3'], ['lap 4', '4', '3'], ['lap 5', '5', '1']],
};

const thursday = day({
  week: 4,
  label: 'Thursday',
  title: 'Off by one',
  minutes: 15,
  blocks: [
    h1({
      text: 'Count the laps carefully!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here. I built a loop, and it did not do what I planned. My loop came up one lap short! Mistakes help us learn, so let’s investigate it together. We can improve it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket wanted the steps box to reach 5.',
        'But his loop stopped at 4.',
        'Rocket laughs. He counted one lap short!',
        'Coders call this an off by one bug.',
        'It is one of the most common bugs.',
        'Raven says it is a great bug to hunt.',
      ],
      audio:
        'Rocket wanted the steps box to reach 5. But his loop stopped at 4. Rocket laughs. He counted one lap short! Coders call this an off by one bug. It is one of the most common bugs there is, even for grown-up coders. Raven says it is a great bug to hunt.',
    }),
    // Warm-up: review Wednesday (repeat steps times).
    pickNext({
      title: 'Warm-up: the box counts laps',
      instructions: ['Peek in the box.', 'Tap how many laps.'],
      prompt:
        'Warm-up time! Yesterday a box decided how many laps a loop runs. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 3. Repeat steps times: clap wings. How many laps does the loop run?',
          correct_audio: 'Yes! Steps holds 3, so the loop runs 3 laps. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: peek in the box the repeat line names.',
          shown_steps: progCards('hw1', ['set steps to 3', 'repeat steps times:', '  clap wings']),
          choices: [
            lapChoice('hw1-3', 3, true),
            lapChoice('hw1-2', 2),
            lapChoice('hw1-4', 4),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 1. Change steps by 1. Repeat steps times: flash lights. How many laps?',
          correct_audio: 'Yes! The box grew to 2 before the loop. Two laps. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: what does the box hold when the repeat line runs?',
          shown_steps: progCards('hw2', ['set steps to 1', 'change steps by 1', 'repeat steps times:', '  flash lights']),
          choices: [
            lapChoice('hw2-1', 1),
            lapChoice('hw2-2', 2, true),
            lapChoice('hw2-3', 3),
          ],
        },
      ],
    }),
    h2({
      text: 'Four or five?',
      image: art(loopScene(PROGRAM_THU_BUG, { label: 'Rocket program: set steps to 0, repeat 4 times, change steps by 1 and move right pushed in, say steps' }), 'illustration'),
      image_alt: 'Rocket program with a repeat 4 times line',
      audio:
        'Here is Rocket’s program. He wanted Nova to say 5 at the end. Read it with me. Steps starts at 0. The loop runs 4 laps, and each lap adds 1. So steps ends on 4, and Nova says 4. One short!',
    }),
    body({
      paragraphs: [
        'Rocket wants steps to reach 5.',
        'But his loop runs only 4 laps.',
        'Steps stops at 4. One short!',
      ],
      audio:
        'Rocket wants steps to reach 5. But his loop runs only 4 laps. So steps stops at 4. One short! That is an off by one bug.',
    }),
    code({
      lines: PROGRAM_THU_BUG,
      audio:
        'Read Rocket’s program. Line one: set steps to 0. Line two: repeat 4 times. Lines three and four are pushed in: change steps by 1, move right. Line five: say steps. Count the laps on your fingers: 1, 2, 3, 4.',
    }),
    h2({
      text: 'Off by one',
      image: art(lapLogScene({ headers: ['lap', 'steps'], rows: [['start', '0'], ['lap 1', '1'], ['lap 2', '2'], ['lap 3', '3'], ['lap 4', '4']], highlight: 4, label: 'A lap logbook for Rocket program: steps ends on 4 after lap 4' }), 'scene'),
      image_alt: 'A lap logbook where steps ends on 4, not 5',
      audio:
        'Nova projects the lap logbook. Start, 0. Lap 1, 1. Lap 2, 2. Lap 3, 3. Lap 4, 4. And then the loop is done. Nova circles the last row. Steps needed one more lap to reach 5. Off by one means one too few, or one too many.',
    }),
    body({
      paragraphs: [
        'Off by one means one too few.',
        'Or it means one too many.',
        'Count the laps to find it.',
      ],
      audio:
        'Off by one means one lap too few, or one lap too many. Count the laps, and check where the box starts. That is how you find it.',
    }),
    // Fix the bug: which start and loop line make steps end on 5?
    table({
      audio:
        'Help Rocket fix it! Every loop here has change steps by 1 pushed in under it. Look at where steps starts and how many laps the loop runs. Does steps end on 5? Tap T for true or F for false.',
      headers: ['first line', 'loop line', 'ends on 5?'],
      rows: [
        ['set steps to 0', 'repeat 4 times:', '____'],
        ['set steps to 0', 'repeat 5 times:', '____'],
        ['set steps to 1', 'repeat 4 times:', '____'],
        ['set steps to 1', 'repeat 5 times:', '____'],
      ],
      answers: [
        ['set steps to 0', 'repeat 4 times:', 'F'],
        ['set steps to 0', 'repeat 5 times:', 'T'],
        ['set steps to 1', 'repeat 4 times:', 'T'],
        ['set steps to 1', 'repeat 5 times:', 'F'],
      ],
      hint: 'Start at the first number. Add 1 each lap.',
    }),
    pickNext({
      title: 'Where does steps end?',
      instructions: ['Count every lap.', 'Tap the answer.'],
      prompt:
        'Your turn! Watch out for off by one. Check where the box starts, count every lap, then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 1. Repeat 4 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Start at 1, then 2, 3, 4, 5. Only 4 laps, but steps ends on 5, because it started at 1!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? The box does not start at 0 this time.',
          shown_steps: progCards('hm1', ['set steps to 1', 'repeat 4 times:', '  change steps by 1']),
          choices: [
            boxChoice('hm1-4', 'steps', 4),
            boxChoice('hm1-5', 'steps', 5, true),
            boxChoice('hm1-6', 'steps', 6),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 2. Repeat 3 times: change steps by 1. Then say steps. What does Nova say?',
          correct_audio: 'Yes! 2, then 3, 4, 5. Nova says 5. You counted every lap!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: use your fingers. Start at 2 and add one for each lap.',
          shown_steps: progCards('hm2', ['set steps to 2', 'repeat 3 times:', '  change steps by 1', 'say steps']),
          choices: [
            sayChoice('hm2-4', '4'),
            sayChoice('hm2-6', '6'),
            sayChoice('hm2-5', '5', true),
          ],
        },
        {
          round_audio: 'Round three, one too many? Set steps to 1. Repeat 5 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Starting at 1 and running 5 laps goes one past 5, all the way to 6. You caught the extra lap!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: start at 1 and count up once for every lap. Use your fingers.',
          shown_steps: progCards('hm3', ['set steps to 1', 'repeat 5 times:', '  change steps by 1']),
          choices: [
            boxChoice('hm3-5', 'steps', 5),
            boxChoice('hm3-6', 'steps', 6, true),
            boxChoice('hm3-4', 'steps', 4),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Fix the flight a new way.',
        'Steps starts at 1 this time.',
        'Nova must say 5.',
      ],
      audio:
        'Fix the flight a new way! This time the steps box starts at 1, and the loop runs 4 laps. Nova must say 5, just once, at the end.',
    }),
    pickSequence({
      title: 'Build a flight that ends on 5',
      instructions: ['Start at 1, loop 4 laps.', 'Nova says 5 once, at the end.'],
      prompt:
        'Builder time! Put the four cards in order so the steps box ends on 5 and Nova says it once, after the loop.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? Which card is not pushed in, and runs only once?',
      correct:
        'You built it! Steps starts at 1, four laps take it to 5, and Nova says 5 once. Off by one bug, fixed!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        buildCard('hb-set', 'set steps to 1', 0),
        buildCard('hb-rep', 'repeat 4 times:', 1),
        buildCard('hb-chg', '  change steps by 1', 2),
        buildCard('hb-say', 'say steps', 3),
      ],
    }),
    h2({
      text: 'The flight logbook',
      image: art(lapLogScene({ ...CLUE_LOG, highlight: 4, label: 'A test flight logbook: height stays at 3 for laps 1 to 4, then drops to 1 on lap 5, where steps holds 5' }), 'scene'),
      image_alt: 'A test flight logbook: height drops on the lap where steps holds 5',
      audio:
        'Now Raven opens a real logbook from a test flight. Look closely. What do you notice? The height column says 3, 3, 3, 3, and then 1. The ship dropped down low on lap 5. And look at the steps column on that row. Steps holds 5, right when the ship drops!',
    }),
    body({
      paragraphs: [
        'Look at the height column.',
        'It stays at 3, then drops to 1.',
        'The drop happens on lap 5.',
        'Steps holds 5 right then!',
      ],
      audio:
        'Look at the height column. It stays at 3, then drops to 1. The drop happens on lap 5. And steps holds 5 right then! Raven says: one logbook is a start. There is always another clue.',
    }),
    // Challenge: read the clue logbook.
    table({
      audio:
        'Read the flight logbook like a detective. Is each sentence true? Tap T for true or F for false.',
      headers: ['clue', 'true?'],
      rows: [
        ['height drops on lap 5', '____'],
        ['steps holds 5 at the drop', '____'],
        ['height drops on lap 2', '____'],
        ['height goes up at the drop', '____'],
      ],
      answers: [
        ['height drops on lap 5', 'T'],
        ['steps holds 5 at the drop', 'T'],
        ['height drops on lap 2', 'F'],
        ['height goes up at the drop', 'F'],
      ],
      hint: 'Find the row where height changes.',
    }),
    h1({
      text: 'Off by one, fixed!',
      accent: 'AMBER',
      audio:
        'Code Crew, you fixed Rocket’s off by one bug two different ways! And Raven found something big in the flight logbook. The drop came when steps held 5. Is it always 5? We will find out on Saturday. Blast off!',
    }),
    body({
      paragraphs: [
        'Off by one: one lap too few or many.',
        'Count laps and check the start.',
        'The drop came when steps held 5.',
        'Great detective work, Crew!',
      ],
      audio:
        'Remember: off by one means one lap too few or one lap too many. Count the laps and check where the box starts. And in the flight logbook, the drop came when steps held 5. Great detective work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free loop flights (free_sequence: 5 cards, 4 slots, never
// gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set steps to 3', 'set height to 1', 'repeat steps times:', '  fly up height', '  change height by 1', 'land'];

const friday = day({
  week: 4,
  label: 'Friday',
  title: 'Build your own loop flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Loop day, Code Crew!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Loop day, Code Crew! Rocket here, and today is building day! You get to write your own loop flights, and Nova will fly them. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Today you write loop flights for Nova.',
        'You pick the cards. Nova flies them.',
        'Each lap, Nova runs the pushed-in cards.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Today you write loop flights for Nova. You pick the cards, and Nova flies them. Each lap, Nova runs the pushed-in cards. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (off by one).
    pickNext({
      title: 'Warm-up: off by one',
      instructions: ['Check the start. Count the laps.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you hunted off by one bugs. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Repeat 5 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Five laps from 0 lands right on 5. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count the laps on your fingers.',
          shown_steps: progCards('fw1', ['set steps to 0', 'repeat 5 times:', '  change steps by 1']),
          choices: [
            boxChoice('fw1-4', 'steps', 4),
            boxChoice('fw1-5', 'steps', 5, true),
            boxChoice('fw1-6', 'steps', 6),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set steps to 1. Repeat 3 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! 1, then 2, 3, 4. Steps holds 4. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: where does the box start?',
          shown_steps: progCards('fw2', ['set steps to 1', 'repeat 3 times:', '  change steps by 1']),
          choices: [
            boxChoice('fw2-3', 'steps', 3),
            boxChoice('fw2-4', 'steps', 4, true),
            boxChoice('fw2-5', 'steps', 5),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(loopScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set steps to 3, set height to 1, repeat steps times, fly up height and change height by 1 pushed in, land' }), 'illustration'),
      image_alt: 'Rocket example loop flight with six lines',
      audio:
        'Before you build, Rocket shows you his own loop flight. Six lines! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set steps to 3. Line two: set height to 1. Line three: repeat steps times, so 3 laps. Pushed in: fly up height, then change height by 1. Lap 1, Nova flies up 1. Lap 2, up 2. Lap 3, up 3. Then land. Your flight can be totally different!',
    }),
    body({
      paragraphs: [
        'Lap 1, Nova flies up 1.',
        'Lap 2, up 2. Lap 3, up 3!',
        'Same lines, a new number each lap.',
      ],
      audio:
        'Lap 1, Nova flies up 1. Lap 2, up 2. Lap 3, up 3! The same lines ran every lap, but the box changed, so the flight changed.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about the cards? Some cards have a gold bar. Those are pushed in, and they run every lap. Cards without the bar run once. And the repeat card needs its pushed-in cards right under it.',
    }),
    body({
      paragraphs: [
        'Gold bar cards run every lap.',
        'Other cards run once.',
        'Put the repeat card near the top.',
      ],
      audio:
        'Gold bar cards run every lap. Other cards run once. Put the repeat card near the top, with gold bar cards under it. Then mix the rest any way you like.',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four cards are ready, press play. Nova reads your program top to bottom and flies every line, exactly as written. Your words become Nova’s loop flight!',
    }),
    body({
      paragraphs: [
        'You get five cards. Pick four.',
        'Put them in any order.',
        'Press play and watch Nova fly!',
      ],
      audio:
        'You get five cards, but only four slots. Pick your favorite four, put them in any order, and press play. Then watch Nova fly!',
    }),
    freeSequence({
      title: 'Build a loop flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your loop flight.',
      playIntro: 'Nova reads your loop flight from the top. Here we go!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        freeCard('f-set', 'set steps to 3', 'Set steps to 3! Nova puts 3 in the steps box.'),
        freeCard('f-rep', 'repeat steps times:', 'Repeat steps times! Nova peeks in the steps box and runs the pushed-in cards that many laps.'),
        freeCard('f-move', '  move right', 'Move right, pushed in! Nova glides one space to the right, every lap.'),
        freeCard('f-flash', '  flash lights', 'Flash lights, pushed in! Nova sparkles bright blue, every lap.'),
        freeCard('f-land', 'land', 'Land! Nova glides gently down to the ground.'),
      ],
    }),
    body({
      paragraphs: [
        'You wrote a loop flight!',
        'Did Nova fly the way you planned?',
        'If not, that is a clue. Try again!',
      ],
      audio:
        'You wrote a real loop flight! Did Nova fly the way you planned? If not, that is not a mistake to hide. That is a clue! Swap your cards and try again.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'Five new cards and the count box.',
        'Make Nova count out loud.',
      ],
      audio:
        'One flight is never enough! Here comes flight number two, with five new cards and the count box. Can you make Nova count out loud?',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: set count to 0, repeat 4 times, change count by 1, say count, and take a bow. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Count along!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        freeCard('f2-set', 'set count to 0', 'Set count to 0! Nova puts 0 in the count box.'),
        freeCard('f2-rep', 'repeat 4 times:', 'Repeat 4 times! Nova runs the pushed-in cards four whole laps.'),
        freeCard('f2-chg', '  change count by 1', 'Change count by 1, pushed in! Nova adds one to the count box, every lap.'),
        freeCard('f2-say', '  say count', 'Say count, pushed in! Nova says the number in the count box, every lap.'),
        freeCard('f2-bow', 'take a bow', 'Take a bow! Nova bows down low. Thank you, thank you!', charArt('nova-hint')),
      ],
    }),
    h1({
      text: 'What a loop flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a loop flight! Rocket is cheering, Raven is taking notes, and Nova is still doing laps. Remember the clue from yesterday: the drop came when steps held 5. Tomorrow on Crew Quest day, you get to test it yourself. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two loop flights!',
        'Show someone your program.',
        'Read each line out loud.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two whole loop flights! Now go show someone your program. Read each line out loud, and tell them which lines run every lap. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). The kid keeps a paper steps box while a
// grown-up acts out the loop, one real step per lap. The flight drop is acted
// out gently (a slow crouch) when the 5 paper goes in. The clue lands: every
// logbook drop came when steps reached 5, and starting at 1 moves the drop a
// lap sooner, so the drop follows the box. No gradable activity.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = ['set steps to 0', 'repeat 5 times:', '  change steps by 1', '  take one step', 'say steps'];

const saturday = day({
  week: 4,
  label: 'Saturday',
  title: 'Crew Quest: be the steps box',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today YOU keep the steps box, and your grown-up becomes the test ship!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Nova read every flight logbook last night.',
        'Every drop came when steps reached 5.',
        'Raven wants to test that clue at home.',
        'You need a cup, some paper, and a grown-up.',
        'You keep the steps box. They are the ship.',
      ],
      audio:
        'Nova read every single flight logbook last night. Every drop came when the steps box reached 5. Raven wants to test that clue at home, with your help. You need a cup, some paper, and a grown-up. You keep the steps box. Your grown-up is the test ship.',
    }),
    h2({
      text: 'Make your steps box',
      image: art(boxScene('steps', ''), 'illustration'),
      image_alt: 'An empty memory box named steps',
      audio:
        'Here is how to make your steps box. Find a cup or a small box. Make a paper name tag that says steps, and stick it on the front. Then write the numbers 0, 1, 2, 3, 4, and 5 on little squares of paper.',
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
      image: art(loopScene(PROGRAM_SAT, { label: 'The quest program: set steps to 0, repeat 5 times, change steps by 1 and take one step pushed in, say steps' }), 'illustration'),
      image_alt: 'The quest program with a five lap loop',
      audio:
        'Here is the quest program. Read it with me: set steps to 0. Repeat 5 times. Pushed in: change steps by 1, and take one step. Then, not pushed in: say steps.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Line one: put the 0 paper in your cup. Line two: repeat 5 times. Every lap, you swap in the next number, and your grown-up takes one step forward. After 5 laps, read the last line: say steps. What number is in your cup?',
    }),
    body({
      paragraphs: [
        'Each lap, swap in the next number.',
        'Your grown-up takes one step forward.',
        'Five laps, five steps!',
      ],
      audio:
        'Each lap, swap in the next number. Your grown-up takes one step forward. Five laps, five steps! Count out loud together.',
    }),
    h2({
      text: 'Raven says: act out the drop',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. The logbooks say the ship drops when steps reaches 5. So when YOU put the 5 paper in the cup, your grown-up crouches down low, slowly and gently. That is the drop. Watch closely: which lap is it?',
    }),
    body({
      paragraphs: [
        'When the 5 goes in the cup,',
        'your grown-up crouches down low.',
        'That is the drop. Which lap is it?',
      ],
      audio:
        'When the 5 goes in the cup, your grown-up crouches down low, nice and gently. That is the drop. Which lap is it? Lap 5!',
    }),
    h2({
      text: 'Level up: start at 1',
      audio:
        'Want to level up? Run the program again, but start the box at 1 this time. Now the 5 paper goes in one lap sooner, on lap 4! So your grown-up crouches on lap 4. The drop does not follow the lap number. It follows the steps box. Raven writes that down.',
    }),
    body({
      paragraphs: [
        'Start the box at 1 this time.',
        'The 5 comes one lap sooner.',
        'The drop follows the steps box!',
      ],
      audio:
        'Start the box at 1 this time. The 5 comes one lap sooner. So the drop follows the steps box, not the lap. That is our clue, bug hunter!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Make a steps box with a grown-up.',
        'Read the loop one lap at a time.',
        'Crouch low when the 5 goes in.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Make a steps box, read the loop one lap at a time, and keep the box up to date while your grown-up steps forward. Crouch low when the 5 goes in. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Clue: steps reaches 5!',
      accent: 'AMBER',
      audio:
        'Here is the clue for your detective notebook. The drop happens when the steps box reaches 5. Every time. Next week we meet checks, and the hunt gets closer!',
    }),
    body({
      paragraphs: [
        'The drop comes when steps reaches 5.',
        'Raven writes it in her notebook.',
        'Next week: checks. See you Monday!',
      ],
      audio:
        'The drop comes when steps reaches 5. Raven writes it in her notebook, in big letters. Next week we learn about checks. Have fun this weekend, Code Crew. See you Monday!',
    }),
  ],
});

export const week04 = week({
  num: 4,
  title: 'Loop Logbooks',
  subtitle: 'Track a box through every lap',
  concept:
    'A loop logbook tracks memory boxes lap by lap. The lines pushed in under a repeat run once every lap. A repeat can count its laps with a box (repeat steps times), and a loop that runs one lap too few or too many has an off by one bug.',
  // 1A-AP-09: model the way programs store and manipulate data with numbers
  // (the steps and height boxes, tracked lap by lap in a logbook).
  // 1A-AP-10: develop programs with sequences and simple loops (the loop
  // builds and Friday flights). 1A-AP-14: debug errors in an algorithm or
  // program (Thursday: find and fix Rocket's off by one loop).
  csta: ['1A-AP-09', '1A-AP-10', '1A-AP-14'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line and card is read by the kid). 2.OA.B.2: add and subtract within 20
  // mentally (counting a box up or down lap by lap: 1 plus 2 plus 2, 5 take
  // away 2 take away 2).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'loop', def: 'A repeat line and the pushed-in lines it runs.' },
    { term: 'lap', def: 'One trip through the lines inside a loop.' },
    { term: 'logbook', def: 'A table that tracks what each box holds, line by line or lap by lap.' },
    { term: 'off by one', def: 'A bug where a loop runs one lap too few or one lap too many.' },
  ],
  print_note:
    'Print this week so your coder can fill in a lap logbook with a pencil, one row for every lap of the loop.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
