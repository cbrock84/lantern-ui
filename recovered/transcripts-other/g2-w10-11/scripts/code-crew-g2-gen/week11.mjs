// Week 11: "Find the Auto-pilot Bug". The crew opens the real auto-pilot and
// runs the Week 10 bug-hunt method on it, one step a day:
//
//   Mon read the auto-pilot (the flight program + the check height job) and
//       line it up with the two clues (drop when steps reaches 5; the drop is
//       inside check height);
//   Tue steps 1 and 2: logbook two test flights that run PART of the flight
//       (stop after 4 steps: no drop; start at step 3: drop on step 5);
//   Wed step 3: open check height and check each box at step 5 (height 3 is
//       not too high, yet the check is true) -> the if line reads steps;
//   Thu step 4: the first wrong line is `if steps over 4`; swapping one word
//       gives `if height over 4`. The fix is FOUND and saved, not shipped;
//   Fri two free builds (a check job, and a test for it);
//   Sat an offline Crew Quest acting out the auto-pilot, plus a paper fix
//       card kept safe for Week 12, which ships the fix.
//
// THE BUG (PLAN.md, exactly): inside `job check height:`, the check
// `if steps over 4` / `then:` / `lower height by 2` reads the WRONG BOX. It
// should be `if height over 4`. Written with `then:` and the action on its
// own line (integrator ruling: program lines stay max 4 words). Week 12 runs
// its flights as `set steps to 3` then `change steps by 1` / `do check height`
// twice, which is this week's "start at step 3" test.
//
// Program-line conventions: a line ending in `:` (repeat N times:, job name:,
// then:) runs the lines under it until a `stop` line or the end of that
// program; a job's definition is its own listing.
//
// Cast (Character Bible canon): Rocket introduces each challenge, Raven asks
// what-do-you-notice and investigates, Nova (the AI drone-bird) runs lines
// exactly as written, keeps the logbook, and gives HINTS, never answers. Test
// flights are always over safe, open ground; the drop is gentle and never
// scary. Every found bug is a great discovery.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, programScene, day, week,
  BOX, SAY, twoBoxScene,
} from './blocks.mjs';
import {
  METHOD_CARD, BUG_CARD, LATER_CARD, HERE_CARD, traceScene2, planTraceScene,
} from './art-w10.mjs';
import {
  NUM_CARD, TRUE_CARD, FALSE_CARD, LEVEL_CARD, LOWER_CARD,
  autopilotFlightScene, clueBoardScene, jobMapScene, fixWordScene,
} from './art-w11.mjs';

// ---------------------------------------------------------------------------
// The auto-pilot (the same program every day this week)
// ---------------------------------------------------------------------------
const AP_FLIGHT = [
  'set height to 3', 'set steps to 0', 'repeat 5 times:', 'move right',
  'change steps by 1', 'do check height', 'stop', 'land',
];
const AP_CHECK = ['job check height:', 'if steps over 4', 'then:', 'lower height by 2'];
const AP_FIXED = ['job check height:', 'if height over 4', 'then:', 'lower height by 2'];
// Test 1 (run part: stop early): only 4 steps, so steps never reaches 5.
const AP_FOUR = [
  'set height to 3', 'set steps to 0', 'repeat 4 times:', 'move right',
  'change steps by 1', 'do check height', 'stop', 'land',
];
// Test 2 (run part: start late): steps starts at 3, then two steps run.
const AP_LATE = [
  'set height to 3', 'set steps to 3', 'change steps by 1', 'do check height',
  'change steps by 1', 'do check height', 'land',
];

// ---------------------------------------------------------------------------
// Card helpers (as Week 1 and Week 10)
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
// A choice that names a BOX (not a number): the empty crate with its tag.
const boxNameChoice = (id, name, correct = false) => ({
  id, label: name, is_correct: correct, image: art(BOX(name, ''), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const numChoice = (id, n, correct = false) => ({
  id, label: String(n), is_correct: correct, image: art(NUM_CARD(n), 'card'),
});
const lineChoice = (id, text, correct = false, num) => ({
  id, label: text, is_correct: correct, image: art(isKeyword(text) ? KEYWORD(text, num) : LINE(text, num), 'card'),
});
const tfChoice = (id, value, correct = false) => ({
  id, label: value ? 'true' : 'false', is_correct: correct, image: art(value ? TRUE_CARD : FALSE_CARD, 'card'),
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

// ---------------------------------------------------------------------------
// Monday: open the auto-pilot. Read both parts and line them up with the
// two clues.
// ---------------------------------------------------------------------------
const monday = day({
  week: 11,
  label: 'Monday',
  title: 'Open the auto-pilot',
  minutes: 15,
  blocks: [
    h1({
      text: 'Open the auto-pilot!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome back, Code Crew! Rocket here, and this is the week! All year the test ships dropped down low at the very same spot. Now you know the bug-hunt method. Today we open the real auto-pilot program. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'At last, the crew opens the auto-pilot program.',
        'Raven reads her clue list out loud.',
        'Clue one. The drop comes when steps reaches 5.',
        'Clue two. The drop happens inside check height.',
        'Test flights stay over safe, open ground.',
        'So the crew can test as much as they like.',
        'Rocket grabs his tablet. Let us hunt!',
      ],
      audio:
        'At last, the crew opens the auto-pilot program. Raven reads her clue list out loud. Clue one. The drop comes when steps reaches 5. Clue two. The drop happens inside check height. Test flights stay over safe, open ground. So the crew can test as much as they like. Rocket grabs his tablet. Let us hunt!',
    }),
    // Warm-up: review Week 10 (the bug-hunt method).
    pickNext({
      title: 'Warm-up: the bug-hunt method',
      instructions: ['Read each round.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Last week you learned the four-step bug-hunt method. Three quick rounds to get your hunting power ready.',
      rounds: [
        {
          round_audio: 'Round one. A bug is hiding. You already keep a logbook. What is step two of the method?',
          correct_audio: 'Yes! Step two is run part of the program. Nova stops, and you peek in the boxes. Hunting power on!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Picture the red stop bar from last week.',
          shown_steps: [{ id: 'mw1-bug', label: 'a bug is hiding', image: art(BUG_CARD, 'card') }],
          choices: [
            methodChoice('mw1-boxes', 'boxes'),
            methodChoice('mw1-part', 'part', true),
            methodChoice('mw1-first', 'first'),
          ],
        },
        {
          round_audio: 'Round two. The plan: speed goes 1, then 2, then 3, then 4. Which is the first wrong line?',
          correct_audio: 'Great discovery! Rows one to three match the plan. Line four lowers speed, but the plan says it grows. First wrong line found!',
          try_again_audio: 'Good try! Nova beeps: write the speed box after each line. Which row is the first to miss the plan?',
          shown_steps: progCards('mw2', ['set speed to 1', 'change speed by 1', 'change speed by 1', 'lower speed by 1']),
          choices: [
            lineChoice('mw2-l1', 'set speed to 1', false, 1),
            lineChoice('mw2-l4', 'lower speed by 1', true, 4),
            lineChoice('mw2-l2', 'change speed by 1', false, 2),
          ],
        },
        {
          round_audio: 'Round three. Nova stops after line three. The plan says fuel is 4 there, and Nova says 4. Where is the bug?',
          correct_audio: 'Yes! The box matches the plan at the stop, so the bug must be later. Your method is ready!',
          try_again_audio: 'So close! Nova beeps: boxes right at the stop, or boxes wrong? Which one is it here?',
          shown_steps: progCards('mw3', ['set fuel to 2', 'change fuel by 2', 'say fuel', 'lower fuel by 3']),
          choices: [
            hereChoice('mw3-here'),
            laterChoice('mw3-later', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Two clues so far',
      image: art(clueBoardScene(), 'illustration'),
      image_alt: 'Two clue notes on a board: steps reaches 5, and inside check height',
      audio:
        'Here is Raven’s clue board. Clue one, from the counting weeks: the drop always comes when the steps box reaches 5. Clue two, from the job weeks: the drop happens inside the check height job. Raven says: there is always another clue. Today we read the program the clues point to.',
    }),
    body({
      paragraphs: [
        'Clue one. The drop comes when steps reaches 5.',
        'Clue two. It happens inside check height.',
        'Now we read the real program.',
      ],
      audio:
        'Clue one. The drop comes when steps reaches 5. Clue two. It happens inside the check height job. Now we read the real program.',
    }),
    h2({
      text: 'The auto-pilot has two parts',
      image: art(jobMapScene(), 'illustration'),
      image_alt: 'The auto-pilot flight program does the check height job on every step',
      audio:
        'The auto-pilot has two parts. The flight program flies the ship, one step at a time, for 5 steps. And on every step, it does a job called check height. Clue two points right at that job.',
    }),
    body({
      paragraphs: [
        'The flight program repeats 5 steps.',
        'Every step does the check height job.',
      ],
      audio:
        'The flight program repeats 5 steps. Every step does the check height job. Today we read the flight program. On Wednesday we open the job.',
    }),
    code({
      lines: AP_FLIGHT,
      audio:
        'Here is the flight program. Read it with me. Line one: set height to 3. Line two: set steps to 0. Line three: repeat 5 times. Lines four, five, and six run inside the repeat: move right, change steps by 1, do check height. Line seven: stop, the end of the repeat. Line eight: land.',
    }),
    body({
      paragraphs: [
        'Three lines sit between repeat and stop.',
        'They run 5 times, once for each step.',
      ],
      audio:
        'Three lines sit between the repeat line and the stop line. They run 5 times, once for each step: move right, count the step, and do check height.',
    }),
    pickNext({
      title: 'Read the auto-pilot',
      instructions: ['Read the flight program.', 'Tap the answer.'],
      prompt:
        'Your turn! Read the auto-pilot flight program closely, like Raven. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. How many times does the check height job run in one whole flight?',
          correct_audio: 'Yes! The repeat runs its lines 5 times, and do check height is one of them. The job runs 5 times, once every step.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Is the do line inside the repeat? Check the repeat number.',
          shown_steps: progCards('mm1', AP_FLIGHT.slice(2, 7), 3),
          choices: [
            numChoice('mm1-1', 1),
            numChoice('mm1-4', 4),
            numChoice('mm1-5', 5, true),
          ],
        },
        {
          round_audio: 'Round two. Which line counts the steps?',
          correct_audio: 'Yes! Change steps by 1 adds one to the steps box every time the repeat runs. That is the counter.',
          try_again_audio: 'Good thinking, keep going! Nova beeps: counting means adding one to a box. Which line adds to steps?',
          shown_steps: progCards('mm2', AP_FLIGHT.slice(2, 7), 3),
          choices: [
            lineChoice('mm2-l4', 'move right', false, 4),
            lineChoice('mm2-l6', 'do check height', false, 6),
            lineChoice('mm2-l5', 'change steps by 1', true, 5),
          ],
        },
        {
          round_audio: 'Round three. Steps starts at 0. After the whole flight, what does the steps box hold?',
          correct_audio: 'Yes! Steps goes 1, 2, 3, 4, 5. After the fifth step, steps holds 5. Just like clue one!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: steps starts at 0 and grows by 1 each step. How many steps are there?',
          shown_steps: progCards('mm3', AP_FLIGHT.slice(0, 7)),
          choices: [
            boxChoice('mm3-4', 'steps', 4),
            boxChoice('mm3-5', 'steps', 5, true),
            boxChoice('mm3-6', 'steps', 6),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Rebuild the steps of the flight.',
        'Move, count the step, then check height.',
      ],
      audio:
        'Nova scrambled the middle of the flight program! Rebuild it. On every step the ship moves right, counts the step, and then does check height. And the repeat needs its stop line at the end.',
    }),
    pickSequence({
      title: 'Rebuild the flight steps',
      instructions: ['Read each card.', 'Move, count, check, then stop.'],
      prompt:
        'Builder time! Put the five cards in order: the repeat line, then move, count the step, check height, and the stop line last.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The repeat line comes first, and stop ends the repeat.',
      correct:
        'You rebuilt it! Repeat 5 times: move right, change steps by 1, do check height, stop. That is the heart of the auto-pilot!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        seqCard('mb-rep', 'repeat 5 times:', 0),
        seqCard('mb-mov', 'move right', 1),
        seqCard('mb-cnt', 'change steps by 1', 2),
        seqCard('mb-chk', 'do check height', 3),
        seqCard('mb-stp', 'stop', 4),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven taps her wrist computer. What do you notice? Steps goes up by 1 on every step: 1, 2, 3, 4, 5. Clue one says the drop comes when steps reaches 5. That is the fifth step, the very last one. And right after steps changes, the ship does check height. Interesting!',
    }),
    body({
      paragraphs: [
        'Steps reaches 5 on the fifth step.',
        'Right after that, the ship does check height.',
      ],
      audio:
        'Steps reaches 5 on the fifth step. Right after that, the ship does check height. Both clues meet in the same place!',
    }),
    // Challenge: true or false about the auto-pilot.
    table({
      audio:
        'Auto-pilot check! Read each sentence about the flight program. Tap T for true or F for false.',
      headers: ['about the auto-pilot', 'true?'],
      rows: [
        ['height starts at 3', '____'],
        ['steps starts at 5', '____'],
        ['check height runs 5 times', '____'],
        ['land runs 5 times', '____'],
      ],
      answers: [
        ['height starts at 3', 'T'],
        ['steps starts at 5', 'F'],
        ['check height runs 5 times', 'T'],
        ['land runs 5 times', 'F'],
      ],
      hint: 'Only lines between repeat and stop repeat.',
    }),
    h1({
      text: 'You opened the auto-pilot!',
      accent: 'AMBER',
      audio:
        'Code Crew, you opened the real auto-pilot and read it like a pro! Both clues point to the fifth step and the check height job. Tomorrow we run test flights and keep a logbook. Blast off!',
    }),
    body({
      paragraphs: [
        'The flight repeats 5 steps.',
        'Every step does check height.',
        'Steps reaches 5 on the last step.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: the flight repeats 5 steps, and every step does check height. Steps reaches 5 on the last step. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: method steps 1 and 2. Logbook two test flights that run PART of
// the flight: stop after 4 steps (no drop), start at step 3 (drop on step 5).
// ---------------------------------------------------------------------------
const tuesday = day({
  week: 11,
  label: 'Tuesday',
  title: 'Run part of the flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Run part of the flight',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I have an idea! A whole flight is 5 steps. What if we test just part of it? Two quick test flights, two logbooks. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Today the crew runs two test flights.',
        'The ship flies over a wide, empty field.',
        'Nova keeps the logbook the whole time.',
        'Raven wants to run just part of the flight.',
        'What if the ship flies only 4 steps?',
        'Rocket says, let us see what happens!',
      ],
      audio:
        'Today the crew runs two test flights. The ship flies over a wide, empty field. Nova keeps the logbook the whole time. Raven wants to run just part of the flight. What if the ship flies only 4 steps? Rocket says, let us see what happens!',
    }),
    // Warm-up: review Monday (reading the flight program).
    pickNext({
      title: 'Warm-up: read the flight',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you read the auto-pilot flight program. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set steps to 0. Repeat 3 times: change steps by 1. Stop. What does steps hold?',
          correct_audio: 'Yes! The change line runs three times: 1, 2, 3. Steps holds 3. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count how many times the line inside the repeat runs.',
          shown_steps: progCards('tw1', ['set steps to 0', 'repeat 3 times:', 'change steps by 1', 'stop']),
          choices: [
            boxChoice('tw1-2', 'steps', 2),
            boxChoice('tw1-3', 'steps', 3, true),
            boxChoice('tw1-4', 'steps', 4),
          ],
        },
        {
          round_audio: 'Warm-up round two. Which job does the ship do on every step of the flight?',
          correct_audio: 'Yes! Do check height sits inside the repeat, so the ship does check height on every step. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: find the do line inside the repeat. Which job does it name?',
          shown_steps: progCards('tw2', AP_FLIGHT.slice(2, 7), 3),
          choices: [
            lineChoice('tw2-refuel', 'do refuel'),
            lineChoice('tw2-check', 'do check height', true),
            lineChoice('tw2-takeoff', 'do takeoff'),
          ],
        },
      ],
    }),
    h2({
      text: 'The same drop, every time',
      image: art(autopilotFlightScene(), 'illustration'),
      image_alt: 'The test ship flies level at height 3, then drops to height 1 at spot 5',
      audio:
        'Here is a real test flight, with a height ruler on the side. At spots one, two, three, and four, the ship flies level at height 3. At spot five, it drops gently down to height 1. Then it lands softly on the grass. Every flight, the very same spot.',
    }),
    body({
      paragraphs: [
        'At spots 1 to 4, height stays 3.',
        'At spot 5, the ship drops to 1.',
        'Then it lands softly on the grass.',
      ],
      audio:
        'At spots 1 to 4, height stays 3. At spot 5, the ship drops to height 1. Then it lands softly on the grass.',
    }),
    h2({
      text: 'Test 1: stop after 4 steps',
      image: art(programScene(AP_FOUR, { label: 'Test 1: the flight program with repeat 4 times' }), 'illustration'),
      image_alt: 'Test 1: the flight program with repeat 4 times',
      audio:
        'Here is test one. Rocket changed just one number: repeat 4 times instead of 5. So the flight stops after 4 steps. That is running part of the program!',
    }),
    body({
      paragraphs: [
        'Rocket changed repeat 5 to repeat 4.',
        'Now the flight stops after 4 steps.',
        'Keep a logbook for steps and height.',
      ],
      audio:
        'Rocket changed repeat 5 to repeat 4. Now the flight stops after 4 steps. Keep a logbook in your head for both boxes, steps and height.',
    }),
    code({
      lines: AP_FOUR,
      audio:
        'Read test one with me. Set height to 3. Set steps to 0. Repeat 4 times: move right, change steps by 1, do check height. Stop. Land. Watch the steps box and the height box.',
    }),
    pickNext({
      title: 'Log test 1',
      instructions: ['Track steps and height.', 'Tap the answer.'],
      prompt:
        'Your turn! Nova flies test one: only 4 steps. In test one, the ship stays level the whole way. Keep the logbook and tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. After test one, what does the steps box hold?',
          correct_audio: 'Yes! Four steps, so steps goes 1, 2, 3, 4. Steps holds 4.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Look at the repeat number in test one.',
          shown_steps: progCards('tm1', AP_FOUR.slice(0, 7)),
          choices: [
            boxChoice('tm1-3', 'steps', 3),
            boxChoice('tm1-4', 'steps', 4, true),
            boxChoice('tm1-5', 'steps', 5),
          ],
        },
        {
          round_audio: 'Round two. The ship stayed level the whole way. What does the height box hold at the end of test one?',
          correct_audio: 'Yes! No drop, so height never changed. Height still holds 3.',
          try_again_audio: 'Good thinking, keep going! Nova beeps: height started at 3. Did the ship drop in test one?',
          shown_steps: progCards('tm2', AP_FOUR.slice(0, 7)),
          choices: [
            boxChoice('tm2-1', 'height', 1),
            boxChoice('tm2-3', 'height', 3, true),
            boxChoice('tm2-4', 'height', 4),
          ],
        },
        {
          round_audio: 'Round three. After 4 steps, steps is 4 and height is 3, just like the plan. So where is the bug?',
          correct_audio: 'Yes! The boxes are right after 4 steps, so the bug waits until later, on step five. Great hunting!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: boxes right at the stop means one thing. Boxes wrong means another. Which is it?',
          shown_steps: progCards('tm3', AP_FOUR.slice(0, 7)),
          choices: [
            laterChoice('tm3-later', true),
            hereChoice('tm3-here'),
          ],
        },
      ],
    }),
    h2({
      text: 'Test 2: start at step 3',
      image: art(programScene(AP_LATE, { label: 'Test 2: set height to 3, set steps to 3, then two steps' }), 'illustration'),
      image_alt: 'Test 2: steps starts at 3, then two steps run',
      audio:
        'Here is test two. This time Rocket skips ahead to the end of the flight. Steps starts at 3, not 0. Then the ship counts a step and does check height, two times. So steps goes to 4, and then to 5.',
    }),
    body({
      paragraphs: [
        'Test 2 skips ahead to the end.',
        'Steps starts at 3, then two steps run.',
      ],
      audio:
        'Test 2 skips ahead to the end of the flight. Steps starts at 3, and then two steps run. That is another way to run part of the program!',
    }),
    body({
      paragraphs: [
        'Build test 2 yourself.',
        'Set both boxes first. Then two steps.',
      ],
      audio:
        'Build test two yourself! Set both boxes first. Then count a step and check height, two times. Then land.',
    }),
    pickSequence({
      title: 'Build test 2',
      instructions: ['Set both boxes first.', 'Then count and check, two times.'],
      prompt:
        'Builder time! Put the seven cards in order: set height and set steps first, then count a step and check height, twice, and land last.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? Each check height comes right after a count line.',
      correct:
        'You built test two! Steps goes 4, then 5, and check height runs after each one. Rocket says: let’s see what happens!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5', 'line 6', 'line 7'],
      cards: [
        seqCard('tb-h', 'set height to 3', [0, 1]),
        seqCard('tb-s', 'set steps to 3', [0, 1]),
        seqCard('tb-c1', 'change steps by 1', [2, 4]),
        seqCard('tb-d1', 'do check height', [3, 5]),
        seqCard('tb-c2', 'change steps by 1', [2, 4]),
        seqCard('tb-d2', 'do check height', [3, 5]),
        seqCard('tb-land', 'land', 6),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven compares the two tests. What do you notice? Test one stopped after 4 steps, and the ship never dropped. Test two dropped on its second check height, right when steps became 5. The drop needs steps to be 5, and it happens during check height. Both clues, proven with our own tests!',
    }),
    body({
      paragraphs: [
        'No drop while steps is 4 or less.',
        'The drop comes when steps is 5.',
      ],
      audio:
        'No drop while steps is 4 or less. The drop comes when steps is 5, during check height. Let us check test two in a logbook.',
    }),
    // Challenge: a logbook for test 2 (the drop on line 6).
    table({
      audio:
        'Logbook check for test two! Set height to 3, set steps to 3, change steps by 1, do check height, change steps by 1, do check height, land. For each row, are both numbers right? Remember: the drop happens during check height, when steps is 5. Tap T or F.',
      headers: ['after', 'steps', 'height', 'true?'],
      rows: [
        ['line 3', '4', '3', '____'],
        ['line 4', '4', '1', '____'],
        ['line 5', '5', '3', '____'],
        ['line 6', '5', '3', '____'],
      ],
      answers: [
        ['line 3', '4', '3', 'T'],
        ['line 4', '4', '1', 'F'],
        ['line 5', '5', '3', 'T'],
        ['line 6', '5', '3', 'F'],
      ],
      hint: 'The drop comes during check height, when steps is 5.',
    }),
    h1({
      text: 'Two tests, one clue!',
      accent: 'AMBER',
      audio:
        'Code Crew, you ran part of the flight two different ways and kept both logbooks! The drop only comes when steps is 5, during check height. Tomorrow we open the check height job. Blast off!',
    }),
    body({
      paragraphs: [
        'Test 1 ran 4 steps. No drop.',
        'Test 2 started at step 3. Drop!',
        'The drop needs steps to be 5.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: test one ran 4 steps, and there was no drop. Test two started at step 3, and the ship dropped when steps became 5. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: method step 3. Open check height and check each box at step 5.
// Height 3 is not too high, yet the check is true: the if line reads steps.
// ---------------------------------------------------------------------------
const PRACTICE_CHECK = ['job check fuel:', 'if fuel under 2', 'then:', 'change fuel by 3'];

const wednesday = day({
  week: 11,
  label: 'Wednesday',
  title: 'Inside check height',
  minutes: 15,
  blocks: [
    h1({
      text: 'Inside check height',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here. Both clues point to one job: check height. Today we open it up and look inside. I wrote this job a long time ago, and I am ready to improve it. Let’s investigate!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Today the crew opens the check height job.',
        'Clue two says the drop happens in here.',
        'Nova shines her brightest light on the lines.',
        'Raven reads every word, slowly and carefully.',
        'Rocket leans in close. What will they find?',
      ],
      audio:
        'Today the crew opens the check height job. Clue two says the drop happens in here. Nova shines her brightest light on the lines. Raven reads every word, slowly and carefully. Rocket leans in close. What will they find?',
    }),
    // Warm-up: review Tuesday (the two test flights).
    pickNext({
      title: 'Warm-up: the test flights',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you ran two test flights and kept the logbooks. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 3. Set steps to 3. Change steps by 1. Do check height. What does steps hold now?',
          correct_audio: 'Yes! Steps was 3, and the change line added 1. Steps holds 4. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: find the line that changes steps. What did it add?',
          shown_steps: progCards('ww1', AP_LATE.slice(0, 4)),
          choices: [
            boxChoice('ww1-3', 'steps', 3),
            boxChoice('ww1-4', 'steps', 4, true),
            boxChoice('ww1-5', 'steps', 5),
          ],
        },
        {
          round_audio: 'Warm-up round two. In a whole flight, steps goes up by 1 on every step. On which step does steps reach 5?',
          correct_audio: 'Yes! Step five. That is the step with the drop. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: steps starts at 0. Count up by one for each step.',
          shown_steps: progCards('ww2', AP_FLIGHT.slice(0, 7)),
          choices: [
            numChoice('ww2-4', 4),
            numChoice('ww2-5', 5, true),
            numChoice('ww2-3', 3),
          ],
        },
      ],
    }),
    h2({
      text: 'Open the check height job',
      image: art(programScene(AP_CHECK, { label: 'The check height job: job check height, if steps over 4, then, lower height by 2' }), 'illustration'),
      image_alt: 'The check height job with four lines',
      audio:
        'Here it is: the check height job. Four lines. Line one names the job. Line two is the check: the if line. Line three is then, with a colon. Line four is the action: lower height by 2.',
    }),
    body({
      paragraphs: [
        'Line 2 is the if line.',
        'Then with a colon runs the line under it.',
        'Line 4 lowers height by 2.',
      ],
      audio:
        'Line 2 is the if line, the check. When the check is true, then with a colon runs the line under it. Line 4 lowers height by 2. When the check is false, Nova skips line 4.',
    }),
    code({
      lines: AP_CHECK,
      audio:
        'Read the job with me. Job check height. If steps over 4. Then. Lower height by 2. Rocket wrote this job to keep the ship from flying too high. Too high means height over 4.',
    }),
    body({
      paragraphs: [
        'Rocket wrote it to stop the ship flying too high.',
        'Too high means height over 4.',
      ],
      audio:
        'Here is the plan for this job. Rocket wrote it to stop the ship from flying too high. Too high means height over 4. If the ship is not too high, the job should do nothing at all.',
    }),
    h2({
      text: 'Step 3: check each box',
      image: art(twoBoxScene(['height', 3], ['steps', 5], { label: 'At step 5, before the check: height holds 3 and steps holds 5' }), 'illustration'),
      image_alt: 'At step 5, height holds 3 and steps holds 5',
      audio:
        'Now step three of the method: check each box. Nova stops at step five, right as check height begins. The height box holds 3. The steps box holds 5. Peek in both!',
    }),
    body({
      paragraphs: [
        'At step 5, height holds 3.',
        'Steps holds 5.',
        'Is the ship too high?',
      ],
      audio:
        'At step 5, height holds 3, and steps holds 5. So, is the ship too high? Let us check each box.',
    }),
    pickNext({
      title: 'Check each box',
      instructions: ['Nova stops at step 5.', 'Check every box. Tap the answer.'],
      prompt:
        'Your turn! Nova stops at step five, just as check height begins. Height is 3 and steps is 5. Check each box against the plan.',
      rounds: [
        {
          round_audio: 'Round one. Height is 3. Is height over 4? Is the ship too high?',
          correct_audio: 'Yes! 3 is not over 4, so the ship is NOT too high. The plan says: do nothing. No drop.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Is 3 bigger than 4?',
          shown_steps: progCards('wm1', ['set height to 3', 'if height over 4']),
          choices: [
            tfChoice('wm1-t', true),
            tfChoice('wm1-f', false, true),
          ],
        },
        {
          round_audio: 'Round two. Now read line two of the job very closely. Which box does the if line peek in?',
          correct_audio: 'Great discovery! The if line says if steps over 4. It peeks in the steps box, not the height box!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: read the word right after if. That word is a box name.',
          shown_steps: progCards('wm2', AP_CHECK),
          choices: [
            boxNameChoice('wm2-height', 'height'),
            boxNameChoice('wm2-steps', 'steps', true),
            boxNameChoice('wm2-fuel', 'fuel'),
          ],
        },
        {
          round_audio: 'Round three. At step five, steps is 5. Is steps over 4? Is the check in the job true?',
          correct_audio: 'Yes! 5 is over 4, so the check is true. Then Nova runs the line under then: lower height by 2. That is the drop!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: peek in the steps box. Is that number bigger than 4?',
          shown_steps: progCards('wm3', AP_CHECK),
          choices: [
            tfChoice('wm3-t', true, true),
            tfChoice('wm3-f', false),
          ],
        },
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven says: look closely. The job is named check height. Its plan is to stop the ship from flying too high. But the if line peeks in the steps box! At step five, steps is 5, and 5 is over 4. So the check is true, and the ship lowers, even though it is not too high. The check reads the wrong box!',
    }),
    body({
      paragraphs: [
        'The job is named check height.',
        'But the if line reads steps.',
        'The check reads the wrong box!',
      ],
      audio:
        'The job is named check height. But the if line reads steps. The check reads the wrong box! Nova beeps: I found a pattern!',
    }),
    body({
      paragraphs: [
        'Practice first! Build a check fuel job.',
        'Its if line should read fuel.',
      ],
      audio:
        'Before we fix the auto-pilot, practice on a different job. Build a job named check fuel. The plan: if fuel is under 2, add 3 fuel. A check fuel job should read the fuel box!',
    }),
    pickSequence({
      title: 'Build a check fuel job',
      instructions: ['The job name goes first.', 'Then the check, then, and the action.'],
      prompt:
        'Builder time! Build the check fuel job: name the job, check if fuel is under 2, then add 3 fuel.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? A job starts with its name line. The action goes under then.',
      correct:
        'You built it! Job check fuel, if fuel under 2, then, change fuel by 3. The job name and the if line read the same box. Perfect!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('wb-job', PRACTICE_CHECK[0], 0),
        seqCard('wb-if', PRACTICE_CHECK[1], 1),
        seqCard('wb-then', PRACTICE_CHECK[2], 2),
        seqCard('wb-act', PRACTICE_CHECK[3], 3),
      ],
    }),
    // Challenge: is the auto-pilot check true at each step?
    table({
      audio:
        'Challenge! Here is the auto-pilot check again: if steps over 4. For each step of the flight, is the check true? Tap T for true or F for false.',
      headers: ['step', 'steps', 'height', 'check true?'],
      rows: [
        ['step 1', '1', '3', '____'],
        ['step 3', '3', '3', '____'],
        ['step 4', '4', '3', '____'],
        ['step 5', '5', '3', '____'],
      ],
      answers: [
        ['step 1', '1', '3', 'F'],
        ['step 3', '3', '3', 'F'],
        ['step 4', '4', '3', 'F'],
        ['step 5', '5', '3', 'T'],
      ],
      hint: 'This check reads steps. Is steps over 4?',
    }),
    h1({
      text: 'The check reads the wrong box!',
      accent: 'AMBER',
      audio:
        'Code Crew, you checked each box and spotted it: the check height job reads the steps box! Nova says: great discovery! Tomorrow we find the first wrong line and the fix. Blast off!',
    }),
    body({
      paragraphs: [
        'The job is named check height.',
        'Its if line reads steps.',
        'Tomorrow: find the fix!',
      ],
      audio:
        'Remember: the job is named check height, but its if line reads steps. Tomorrow we prove it with the logbook and find the fix. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: method step 4. The first wrong line is `if steps over 4`; the fix
// swaps one word. The fix is found and saved, not shipped (Week 12 ships it).
// ---------------------------------------------------------------------------
const thursday = day({
  week: 11,
  label: 'Thursday',
  title: 'Find the fix',
  minutes: 15,
  blocks: [
    h1({
      text: 'Find the fix!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and I have an idea! Yesterday Raven spotted something big. Today we prove it with the logbook, find the first wrong line, and find the fix. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Yesterday Raven spotted something big.',
        'The check height job reads the steps box.',
        'Today the crew makes sure with the logbook.',
        'Then they look for the fix.',
        'Nova says the best fix is small and exact.',
      ],
      audio:
        'Yesterday Raven spotted something big. The check height job reads the steps box. Today the crew makes sure with the logbook. Then they look for the fix. Nova says the best fix is small and exact.',
    }),
    // Warm-up: review Wednesday (which box the check reads).
    pickNext({
      title: 'Warm-up: which box?',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you checked each box inside check height. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Which box does the if line in check height peek in?',
          correct_audio: 'Yes! If steps over 4 peeks in the steps box. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: read the word right after if.',
          shown_steps: progCards('hw1', AP_CHECK),
          choices: [
            boxNameChoice('hw1-steps', 'steps', true),
            boxNameChoice('hw1-height', 'height'),
            boxNameChoice('hw1-count', 'count'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 3. If height over 4. Is this check true or false?',
          correct_audio: 'Yes! 3 is not over 4, so the check is false. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: is 3 bigger than 4?',
          shown_steps: progCards('hw2', ['set height to 3', 'if height over 4']),
          choices: [
            tfChoice('hw2-t', true),
            tfChoice('hw2-f', false, true),
          ],
        },
      ],
    }),
    h2({
      text: 'The first wrong step',
      image: art(planTraceScene(['step 1', 'step 2', 'step 3', 'step 4', 'step 5'], 'height', ['3', '3', '3', '3', '3'], ['3', '3', '3', '3', '1'], { label: 'The flight logbook: height matches the plan on steps 1 to 4, and step 5 is the first wrong row' }), 'scene'),
      image_alt: 'A flight logbook where step 5 is the first wrong row',
      audio:
        'Nova shows the flight logbook. The plan: height stays 3 the whole flight, because 3 is never too high. Steps one, two, three, and four match the plan: green checks. Step five does not match. The plan says 3, but height holds 1. Step five is the first wrong row. So we zoom in on step five.',
    }),
    body({
      paragraphs: [
        'Steps 1 to 4 match the plan.',
        'Step 5 is the first wrong row.',
        'So we zoom in on step 5.',
      ],
      audio:
        'Steps 1 to 4 match the plan. Step 5 is the first wrong row. So we zoom in on step 5, and walk through check height one line at a time.',
    }),
    h2({
      text: 'Zoom in on step 5',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Nova zooms in on step five. Height is 3 and steps is 5. The plan says the ship is not too high, so the check should be false, and the ship should stay level. Now walk through the job lines, from the top.',
    }),
    body({
      paragraphs: [
        'Height is 3. Steps is 5.',
        'The ship is not too high.',
        'So the check should be false.',
      ],
      audio:
        'Height is 3, and steps is 5. The ship is not too high. So the plan says the check should be false.',
    }),
    code({
      lines: AP_CHECK,
      audio:
        'Here is the job again. Job check height. If steps over 4. Then. Lower height by 2. Walk through it at step five, where steps is 5 and height is 3.',
    }),
    pickNext({
      title: 'Find the first wrong line',
      instructions: ['Walk through the job at step 5.', 'Tap the answer.'],
      prompt:
        'Your turn! Walk through check height at step five, one line at a time. Find the first wrong line, then find the fix.',
      rounds: [
        {
          round_audio: 'Round one. At step five, steps is 5. Is the check on line two true or false?',
          correct_audio: 'Yes! 5 is over 4, so the check is true. But the plan says it should be false!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Peek in the box that line two names.',
          shown_steps: progCards('hm1', AP_CHECK),
          choices: [
            tfChoice('hm1-f', false),
            tfChoice('hm1-t', true, true),
          ],
        },
        {
          round_audio: 'Round two. The plan says the check should be false. Nova found it true. Which is the first wrong line?',
          correct_audio: 'Great discovery! Line two is the first wrong line. Line four only did what the check told it to do. The bug is the check!',
          try_again_audio: 'Great hunting, keep going! Nova beeps: walk the job lines from the top. Which line is the first one that does not match the plan?',
          shown_steps: progCards('hm2', AP_CHECK),
          choices: [
            lineChoice('hm2-l4', 'lower height by 2', false, 4),
            lineChoice('hm2-l2', 'if steps over 4', true, 2),
            lineChoice('hm2-l3', 'then:', false, 3),
          ],
        },
        {
          round_audio: 'Round three. Swap just one word to fix the bug. Which line should line two be?',
          correct_audio: 'Yes! If height over 4. Now the check peeks in the height box, just like the job name says. One word, one fix!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: read the job name again. Which box should this check peek in?',
          shown_steps: progCards('hm3', AP_CHECK),
          choices: [
            lineChoice('hm3-s5', 'if steps over 5', false, 2),
            lineChoice('hm3-h4', 'if height over 4', true, 2),
            lineChoice('hm3-su', 'if steps under 4', false, 2),
          ],
        },
      ],
    }),
    h2({
      text: 'One word makes the fix',
      image: art(fixWordScene(), 'illustration'),
      image_alt: 'The word steps is crossed out and height is written above it',
      audio:
        'Here is the fix. In line two, cross out steps, and write height. If height over 4. Now the job checks what its name says: the height. Rocket is jumping up and down. Nova beeps: great discovery!',
    }),
    body({
      paragraphs: [
        'Swap steps for height.',
        'Now the check reads the right box.',
        'It is only one word!',
      ],
      audio:
        'Swap steps for height. Now the check reads the right box. It is only one word! Small and exact, just like Nova said.',
    }),
    pickSequence({
      title: 'Write down the fixed job',
      instructions: ['Build the fixed check height job.', 'The if line must read height.'],
      prompt:
        'Builder time! Put the four cards in order to write down the fixed check height job. Nova will save it safely.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The job name comes first, and the action goes under then.',
      correct:
        'You wrote it! Job check height, if height over 4, then, lower height by 2. Nova saves the fix. Next week, we test it and ship it!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('hb-job', AP_FIXED[0], 0),
        seqCard('hb-if', AP_FIXED[1], 1),
        seqCard('hb-then', AP_FIXED[2], 2),
        seqCard('hb-act', AP_FIXED[3], 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven checks her clue board one last time. Clue one: the drop comes when steps reaches 5. Of course! The check read steps, and 5 is the first number over 4. Clue two: the drop happens inside check height. Yes! The bug line lives right there. Every clue fits. Raven says: that is how you know you found it.',
    }),
    body({
      paragraphs: [
        'Clue one fits. Steps 5 is the first over 4.',
        'Clue two fits. The bug is inside check height.',
      ],
      audio:
        'Clue one fits: steps 5 is the first number over 4. Clue two fits: the bug is inside check height. Every clue fits the bug.',
    }),
    // Challenge: predict what the FIXED job does (on paper, not a flight).
    table({
      audio:
        'Challenge! Here is the fixed job: if height over 4, then lower height by 2. Does the fixed job lower the ship? Tap T for true or F for false. Careful: the fixed check reads height, not steps.',
      headers: ['height', 'steps', 'lowers?'],
      rows: [
        ['3', '5', '____'],
        ['6', '1', '____'],
        ['4', '5', '____'],
        ['5', '2', '____'],
      ],
      answers: [
        ['3', '5', 'F'],
        ['6', '1', 'T'],
        ['4', '5', 'F'],
        ['5', '2', 'T'],
      ],
      hint: 'The fixed check reads height. Is height over 4?',
    }),
    h1({
      text: 'You found the bug!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Code Crew, YOU found the auto-pilot bug! The check read the wrong box, and one word fixes it. Rocket wants to ship it right now, but Raven says: a good crew tests first. Nova saves the fix safely. Next week, we test it and ship it. Blast off!',
    }),
    body({
      paragraphs: [
        'The bug: if steps over 4.',
        'The fix: if height over 4.',
        'Nova saves the fix for next week.',
      ],
      audio:
        'The bug: if steps over 4. The fix: if height over 4. Nova saves the fix for next week, when we test it and ship it. Amazing work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free builds (free_sequence: 5 cards, 4 slots, never gradable).
// Build a check job (buggy or fixed, the kid chooses), then a test for it.
// ---------------------------------------------------------------------------
const EXAMPLE_JOB = ['job check fuel:', 'if fuel under 2', 'then:', 'change fuel by 3'];

const friday = day({
  week: 11,
  label: 'Friday',
  title: 'Build your own checks',
  minutes: 15,
  blocks: [
    h1({
      text: 'Build your own checks!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Build day, Code Crew! Rocket here. We found the auto-pilot bug, and Nova has the fix saved. Today you build your own check jobs and tests, and hear Nova run them. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The crew found the auto-pilot bug!',
        'Rocket wants to ship the fix right now.',
        'Raven says a good crew tests first.',
        'So the fix waits safe in Nova until next week.',
        'Today you build your own check jobs.',
      ],
      audio:
        'The crew found the auto-pilot bug! Rocket wants to ship the fix right now. Raven says a good crew tests first. So the fix waits safe in Nova until next week. Today you build your own check jobs.',
    }),
    // Warm-up: review Thursday (the first wrong line and the fix).
    pickNext({
      title: 'Warm-up: the fix',
      instructions: ['Read the lines.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you found the first wrong line and the fix. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Which line fixes the check height job?',
          correct_audio: 'Yes! If height over 4 reads the height box, just like the job name. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: the job is named check height. Which box should it read?',
          shown_steps: progCards('fw1', AP_CHECK),
          choices: [
            lineChoice('fw1-steps', 'if steps over 4', false, 2),
            lineChoice('fw1-fuel', 'if fuel over 4', false, 2),
            lineChoice('fw1-height', 'if height over 4', true, 2),
          ],
        },
        {
          round_audio: 'Warm-up round two. With the fixed job, height is 3 and steps is 5. What does the ship do?',
          correct_audio: 'Yes! 3 is not over 4, so the fixed check is false. The ship stays level. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: the fixed check reads height. Is height over 4?',
          shown_steps: progCards('fw2', AP_FIXED),
          choices: [
            { id: 'fw2-lower', label: 'lowers by 2', is_correct: false, image: art(LOWER_CARD, 'card') },
            { id: 'fw2-level', label: 'stays level', is_correct: true, image: art(LEVEL_CARD, 'card') },
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(programScene(EXAMPLE_JOB, { label: 'Rocket example job: job check fuel, if fuel under 2, then, change fuel by 3' }), 'illustration'),
      image_alt: 'Rocket example job named check fuel',
      audio:
        'Before you build, Rocket shows you his own check job. It is named check fuel. Read it with me.',
    }),
    code({
      lines: EXAMPLE_JOB,
      audio:
        'Job check fuel. If fuel under 2. Then. Change fuel by 3. If the fuel box holds 0 or 1, Nova adds 3 fuel. If it holds 2 or more, Nova skips the change line.',
    }),
    body({
      paragraphs: [
        'The job is named check fuel.',
        'So the if line reads fuel.',
        'Low fuel? Nova adds 3.',
      ],
      audio:
        'The job is named check fuel. So the if line reads the fuel box. Low fuel? Nova adds 3. The name and the box match!',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? In a good check job, the job name and the if line talk about the same box. Check fuel reads fuel. Check height should read height. When they do not match, look closely!',
    }),
    body({
      paragraphs: [
        'A check job reads the box in its name.',
        'Five cards. Pick four. Press play!',
      ],
      audio:
        'A check job should read the box in its name. For your first build, you get five cards and four slots. Pick four, put them in order, and press play.',
    }),
    h2({
      text: 'Nova will run it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Nova runs your lines exactly as written. You can build the buggy check height job, or the fixed one. Try both, and listen to what Nova says about each line!',
    }),
    freeSequence({
      title: 'Build a check height job',
      instructions: ['Drag four cards into the slots.', 'Press play to listen.'],
      prompt:
        'Builder time! You have five cards: job check height, if height over 4, if steps over 4, then, and lower height by 2. Pick any four, put them in your order, and press play.',
      playIntro: 'Nova reads your check job from the top. Listen closely!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-job', label: 'job check height:', say: 'Job check height! The lines under me belong to the check height job.', image: art(KEYWORD('job check height:'), 'card') },
        { id: 'f-ifh', label: 'if height over 4', say: 'If height over 4! Nova peeks in the height box. Is it over 4?', image: art(KEYWORD('if height over 4'), 'card') },
        { id: 'f-ifs', label: 'if steps over 4', say: 'If steps over 4! Nova peeks in the steps box. Is it over 4?', image: art(KEYWORD('if steps over 4'), 'card') },
        { id: 'f-then', label: 'then:', say: 'Then! If the check is true, Nova runs the line under me.', image: art(KEYWORD('then:'), 'card') },
        { id: 'f-low', label: 'lower height by 2', say: 'Lower height by 2! Nova takes two away from the height box.', image: art(LINE('lower height by 2'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'Which if line did you pick?',
        'Try the other one, too!',
      ],
      audio:
        'Which if line did you pick? Try the other one too, and listen for the difference. One reads height. One reads steps.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'Build a test for the check job.',
      ],
      audio:
        'Flight number two! Now build a test. Fill the boxes, do check height, and have Nova say the height at the end.',
    }),
    freeSequence({
      title: 'Build a test flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Test builder time! Read your five cards: set height to 6, set height to 3, set steps to 5, do check height, say height. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova runs your test from the top. Here we go!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-h6', label: 'set height to 6', say: 'Set height to 6! Nova puts 6 in the height box. That is too high!', image: art(LINE('set height to 6'), 'card') },
        { id: 'f2-h3', label: 'set height to 3', say: 'Set height to 3! Nova puts 3 in the height box. Nice and level.', image: art(LINE('set height to 3'), 'card') },
        { id: 'f2-s5', label: 'set steps to 5', say: 'Set steps to 5! Nova puts 5 in the steps box.', image: art(LINE('set steps to 5'), 'card') },
        { id: 'f2-do', label: 'do check height', say: 'Do check height! Nova runs every line of the check height job.', image: art(LINE('do check height'), 'card') },
        { id: 'f2-say', label: 'say height', say: 'Say height! Nova peeks in the height box and says the number.', image: art(LINE('say height'), 'card') },
      ],
    }),
    h1({
      text: 'Bug found, fix saved!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Bug found, fix saved! Rocket is cheering, Raven is updating her clue board, and Nova is keeping the fix safe. Next week we test the fix on three flights and ship it. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built check jobs and tests!',
        'Show someone the bug and the fix.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'You built check jobs and tests, like a real auto-pilot engineer! Now go show someone the bug and the fix. Tell them which box the check should read. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). Act out the auto-pilot flight with a
// grown-up across an open floor, see the drop at step 5 with your own eyes,
// and make a paper fix card to keep safe for next week.
// ---------------------------------------------------------------------------
const saturday = day({
  week: 11,
  label: 'Saturday',
  title: 'Crew Quest: act out the auto-pilot',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today your grown-up becomes the test ship, and YOU run the auto-pilot!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today your grown-up is the test ship.',
        'You keep the boxes and read the lines.',
        'Watch closely at step 5.',
        'Then make a fix card for next week.',
      ],
      audio:
        'It is the weekend, Code Crew. Today your grown-up is the test ship. You keep the boxes and read the lines. Watch closely at step 5. Then make a fix card for next week.',
    }),
    h2({
      text: 'Make two memory boxes',
      image: art(twoBoxScene(['height', 3], ['steps', 0], { label: 'Two memory boxes: height holds 3 and steps holds 0' }), 'illustration'),
      image_alt: 'Two memory boxes: height holds 3 and steps holds 0',
      audio:
        'Find two cups. Make a name tag that says height, and one that says steps. Write the numbers 0 to 5 on little papers. Then find a clear, open spot on the floor, with room for five small steps. That is your safe test field.',
    }),
    body({
      paragraphs: [
        'Make two cups: height and steps.',
        'Write 0 to 5 on little papers.',
        'Find an open spot on the floor.',
      ],
      audio:
        'Make two cups, height and steps. Write 0 to 5 on little papers. Find a clear, open spot on the floor, with room for five small steps.',
    }),
    h2({
      text: 'The flight program',
      image: art(jobMapScene(), 'illustration'),
      image_alt: 'The flight program does check height on every step',
      audio:
        'Here is the flight program. Put 3 in the height cup and 0 in the steps cup. Your grown-up stands tall, like a ship at height 3. Then you read the repeat lines, five times.',
    }),
    code({
      lines: AP_FLIGHT,
      audio:
        'Set height to 3. Set steps to 0. Repeat 5 times: move right, change steps by 1, do check height. Stop. Land. Each time through, your grown-up takes one small step, and you swap the steps paper for the next number. Then you run check height.',
    }),
    body({
      paragraphs: [
        'Move right: your grown-up takes one small step.',
        'Change steps: swap in the next number.',
        'Then read the check height job.',
      ],
      audio:
        'Move right: your grown-up takes one small step. Change steps by 1: swap in the next number paper. Then read the check height job, line by line.',
    }),
    code({
      lines: AP_CHECK,
      audio:
        'Here is the check height job. Job check height. If steps over 4. Then. Lower height by 2. Peek in the steps cup. If steps is over 4, swap the height paper for a number 2 smaller, and your grown-up gently crouches down low.',
    }),
    body({
      paragraphs: [
        'Is steps over 4? Then lower height by 2.',
        'Your grown-up gently crouches down low.',
        'Watch closely on step 5!',
      ],
      audio:
        'Is steps over 4? Then lower height by 2, and your grown-up gently crouches down low. Watch closely on step 5. There is the drop, at the very same spot!',
    }),
    h2({
      text: 'Make a fix card',
      image: art(fixWordScene(), 'illustration'),
      image_alt: 'The word steps is crossed out and height is written above it',
      audio:
        'Now make a fix card. Take a small strip of paper and write the word height on it. That is the one-word fix. Keep it somewhere safe. Next week, the crew tests the fix and ships it, and your fix card comes too!',
    }),
    body({
      paragraphs: [
        'Write height on a paper strip.',
        'Keep your fix card safe.',
        'Next week, we ship the fix!',
      ],
      audio:
        'Write height on a paper strip. Keep your fix card safe. Next week, we test the fix and ship it!',
    }),
    h2({
      text: 'Level up: tell the story',
      audio:
        'Want to level up your quest? Tell your grown-up the whole bug story, in your own words. Use the words box, steps, and height. Which box did the check read? Which box should it read? Then ask your grown-up what they noticed.',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Act out the auto-pilot with a grown-up.',
        'Watch the drop at step 5.',
        'Make a fix card for next week.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Act out the auto-pilot with your grown-up, watch the drop at step 5, and make a fix card for next week. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your cups, your papers, a clear spot on the floor, and your grown-up test ship.',
    }),
    body({
      paragraphs: [
        'Read the lines. Keep the boxes.',
        'Keep your fix card safe.',
        'Have fun this weekend!',
      ],
      audio:
        'Read the lines and keep the boxes. Keep your fix card safe. Have fun this weekend, Code Crew. On Monday, we ship the fix!',
    }),
  ],
});

export const week11 = week({
  num: 11,
  title: 'Find the Auto-pilot Bug',
  subtitle: 'The check reads the wrong box',
  concept:
    'The crew runs the bug-hunt method on the auto-pilot. Test flights that run part of the flight show the drop only comes when steps is 5. Inside the check height job, the if line reads the steps box instead of the height box. The first wrong line is if steps over 4, and swapping one word gives the fix: if height over 4.',
  // 1A-AP-14: debug errors in a program with sequences and simple loops (the
  // whole week, on the auto-pilot). 1A-AP-09: model how programs store and
  // change data (the steps and height boxes, the logbooks). 1A-AP-10:
  // develop programs with sequences and simple loops (build test 2, the
  // flight steps, Friday's builds). 1A-AP-15: describe the steps and choices
  // made using correct terms (Saturday's tell-the-bug-story quest).
  csta: ['1A-AP-14', '1A-AP-09', '1A-AP-10', '1A-AP-15'],
  // RF.2.4: read grade-level text fluently (every program line and card).
  // 2.OA.B.2: add and subtract within 20 mentally (steps counts, lower by 2,
  // comparing with 4). SL.2.1: collaborative conversation (Saturday's quest).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2', 'CCSS.ELA-LITERACY.SL.2.1'],
  vocab: [
    { term: 'auto-pilot', def: 'The program that flies the test ships.' },
    { term: 'test flight', def: 'A flight you run to check what a program does.' },
    { term: 'wrong box', def: 'A bug where a line reads or changes the wrong memory box.' },
    { term: 'fix', def: 'The change that makes a program match the plan.' },
  ],
  print_note:
    'Print this week so your coder can keep the auto-pilot logbook and a paper fix card for next week.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
