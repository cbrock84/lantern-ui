// Week 12: "Ship the Fix". The capstone and graduation week of Code Crew G2.
// Week 11 found the auto-pilot bug: inside the job `check height`, the check
// read the WRONG BOX (`if steps over 4`), so the ship lowered itself as soon
// as `steps` passed 4, which is always the same spot. This week the crew swaps
// that one word (`if height over 4`), proves the fix with three test flights
// and two-box logbooks, looks back at every big idea of the course, and
// graduates to the Crew Pilot rank.
//
// Day arc: Mon review the bug and swap the word; Tue test flight one with a
// two-box logbook; Wed flights two (low) and three (right at the edge, 4 is
// not over 4) plus a too-high test that shows the job still does its real
// job; Thu every big idea of the course (boxes, counting loops, checks,
// otherwise, jobs, jobs with boxes, the bug-hunt method) and a nine-line read;
// Fri two free flights of the fixed ship; Sat the offline graduation Crew
// Quest (fly the fixed ship with paper boxes, then Rocket names you a Crew
// Pilot). The only reward named is the certificate the app already shows on
// the dashboard when every week is complete (the same wording as the G1
// capstone); nothing physical is promised.
//
// Program-line note: PLAN.md writes the lowering action as the then-line
// `then lower height by 2`, which is five words, and build.mjs caps every
// program line at four. This week keeps every word of the PLAN lines by
// putting the action on its own line under a `then:` line (the same
// colon-means-the-line-under-me rule as `repeat 3 times:` and `job ...:`):
//   job check height: / if height over 4 / then: / lower height by 2
// Short actions keep the one-line form from the PLAN (`then land`).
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
  LINE, KEYWORD, MINIPROG, programScene, day, week,
  BOX, SAY, FLY, twoBoxScene, flightScene,
} from './blocks.mjs';
import { TF, WORD, fixScene, levelFlightScene, logbookScene, ideasScene, graduationScene } from './art-w12.mjs';

// ---------------------------------------------------------------------------
// Programs
// ---------------------------------------------------------------------------
// The auto-pilot job, before and after the one-word fix.
const JOB_BUG = ['job check height:', 'if steps over 4', 'then:', 'lower height by 2'];
const JOB_FIX = ['job check height:', 'if height over 4', 'then:', 'lower height by 2'];

// A test flight: the ship starts at `h`, three steps into the flight, just
// before the old drop spot. Steps counts to 4, the job checks, steps counts to
// 5 (the old drop spot), the job checks again, and Nova says the height.
const flight = (h) => [
  `set height to ${h}`, 'set steps to 3', 'change steps by 1', 'do check height',
  'change steps by 1', 'do check height', 'say height',
];
// Logbook rows [steps, height] after each line of flight(h), with the FIXED
// job and a starting height of 4 or lower (the check is never true).
const flightLog = (h) => [['', h], ['3', h], ['4', h], ['4', h], ['5', h], ['5', h], ['5', h]].map((r) => r.map(String));

// Thursday's nine-line capstone read (every idea in one program).
const CAPSTONE = [
  'set height to 2', 'set steps to 0', 'repeat 3 times:', 'change steps by 1',
  'do check height', 'if steps is 3', 'then say steps', 'otherwise say safe', 'land',
];

// ---------------------------------------------------------------------------
// Card helpers (week01's helpers, plus a few for this week's answer cards)
// ---------------------------------------------------------------------------
const isKeyword = (l) => /^(repeat|if|then|otherwise|job)\b/.test(l);
// A program shown as numbered line cards (warm-ups, prediction rounds).
const progCards = (id, lines) =>
  lines.map((l, i) => ({
    id: `${id}-l${i + 1}`,
    label: l,
    image: art(isKeyword(l) ? KEYWORD(l, i + 1) : LINE(l, i + 1), 'card'),
  }));
// Choice cards. Exactly one per round passes correct: true.
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const nameChoice = (id, name, correct = false) => ({
  id, label: name, is_correct: correct, image: art(BOX(name, ''), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const flyChoice = (id, n, correct = false) => ({
  id, label: n === 0 ? 'stay still' : `${n} ${n === 1 ? 'space' : 'spaces'}`, is_correct: correct, image: art(FLY(n), 'card'),
});
const lineChoice = (id, text, correct = false, num) => ({
  id, label: text, is_correct: correct, image: art(isKeyword(text) ? KEYWORD(text, num) : LINE(text, num), 'card'),
});
const tfChoice = (id, word, correct = false) => ({
  id, label: word, is_correct: correct, image: art(TF(word), 'card'),
});
const wordChoice = (id, text, correct = false) => ({
  id, label: text, is_correct: correct, image: art(WORD(text), 'card'),
});

// ---------------------------------------------------------------------------
// Monday: review the bug Week 11 found, and swap the one word.
// ---------------------------------------------------------------------------
const SPOT_TEST = ['set height to 3', 'set steps to 5', 'do check height', 'say height'];

const monday = day({
  week: 12,
  label: 'Monday',
  title: 'Swap one word',
  minutes: 15,
  blocks: [
    h1({
      text: 'Ship the fix week, Crew!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to week twelve, Code Crew! Rocket here, and I have an idea! Last week you and Raven found the auto-pilot bug. This week we fix it, we test it, and then we celebrate, because this is graduation week! Nova is buzzing with excitement. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Last week, Raven found the auto-pilot bug.',
        'It was hiding inside the check height job.',
        'The check peeked in the wrong box.',
        'It read steps when it should read height.',
        'This week, the crew ships the fix.',
        'Then the crew tests it, again and again.',
      ],
      audio:
        'Last week, Raven found the auto-pilot bug. It was hiding inside the check height job. The check peeked in the wrong box. It read steps when it should read height. This week, the crew ships the fix. Then the crew tests it, again and again, until everyone is sure.',
    }),
    // Warm-up: review Week 11 (the bug is a check that reads the wrong box).
    pickNext({
      title: 'Warm-up: the bug we found',
      instructions: ['Remember last week.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Last week you were a real bug hunter. Let us remember exactly what you found, with three quick rounds.',
      rounds: [
        {
          round_audio: 'Round one. Here is the old check height job, with the bug still inside. The job is meant to keep the ship from flying too high. Which line peeks in the wrong box?',
          correct_audio: 'Yes! If steps over 4 peeks in the steps box. A job called check height should peek in the height box. Bug found, again!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Read each line and ask, which box does it peek in? Does that box match the job name?',
          shown_steps: progCards('mw1', JOB_BUG),
          choices: [
            lineChoice('mw1-l1', 'job check height:', false, 1),
            lineChoice('mw1-l2', 'if steps over 4', true, 2),
            lineChoice('mw1-l4', 'lower height by 2', false, 4),
          ],
        },
        {
          round_audio: 'Round two. Height holds 3. Steps holds 5. Here is the old check: if steps over 4. Is the old check true or false?',
          correct_audio: 'Yes! Steps holds 5, and 5 is over 4, so the old check was true. That is why the ship lowered itself right at step 5!',
          try_again_audio: 'Good try! Nova beeps: which box does this if line peek in? What number is inside that box?',
          shown_steps: progCards('mw2', ['set height to 3', 'set steps to 5', 'if steps over 4']),
          choices: [
            tfChoice('mw2-t', 'true', true),
            tfChoice('mw2-f', 'false'),
          ],
        },
        {
          round_audio: 'Round three. The check needs a box name in the blank. Which box should the fixed check peek in?',
          correct_audio: 'Yes! The job keeps the ship from flying too high, so it has to peek in the height box. Warm-up complete!',
          try_again_audio: 'So close! Nova beeps: look at the name of the job. The name is a clue.',
          shown_steps: progCards('mw3', ['if ____ over 4']),
          choices: [
            nameChoice('mw3-steps', 'steps'),
            nameChoice('mw3-height', 'height', true),
            nameChoice('mw3-speed', 'speed'),
          ],
        },
      ],
    }),
    h2({
      text: 'The drop at step 5',
      image: art(flightScene(), 'illustration'),
      image_alt: 'A test ship flight path that drops down at the same spot',
      audio:
        'Here is the flight map from the very first week. Level, level, level, and then a gentle drop, right at the circled spot. Now we know why. At that spot the steps box had just reached 5, and the old check asked about steps.',
    }),
    body({
      paragraphs: [
        'Every flight dropped at the same spot.',
        'The steps box had just reached 5.',
        'The check read steps, not height.',
      ],
      audio:
        'Every flight dropped at the same spot, because the steps box had just reached 5 there. The check read steps, not height. The ship was never too high. The check was just looking in the wrong box.',
    }),
    h2({
      text: 'Swap one word',
      image: art(fixScene(), 'illustration'),
      image_alt: 'The check line with steps crossed out and height written in',
      audio:
        'Here is the fix, and it is tiny! Cross out the word steps. Write the word height in its place. If steps over 4 becomes if height over 4. One word. That is the whole fix.',
    }),
    body({
      paragraphs: [
        'Cross out steps.',
        'Write height in its place.',
        'Every other word stays the same.',
      ],
      audio:
        'Cross out steps. Write height in its place. Every other word stays exactly the same: if, over, 4, and the lower line too. Coders call this a small fix. Small fixes are the best kind!',
    }),
    code({
      lines: JOB_FIX,
      audio:
        'Here is the fixed job. Read it with me. Line one: job check height, with a colon. The lines under it belong to the job. Line two: if height over 4. Line three: then, with a colon. The line under then runs only when the check is true. Line four: lower height by 2. So now, the job only lowers the ship when the ship really is too high.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks closely at the fixed job. What do you notice? The job is named check height. And now the check line says height too. The name and the check finally match. That is a great sign that the fix is right. But Raven says: a good sign is not proof. We still need to test it.',
    }),
    body({
      paragraphs: [
        'The job is named check height.',
        'Now the check reads height too.',
        'The name and the check match!',
      ],
      audio:
        'The job is named check height. Now the check reads height too. The name and the check match! Next, let us test the fixed job with Nova.',
    }),
    pickNext({
      title: 'Test the fixed check',
      instructions: ['The job check height is fixed now.', 'Tap what Nova says.'],
      prompt:
        'Your turn! The check height job is fixed now. Read each little test program, run the fixed job in your head, and tap what Nova says.',
      rounds: [
        {
          round_audio: 'Round one, the big test. Set height to 3. Set steps to 5. Do check height. Say height. Steps is at the old drop spot. What does Nova say?',
          correct_audio: 'Yes! The fixed job peeks in height. 3 is not over 4, so nothing is lowered, and Nova says 3. No drop at step 5!',
          try_again_audio: 'That is okay! Nova beeps: would you like a hint? The fixed job peeks in height, not steps. Is the height number over 4?',
          shown_steps: progCards('mt1', SPOT_TEST),
          choices: [
            sayChoice('mt1-1', '1'),
            sayChoice('mt1-3', '3', true),
            sayChoice('mt1-5', '5'),
          ],
        },
        {
          round_audio: 'Round two. This time the ship starts too high. Set height to 6. Set steps to 2. Do check height. Say height. What does Nova say?',
          correct_audio: 'Yes! 6 is over 4, so the job lowers height by 2. 6 take away 2 is 4. The job still keeps the ship from flying too high!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: is 6 over 4? If it is, what does the line under then do to the box?',
          shown_steps: progCards('mt2', ['set height to 6', 'set steps to 2', 'do check height', 'say height']),
          choices: [
            sayChoice('mt2-6', '6'),
            sayChoice('mt2-4', '4', true),
            sayChoice('mt2-2', '2'),
          ],
        },
        {
          round_audio: 'Round three, a tricky one! Set height to 4. Set steps to 5. Do check height. Say height. What does Nova say?',
          correct_audio: 'Yes! 4 is not over 4. It is the very same number. So nothing is lowered, and Nova says 4. Sharp eyes!',
          try_again_audio: 'Tricky one, great try! Nova beeps: is 4 over 4, or is it the very same number?',
          shown_steps: progCards('mt3', ['set height to 4', 'set steps to 5', 'do check height', 'say height']),
          choices: [
            sayChoice('mt3-2', '2'),
            sayChoice('mt3-5', '5'),
            sayChoice('mt3-4', '4', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now you build the fixed job.',
        'Put the four lines in order.',
      ],
      audio:
        'Now you build the fixed job yourself. Put the four lines in order. Here is a coder tip: the job line always comes first, because it gives the lines under it a name.',
    }),
    pickSequence({
      title: 'Build the fixed job',
      instructions: ['Read each card.', 'Build the fixed check height job.'],
      prompt:
        'Builder time! Put the four lines of the fixed check height job in order: the job name, the check, the then line, and the action.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? The line under then only runs when the check is true.',
      correct:
        'You built it! Job check height, if height over 4, then, lower height by 2. You shipped the fix. Rocket is cheering!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'mb-job', label: 'job check height:', image: art(KEYWORD('job check height:'), 'card'), correct_slot: 0 },
        { id: 'mb-if', label: 'if height over 4', image: art(KEYWORD('if height over 4'), 'card'), correct_slot: 1 },
        { id: 'mb-then', label: 'then:', image: art(KEYWORD('then:'), 'card'), correct_slot: 2 },
        { id: 'mb-lower', label: 'lower height by 2', image: art(LINE('lower height by 2'), 'card'), correct_slot: 3 },
      ],
    }),
    // Challenge: does the FIXED job lower the ship? (steps never matters now)
    table({
      audio:
        'Tricky ones! For each row, the boxes hold these numbers, and then the fixed check height job runs. Does the ship get lowered? Tap T for true or F for false. Watch out: some rows have a big steps number, to try to trick you.',
      headers: ['boxes hold', 'ship lowers?'],
      rows: [
        ['height 3, steps 5', '____'],
        ['height 6, steps 1', '____'],
        ['height 4, steps 6', '____'],
        ['height 5, steps 2', '____'],
      ],
      answers: [
        ['height 3, steps 5', 'F'],
        ['height 6, steps 1', 'T'],
        ['height 4, steps 6', 'F'],
        ['height 5, steps 2', 'T'],
      ],
      hint: 'The fixed job only peeks in the height box.',
    }),
    h1({
      text: 'One word, one fix!',
      accent: 'AMBER',
      audio:
        'Code Crew, you shipped the fix! One word, steps, became height, and now the job looks in the right box. You even proved it still lowers a ship that is really too high. Tomorrow we fly a whole test flight and keep a logbook of two boxes at once. Blast off!',
    }),
    body({
      paragraphs: [
        'The bug read the wrong box.',
        'You swapped steps for height.',
        'Tomorrow: the first test flight!',
      ],
      audio:
        'Remember: the bug read the wrong box, and you swapped steps for height. Tomorrow is the first real test flight. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: test flight one (height 3) with a two-box logbook.
// ---------------------------------------------------------------------------
const FLIGHT_1 = flight(3);
const SPOT_BUILD = ['set height to 3', 'set steps to 4', 'change steps by 1', 'do check height', 'say height'];

const tuesday = day({
  week: 12,
  label: 'Tuesday',
  title: 'Test flight one',
  minutes: 15,
  blocks: [
    h1({
      text: 'Test flight one!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I cannot wait! The fix is in. Today is test flight number one. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The fix is in, and Rocket is so excited.',
        'He wants to fly the ship right now!',
        'Raven smiles and holds up her logbook.',
        'First we test it, she says.',
        'A test flight shows if the fix really works.',
        'Nova writes down both boxes, line by line.',
      ],
      audio:
        'The fix is in, and Rocket is so excited. He wants to fly the ship right now! Raven smiles and holds up her logbook. First we test it, she says. A test flight shows if the fix really works. Nova writes down both boxes, line by line, so nobody has to guess.',
    }),
    // Warm-up: review Monday (the one-word fix).
    pickNext({
      title: 'Warm-up: the one-word fix',
      instructions: ['Remember the fix.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you swapped one word in the check height job. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Here is the old, buggy check line. Which card is the fixed line?',
          correct_audio: 'Yes! If height over 4. Only the box name changed. Your fix is remembered!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: the fix changed only one word. Which card changed just the box name?',
          shown_steps: progCards('tw1', ['if steps over 4']),
          choices: [
            lineChoice('tw1-a', 'if steps over 5'),
            lineChoice('tw1-b', 'if height over 4', true),
            lineChoice('tw1-c', 'if speed over 4'),
          ],
        },
        {
          round_audio: 'Warm-up round two. The job is fixed. Set height to 5. Do check height. Say height. What does Nova say?',
          correct_audio: 'Yes! 5 is over 4, so the job lowers height by 2, and Nova says 3. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: is 5 over 4? If it is, take away 2.',
          shown_steps: progCards('tw2', ['set height to 5', 'do check height', 'say height']),
          choices: [
            sayChoice('tw2-5', '5'),
            sayChoice('tw2-1', '1'),
            sayChoice('tw2-3', '3', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Flight one, line by line',
      image: art(programScene(FLIGHT_1, { label: 'Test flight one: seven lines that count steps to 5 and check height twice' }), 'illustration'),
      image_alt: 'Test flight one, a seven-line program',
      audio:
        'Here is test flight one. Seven lines. The height box starts at 3. The steps box starts at 3 too, just before the old drop spot, so the test does not take all day. Then steps counts up to 4, the job checks height, steps counts up to 5, and the job checks height again, right at the old drop spot.',
    }),
    body({
      paragraphs: [
        'Height starts at 3.',
        'Steps starts at 3, just before the spot.',
        'Steps counts to 4, then to 5.',
      ],
      audio:
        'Height starts at 3. Steps starts at 3, just before the old drop spot. Steps counts to 4, then to 5. After each count, the auto-pilot runs the fixed check height job.',
    }),
    code({
      lines: FLIGHT_1,
      audio:
        'Read it with me, and touch each line. Set height to 3. Set steps to 3. Change steps by 1. Do check height. Change steps by 1. Do check height. Say height. Two boxes to keep track of this time!',
    }),
    h2({
      text: 'Nova keeps a two-box logbook',
      image: art(logbookScene(FLIGHT_1, flightLog(3), { label: 'A logbook of test flight one: steps goes 3, 4, 5 and height stays 3' }), 'scene'),
      image_alt: 'A logbook: steps climbs to 5 and height stays 3 on every row',
      audio:
        'Nova projects the logbook. This one has two columns, one for steps and one for height. Look down the steps column: empty, then 3, 4, 4, 5, 5, 5. Now look down the height column: 3 on every single row. Line six is the old drop spot. With the old job, height would have dropped to 1 there. Now it stays at 3.',
    }),
    body({
      paragraphs: [
        'Each row shows both boxes.',
        'After line 6, height still holds 3.',
        'No drop at step 5!',
      ],
      audio:
        'Each row shows both boxes. After line 6, the old drop spot, height still holds 3. No drop at step 5!',
    }),
    pickNext({
      title: 'Track flight one',
      instructions: ['Track both boxes, line by line.', 'Tap the answer.'],
      prompt:
        'Your turn to be the logbook! Track both boxes in your head, line by line, and tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. The first three lines of flight one. Set height to 3. Set steps to 3. Change steps by 1. What does the steps box hold now?',
          correct_audio: 'Yes! Steps started at 3, and change adds 1, so steps holds 4. Height did not move at all.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Which box does the change line change?',
          shown_steps: progCards('tt1', FLIGHT_1.slice(0, 3)),
          choices: [
            boxChoice('tt1-3', 'steps', 3),
            boxChoice('tt1-4', 'steps', 4, true),
            boxChoice('tt1-5', 'steps', 5),
          ],
        },
        {
          round_audio: 'Round two. Now add line four: do check height. After line four, what does the height box hold?',
          correct_audio: 'Yes! Height holds 3, and 3 is not over 4, so the job leaves it alone. Still 3!',
          try_again_audio: 'Good thinking! Nova beeps: the job peeks in height. Is that number over 4?',
          shown_steps: progCards('tt2', FLIGHT_1.slice(0, 4)),
          choices: [
            boxChoice('tt2-1', 'height', 1),
            boxChoice('tt2-4', 'height', 4),
            boxChoice('tt2-3', 'height', 3, true),
          ],
        },
        {
          round_audio: 'Round three, the whole flight! Seven lines. What does Nova say at the very end?',
          correct_audio: 'Yes! Height stayed at 3 the whole flight, even at step 5. Nova says 3. Test flight one passed!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: follow only the height box. Does any line change it?',
          shown_steps: progCards('tt3', FLIGHT_1),
          choices: [
            sayChoice('tt3-1', '1'),
            sayChoice('tt3-3', '3', true),
            sayChoice('tt3-5', '5'),
          ],
        },
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven puts the old logbook next to the new one. What do you notice? They match on every row, until line six. In the old logbook, height fell from 3 to 1 on line six. In the new logbook, it stays 3. The only difference is one word in the job.',
    }),
    body({
      paragraphs: [
        'The old job lowered the ship on line 6.',
        'The fixed job does not.',
        'One word made the difference!',
      ],
      audio:
        'The old job lowered the ship on line 6. The fixed job does not. One word made the whole difference!',
    }),
    body({
      paragraphs: [
        'Now build a short spot test.',
        'Fill both boxes first, in either order.',
      ],
      audio:
        'Now build a short spot test. Nova must count steps up to the old drop spot, check height, and say the height. Fill both boxes first. They can go in either order.',
    }),
    pickSequence({
      title: 'Build the spot test',
      instructions: ['Fill both boxes, count, check, then say.'],
      prompt:
        'Builder time! Put the five lines in order: fill the two boxes, count steps up by 1, run the fixed job, and say the height last.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? A box needs a number before a line can change it or check it.',
      correct:
        'You built it! Both boxes filled, steps counts to 5, the fixed job checks height, and Nova says 3. No drop at the spot!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        { id: 'tb-seth', label: SPOT_BUILD[0], image: art(LINE(SPOT_BUILD[0]), 'card'), acceptable_slots: [0, 1] },
        { id: 'tb-sets', label: SPOT_BUILD[1], image: art(LINE(SPOT_BUILD[1]), 'card'), acceptable_slots: [0, 1] },
        { id: 'tb-chg', label: SPOT_BUILD[2], image: art(LINE(SPOT_BUILD[2]), 'card'), correct_slot: 2 },
        { id: 'tb-do', label: SPOT_BUILD[3], image: art(LINE(SPOT_BUILD[3]), 'card'), correct_slot: 3 },
        { id: 'tb-say', label: SPOT_BUILD[4], image: art(LINE(SPOT_BUILD[4]), 'card'), correct_slot: 4 },
      ],
    }),
    // Challenge: check Nova's two-box logbook for flight one.
    table({
      audio:
        'Logbook check! This is flight one: set height to 3, set steps to 3, change steps by 1, do check height, change steps by 1, do check height, say height. For each row, is the logbook right? Tap T for true or F for false.',
      headers: ['after', 'steps', 'height', 'true?'],
      rows: [
        ['line 3', '4', '3', '____'],
        ['line 4', '5', '3', '____'],
        ['line 5', '5', '3', '____'],
        ['line 6', '5', '1', '____'],
      ],
      answers: [
        ['line 3', '4', '3', 'T'],
        ['line 4', '5', '3', 'F'],
        ['line 5', '5', '3', 'T'],
        ['line 6', '5', '1', 'F'],
      ],
      hint: 'Only a change line moves steps.',
    }),
    h2({
      text: 'Flight one: no drop!',
      image: art(levelFlightScene(), 'illustration'),
      image_alt: 'A test ship flying level all the way, with no drop',
      audio:
        'Here is the flight map for test flight one. Level, level, level, and level again. Where the old drop used to be, there is a big green check. Test flight one passed!',
    }),
    h1({
      text: 'Flight one passed!',
      accent: 'AMBER',
      audio:
        'Code Crew, test flight one passed! You kept a two-box logbook like a real test pilot, and you proved the ship stays level at step 5. Raven says one test is good, but tomorrow we run two more. Blast off!',
    }),
    body({
      paragraphs: [
        'A logbook can track two boxes.',
        'Height stayed 3 the whole flight.',
        'Tomorrow: flights two and three!',
      ],
      audio:
        'Remember: a logbook can track two boxes at once. Height stayed 3 the whole flight. Tomorrow we test flights two and three. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: flight two (starts low, at 2) and flight three (right at the
// edge, at 4: 4 is not over 4), plus a too-high test the job still handles.
// ---------------------------------------------------------------------------
const FLIGHT_2 = flight(2);
const FLIGHT_3 = flight(4);
const FLIGHT_5 = flight(5);

const wednesday = day({
  week: 12,
  label: 'Wednesday',
  title: 'Flights two and three',
  minutes: 15,
  blocks: [
    h1({
      text: 'Two more test flights!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here. Flight one passed, and I did a happy dance. But Raven has a plan for two more flights, and I have to admit, it is a good plan. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Flight one passed, and Rocket cheers.',
        'But Raven wants more proof.',
        'One test is good. Three tests are better.',
        'Flight two starts low, at height 2.',
        'Flight three starts right at the edge, at 4.',
        'Will the ship stay level every time?',
      ],
      audio:
        'Flight one passed, and Rocket cheers. But Raven wants more proof. One test is good. Three tests are better. Flight two starts low, at height 2. Flight three starts right at the edge, at height 4. Will the ship stay level every time?',
    }),
    // Warm-up: review Tuesday (track two boxes).
    pickNext({
      title: 'Warm-up: two boxes',
      instructions: ['Track both boxes.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you tracked two boxes at once. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 3. Set steps to 4. Change steps by 1. What does the steps box hold?',
          correct_audio: 'Yes! 4 plus 1 is 5. Steps holds 5, the old drop spot. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: which box does the change line add to?',
          shown_steps: progCards('ww1', ['set height to 3', 'set steps to 4', 'change steps by 1']),
          choices: [
            boxChoice('ww1-5', 'steps', 5, true),
            boxChoice('ww1-4', 'steps', 4),
            boxChoice('ww1-3', 'steps', 3),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 3. Set steps to 5. Do check height. Say height. What does Nova say?',
          correct_audio: 'Yes! 3 is not over 4, so Nova says 3. The fix holds. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: the fixed job only peeks in one box. Which one?',
          shown_steps: progCards('ww2', SPOT_TEST),
          choices: [
            sayChoice('ww2-1', '1'),
            sayChoice('ww2-5', '5'),
            sayChoice('ww2-3', '3', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Why test three flights?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven explains her plan. Let’s investigate! A good test tries different numbers. Flight one used a middle number, 3. Flight two uses a low number, 2. And flight three uses the number right at the edge, 4, because edges are where sneaky bugs like to hide.',
    }),
    body({
      paragraphs: [
        'Try a low number.',
        'Try a middle number.',
        'Try the number right at the edge.',
      ],
      audio:
        'Try a low number. Try a middle number. Try the number right at the edge. Three different tests give three different chances to catch a bug.',
    }),
    code({
      lines: FLIGHT_2,
      audio:
        'Here is flight two. It is just like flight one, except line one: set height to 2. Read it with me. Set height to 2. Set steps to 3. Change steps by 1. Do check height. Change steps by 1. Do check height. Say height.',
    }),
    pickNext({
      title: 'Flight two',
      instructions: ['Read flight two.', 'Tap the answer.'],
      prompt:
        'Flight two, your turn! Read every line and keep both boxes in your head.',
      rounds: [
        {
          round_audio: 'Round one. Here is all of flight two. What does Nova say at the end?',
          correct_audio: 'Yes! Height started at 2, and 2 is not over 4, so it never changed. Nova says 2. Flight two passed!',
          try_again_audio: 'That is okay! Nova beeps: would you like a hint? Look at line one. Does any later line change height?',
          shown_steps: progCards('wa1', FLIGHT_2),
          choices: [
            sayChoice('wa1-5', '5'),
            sayChoice('wa1-2', '2', true),
            sayChoice('wa1-0', '0'),
          ],
        },
        {
          round_audio: 'Round two. At the old drop spot, height holds 2 and steps holds 5. Is the fixed check true or false?',
          correct_audio: 'Yes! False. The fixed check peeks in height, and 2 is not over 4. The big steps number does not matter anymore.',
          try_again_audio: 'Good thinking! Nova beeps: which box does the fixed check peek in? What number is in it?',
          shown_steps: progCards('wa2', ['set height to 2', 'set steps to 5', 'if height over 4']),
          choices: [
            tfChoice('wa2-t', 'true'),
            tfChoice('wa2-f', 'false', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Flight three: right at the edge',
      image: art(logbookScene(FLIGHT_3, flightLog(4), { label: 'A logbook of test flight three: steps goes 3, 4, 5 and height stays 4' }), 'scene'),
      image_alt: 'A logbook: steps climbs to 5 and height stays 4 on every row',
      audio:
        'Flight three starts right at the edge: height 4. Look at the logbook. Steps climbs to 5, and height stays 4 on every row. Why? The check asks: is height over 4? 4 is not over 4. It is exactly 4. So the job never lowers it.',
    }),
    body({
      paragraphs: [
        'Height starts at 4.',
        'Is 4 over 4? No, it is the same.',
        'So the ship stays at 4.',
      ],
      audio:
        'Height starts at 4. Is 4 over 4? No. 4 is the same as 4, not more. So the ship stays at 4 the whole flight.',
    }),
    code({
      lines: FLIGHT_3,
      audio:
        'Here is flight three. Set height to 4. Set steps to 3. Change steps by 1. Do check height. Change steps by 1. Do check height. Say height. Keep both boxes in your head.',
    }),
    pickNext({
      title: 'Flight three and a tricky one',
      instructions: ['Run the job each time it appears.', 'Tap what Nova says.'],
      prompt:
        'Flight three, and then a tricky bonus flight from Raven. Run the fixed job every time you see do check height.',
      rounds: [
        {
          round_audio: 'Round one. Here is all of flight three. What does Nova say at the end?',
          correct_audio: 'Yes! 4 is not over 4, so height stays 4 the whole flight. Nova says 4. Flight three passed!',
          try_again_audio: 'Nova beeps: would you like a hint? Is 4 over 4, or is it the very same number?',
          shown_steps: progCards('wb1', FLIGHT_3),
          choices: [
            sayChoice('wb1-2', '2'),
            sayChoice('wb1-4', '4', true),
            sayChoice('wb1-5', '5'),
          ],
        },
        {
          round_audio: 'Tricky bonus! This flight starts too high, at height 5. The job runs two times. What does Nova say at the end?',
          correct_audio: 'Yes! The first check sees 5, which is over 4, so height goes down to 3. The second check sees 3, which is not over 4, so nothing changes. Nova says 3!',
          try_again_audio: 'Great try, this one is tricky! Nova beeps: run the job one time at a time. What does height hold after the first check?',
          shown_steps: progCards('wb2', FLIGHT_5),
          choices: [
            sayChoice('wb2-1', '1'),
            sayChoice('wb2-5', '5'),
            sayChoice('wb2-3', '3', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a too-high test.',
        'Start the ship at height 6.',
      ],
      audio:
        'Now build a too-high test. The ship starts at height 6. The job should lower it, Nova should say the new height, and then the ship lands.',
    }),
    pickSequence({
      title: 'Build the too-high test',
      instructions: ['Fill the box, check it, say it, land.'],
      prompt:
        'Builder time! Put the four lines in order: fill the height box with 6, run the fixed job, say the height, and land last.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? The job can only check a box that already has a number.',
      correct:
        'You built it! Height starts at 6, the job lowers it to 4, Nova says 4, and the ship lands. The job does its real job!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'wt-set', label: 'set height to 6', image: art(LINE('set height to 6'), 'card'), correct_slot: 0 },
        { id: 'wt-do', label: 'do check height', image: art(LINE('do check height'), 'card'), correct_slot: 1 },
        { id: 'wt-say', label: 'say height', image: art(LINE('say height'), 'card'), correct_slot: 2 },
        { id: 'wt-land', label: 'land', image: art(LINE('land'), 'card'), correct_slot: 3 },
      ],
    }),
    // Challenge: the three flights' logbook results (plus the too-high test).
    table({
      audio:
        'Test report time! Each row says how a flight started and what Nova said at the end. Every flight uses the same seven lines, only the starting height changes. Is each row right? Tap T for true or F for false.',
      headers: ['flight', 'starts at', 'Nova says', 'true?'],
      rows: [
        ['flight 1', 'height 3', '3', '____'],
        ['flight 2', 'height 2', '0', '____'],
        ['flight 3', 'height 4', '2', '____'],
        ['too high', 'height 6', '4', '____'],
      ],
      answers: [
        ['flight 1', 'height 3', '3', 'T'],
        ['flight 2', 'height 2', '0', 'F'],
        ['flight 3', 'height 4', '2', 'F'],
        ['too high', 'height 6', '4', 'T'],
      ],
      hint: 'The job only lowers height when height is over 4.',
    }),
    h1({
      text: 'Three flights, no drops!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Code Crew, three test flights, and not one drop! A low flight, a middle flight, and a flight right at the edge. You even proved the job still lowers a ship that starts too high. That is real proof, and Raven is smiling. Tomorrow we look back at every big idea you learned this year. Blast off!',
    }),
    body({
      paragraphs: [
        'Test low, middle, and the edge.',
        'Every flight stayed level.',
        'The fix works!',
      ],
      audio:
        'Remember: test a low number, a middle number, and the number at the edge. Every flight stayed level. The fix works! Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: every big idea of the course, then a nine-line read that uses
// them all.
// ---------------------------------------------------------------------------
const BIG_IDEAS = ['memory boxes', 'counting loops', 'checks', 'otherwise', 'jobs', 'jobs with boxes', 'bug-hunt method'];

const thursday = day({
  week: 12,
  label: 'Thursday',
  title: 'Every big idea',
  minutes: 15,
  blocks: [
    h1({
      text: 'Look back at every idea',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Code Crew! Rocket here. The bug is fixed, the ship flies level, and graduation is almost here. Today we look back at every big idea you learned, and you will be amazed how many there are. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The bug is fixed, and the ship flies level.',
        'Tomorrow the crew flies it just for fun.',
        'But first, Raven opens her big logbook.',
        'It holds every idea from the whole course.',
        'Boxes, loops, checks, jobs, and bug hunting.',
        'Let us look back at how far you came!',
      ],
      audio:
        'The bug is fixed, and the ship flies level. Tomorrow the crew flies it just for fun. But first, Raven opens her big logbook. It holds every idea from the whole course. Boxes, loops, checks, jobs, and bug hunting. Let us look back at how far you came!',
    }),
    // Warm-up: review Wednesday (test the edge; the job still handles too high).
    pickNext({
      title: 'Warm-up: test the edge',
      instructions: ['Think about the fixed job.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you tested the edge and a too-high flight. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Height holds 4. Steps holds 5. The fixed check says: if height over 4. True or false?',
          correct_audio: 'Yes! False. 4 is not over 4. The edge test passed. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 4 more than 4, or the same?',
          shown_steps: progCards('hw1', ['set height to 4', 'set steps to 5', 'if height over 4']),
          choices: [
            tfChoice('hw1-t', 'true'),
            tfChoice('hw1-f', 'false', true),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 6. Do check height. Say height. What does Nova say?',
          correct_audio: 'Yes! 6 is over 4, so the job takes away 2. Nova says 4. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: is 6 over 4? If it is, the job lowers height by 2.',
          shown_steps: progCards('hw2', ['set height to 6', 'do check height', 'say height']),
          choices: [
            sayChoice('hw2-6', '6'),
            sayChoice('hw2-4', '4', true),
            sayChoice('hw2-2', '2'),
          ],
        },
      ],
    }),
    h2({
      text: 'Seven big ideas',
      image: art(ideasScene(BIG_IDEAS, { label: 'Seven big ideas: memory boxes, counting loops, checks, otherwise, jobs, jobs with boxes, bug-hunt method' }), 'scene'),
      image_alt: 'A board of seven big coding ideas from the course',
      audio:
        'Raven’s big logbook shows seven big ideas. One, memory boxes. Two, counting loops. Three, checks. Four, otherwise. Five, jobs. Six, jobs that use boxes. And seven, the bug-hunt method. You used every single one of them to fix the auto-pilot.',
    }),
    body({
      paragraphs: [
        'Boxes hold numbers.',
        'Loops repeat a line. Checks ask a question.',
        'Jobs give lines a name.',
      ],
      audio:
        'Boxes hold numbers. Loops repeat a line. Checks ask a question, and otherwise gives the other path. Jobs give a group of lines a name. Let us test every idea with a quick quiz!',
    }),
    pickNext({
      title: 'Big idea quiz',
      instructions: ['One round for each big idea.', 'Tap the answer.'],
      prompt:
        'Big idea quiz! Four rounds, four big ideas. Read each little program and tap the answer.',
      rounds: [
        {
          round_audio: 'Memory boxes! Set height to 5. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! 5 take away 2 is 3. Lower takes away from the box. Box power!',
          try_again_audio: 'That is okay! Nova beeps: would you like a hint? Lower takes away from the number in the box.',
          shown_steps: progCards('hq1', ['set height to 5', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('hq1-5', '5'),
            sayChoice('hq1-3', '3', true),
            sayChoice('hq1-7', '7'),
          ],
        },
        {
          round_audio: 'Counting loops! Set count to 0. Repeat 3 times: change count by 1. Say count. What does Nova say?',
          correct_audio: 'Yes! The repeat runs the change line three times: 1, 2, 3. Nova says 3. Loop power!',
          try_again_audio: 'Good thinking! Nova beeps: how many times does the line under the repeat run? Add 1 each time.',
          shown_steps: progCards('hq2', ['set count to 0', 'repeat 3 times:', 'change count by 1', 'say count']),
          choices: [
            sayChoice('hq2-1', '1'),
            sayChoice('hq2-0', '0'),
            sayChoice('hq2-3', '3', true),
          ],
        },
        {
          round_audio: 'Checks and otherwise! Set height to 2. If height over 3, then land. Otherwise say safe. What does Nova do?',
          correct_audio: 'Yes! 2 is not over 3, so the check is false, and the otherwise line runs. Nova says safe. Check power!',
          try_again_audio: 'So close! Nova beeps: is the check true or false? Which line runs for that answer?',
          shown_steps: progCards('hq3', ['set height to 2', 'if height over 3', 'then land', 'otherwise say safe']),
          choices: [
            lineChoice('hq3-land', 'land'),
            sayChoice('hq3-safe', 'safe', true),
            sayChoice('hq3-2', '2'),
          ],
        },
        {
          round_audio: 'Jobs with boxes! The takeoff job has one line: fly up height. Set height to 2. Do takeoff. How high does Nova fly?',
          correct_audio: 'Yes! Do takeoff runs the job, the job peeks in the height box, and Nova flies up 2 spaces. Job power!',
          try_again_audio: 'Great try! Nova beeps: what line is inside the takeoff job? What number is in the box it peeks in?',
          shown_steps: [
            { id: 'hq4-job', label: 'the takeoff job', image: art(MINIPROG(['job takeoff:', 'fly up height']), 'card') },
            ...progCards('hq4', ['set height to 2', 'do takeoff']),
          ],
          choices: [
            flyChoice('hq4-0', 0),
            flyChoice('hq4-2', 2, true),
            flyChoice('hq4-1', 1),
          ],
        },
      ],
    }),
    h2({
      text: 'The bug-hunt method',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Nova projects the seventh big idea: the bug-hunt method. Nova beeps: this is how we found the auto-pilot bug! First, keep a logbook. Next, run part of the program. Then, check each box. And last, find the first wrong line. Four steps, no guessing.',
    }),
    body({
      paragraphs: [
        'Keep a logbook.',
        'Run part of the program.',
        'Check each box.',
        'Find the first wrong line.',
      ],
      audio:
        'Keep a logbook. Run part of the program. Check each box. Find the first wrong line. That is the bug-hunt method, and it works on any program.',
    }),
    pickSequence({
      title: 'Order the bug-hunt method',
      instructions: ['Put the four steps in order.'],
      prompt:
        'Builder time! Put the four steps of the bug-hunt method in order, the way you used them to find the auto-pilot bug.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? You need somewhere to write the boxes before you can check them.',
      correct:
        'You did it! Keep a logbook, run part of it, check each box, find the first wrong line. That is exactly how you found the bug!',
      slot_labels: ['step 1', 'step 2', 'step 3', 'step 4'],
      cards: [
        { id: 'hm-log', label: 'keep a logbook', image: art(WORD('keep a logbook'), 'card'), correct_slot: 0 },
        { id: 'hm-run', label: 'run part of it', image: art(WORD('run part of it'), 'card'), correct_slot: 1 },
        { id: 'hm-check', label: 'check each box', image: art(WORD('check each box'), 'card'), correct_slot: 2 },
        { id: 'hm-find', label: 'find first wrong line', image: art(WORD('find first wrong line'), 'card'), correct_slot: 3 },
      ],
    }),
    h2({
      text: 'Read nine lines',
      image: art(programScene(CAPSTONE, { label: 'A nine-line program that uses boxes, a loop, the fixed job, a check, and otherwise' }), 'illustration'),
      image_alt: 'A nine-line program that uses every big idea',
      audio:
        'Here is the biggest program of the year: nine lines, and it uses almost every big idea at once. Two boxes, a counting loop, the fixed check height job, a check, and otherwise. At the start of the year this would have looked huge. Now you can read it!',
    }),
    code({
      lines: CAPSTONE,
      audio:
        'Read it with me, line by line. Set height to 2. Set steps to 0. Repeat 3 times: change steps by 1. Do check height. If steps is 3, then say steps. Otherwise say safe. Land. Keep both boxes in your head.',
    }),
    pickNext({
      title: 'Read the whole program',
      instructions: ['Track both boxes.', 'Tap the answer.'],
      prompt:
        'Your turn to read like a Crew Pilot! Three rounds on the nine-line program.',
      rounds: [
        {
          round_audio: 'Round one. The first four lines. After the repeat, what does the steps box hold?',
          correct_audio: 'Yes! The repeat runs change steps by 1 three times. 0, then 1, 2, 3. Steps holds 3!',
          try_again_audio: 'That is okay! Nova beeps: would you like a hint? The repeat runs the line under it. How many times?',
          shown_steps: progCards('hr1', CAPSTONE.slice(0, 4)),
          choices: [
            boxChoice('hr1-1', 'steps', 1),
            boxChoice('hr1-3', 'steps', 3, true),
            boxChoice('hr1-4', 'steps', 4),
          ],
        },
        {
          round_audio: 'Round two. Now line five: do check height. After line five, what does the height box hold?',
          correct_audio: 'Yes! Height holds 2, and 2 is not over 4, so the fixed job leaves it alone. Still 2!',
          try_again_audio: 'Good thinking! Nova beeps: the fixed job peeks in height. Is that number over 4?',
          shown_steps: progCards('hr2', CAPSTONE.slice(0, 5)),
          choices: [
            boxChoice('hr2-0', 'height', 0),
            boxChoice('hr2-4', 'height', 4),
            boxChoice('hr2-2', 'height', 2, true),
          ],
        },
        {
          round_audio: 'Round three, all nine lines. What does Nova say?',
          correct_audio: 'Yes! Steps is 3, so the check on line six is true. The then line runs, and Nova says 3. You read a nine-line program!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is the check on line six true or false? Then find the line that runs.',
          shown_steps: progCards('hr3', CAPSTONE),
          choices: [
            sayChoice('hr3-safe', 'safe'),
            sayChoice('hr3-3', '3', true),
            sayChoice('hr3-2', '2'),
          ],
        },
      ],
    }),
    // Challenge: true or false about the big ideas.
    table({
      audio:
        'Big idea check! Read each sentence about coding. Is it true? Tap T for true or F for false.',
      headers: ['coder idea', 'true?'],
      rows: [
        ['A box holds one number at a time.', '____'],
        ['Otherwise runs when the check is true.', '____'],
        ['A job runs when a line says do.', '____'],
        ['The auto-pilot bug was in a say line.', '____'],
      ],
      answers: [
        ['A box holds one number at a time.', 'T'],
        ['Otherwise runs when the check is true.', 'F'],
        ['A job runs when a line says do.', 'T'],
        ['The auto-pilot bug was in a say line.', 'F'],
      ],
      hint: 'Picture each idea in a tiny program first.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven closes her big logbook and asks: what do you notice? Every big idea helped fix the bug. Boxes held the numbers. The loop counted steps. The check and the job did the lowering. And the bug-hunt method found the wrong word. Nothing you learned was wasted.',
    }),
    body({
      paragraphs: [
        'Every big idea helped fix the bug.',
        'Nothing you learned was wasted!',
      ],
      audio:
        'Every big idea helped fix the bug. Nothing you learned was wasted!',
    }),
    h1({
      text: 'You remember it all!',
      accent: 'AMBER',
      audio:
        'Code Crew, seven big ideas, and you remembered every one! You even read a nine-line program like it was nothing. Tomorrow is flight day: you write your own flights for the fixed ship. Blast off!',
    }),
    body({
      paragraphs: [
        'Seven big ideas, all yours.',
        'You read a nine-line program!',
        'Tomorrow: fly the fixed ship!',
      ],
      audio:
        'Seven big ideas, all yours. You read a nine-line program! Tomorrow you fly the fixed ship. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: fly the fixed ship. Two free flight programs (free_sequence: 5
// cards, 4 slots, never gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set height to 3', 'set steps to 4', 'change steps by 1', 'do check height', 'fly up height', 'land'];

const friday = day({
  week: 12,
  label: 'Friday',
  title: 'Fly the fixed ship',
  minutes: 15,
  blocks: [
    h1({
      text: 'Fly the fixed ship!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Flight day, Code Crew! Rocket here, and today is my favorite kind of day. The fix passed every test, so now the fixed ship is ready for real flights. And you are the one who writes them. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'The fix passed every test flight.',
        'Now the fixed ship is ready to fly.',
        'Today you write the flights yourself!',
        'You pick the lines, and Nova flies them.',
        'There is no wrong flight today.',
        'Tomorrow is graduation day!',
      ],
      audio:
        'The fix passed every test flight. Now the fixed ship is ready to fly. Today you write the flights yourself! You pick the lines, and Nova flies them. There is no wrong flight today. And tomorrow is graduation day!',
    }),
    // Warm-up: review Thursday (big ideas and the bug-hunt method).
    pickNext({
      title: 'Warm-up: big ideas',
      instructions: ['Remember the big ideas.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you looked back at every big idea. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 4. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! 4 take away 2 is 2. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: lower takes away from the number in the box.',
          shown_steps: progCards('fw1', ['set height to 4', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('fw1-6', '6'),
            sayChoice('fw1-2', '2', true),
            sayChoice('fw1-4', '4'),
          ],
        },
        {
          round_audio: 'Warm-up round two. The bug-hunt method has four steps. Which step comes first?',
          correct_audio: 'Yes! Keep a logbook first, so every box gets written down. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: before you can check a box, you need somewhere to write it down.',
          shown_steps: [{ id: 'fw2-m', label: 'bug-hunt method', image: art(WORD('bug-hunt method'), 'card') }],
          choices: [
            wordChoice('fw2-find', 'find first wrong line'),
            wordChoice('fw2-check', 'check each box'),
            wordChoice('fw2-log', 'keep a logbook', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(programScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set height to 3, set steps to 4, change steps by 1, do check height, fly up height, land' }), 'illustration'),
      image_alt: 'Rocket example flight program with six lines',
      audio:
        'Before you build, Rocket shows you his own flight for the fixed ship. Six lines. Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set height to 3. Line two: set steps to 4. Line three: change steps by 1. Now steps is 5, the old drop spot! Line four: do check height. 3 is not over 4, so nothing is lowered. Line five: fly up height. Nova flies up 3 spaces. Line six: land. Your flight can be totally different!',
    }),
    body({
      paragraphs: [
        'Steps counts to 5, the old spot.',
        'Height is 3, not over 4.',
        'So Nova flies up 3 spaces!',
      ],
      audio:
        'Steps counts to 5, the old drop spot. But height is 3, and 3 is not over 4. So nothing is lowered, and Nova flies up 3 spaces. The fixed ship does exactly what Rocket planned.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about the cards? One card fills a box. One card counts steps. One card runs the fixed job. One card uses the box to fly. And one card lands. A great flight mixes them!',
    }),
    body({
      paragraphs: [
        'One card fills a box.',
        'One card counts steps.',
        'One card runs the fixed job.',
      ],
      audio:
        'One card fills a box. One card counts steps. One card runs the fixed job. Mix them any way you like. Your flight is your idea.',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four lines are ready, press play. Nova reads your program top to bottom and flies every line, exactly as written. No more, no less.',
    }),
    body({
      paragraphs: [
        'You get five cards. Pick four.',
        'Put them in any order.',
        'Press play and watch Nova fly!',
      ],
      audio:
        'You get five cards, but only four slots. Pick your favorite four, put them in any order, and press play. Then watch Nova fly the fixed ship!',
    }),
    freeSequence({
      title: 'Fly the fixed ship',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your program.',
      playIntro: 'Nova reads your flight for the fixed ship from the top. Here we go!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-set', label: 'set height to 3', say: 'Set height to 3! Nova puts 3 in the height box.', image: art(LINE('set height to 3'), 'card') },
        { id: 'f-chg', label: 'change steps by 1', say: 'Change steps by 1! Nova adds one to the steps box.', image: art(LINE('change steps by 1'), 'card') },
        { id: 'f-do', label: 'do check height', say: 'Do check height! Nova runs the fixed job and peeks in the height box.', image: art(LINE('do check height'), 'card') },
        { id: 'f-fly', label: 'fly up height', say: 'Fly up height! Nova peeks in the height box and flies up that many spaces.', image: art(LINE('fly up height'), 'card') },
        { id: 'f-land', label: 'land', say: 'Land! Nova glides gently down to the ground.', image: art(LINE('land'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'You flew the fixed ship!',
        'Did Nova fly the way you planned?',
        'If not, that is a clue. Try again!',
      ],
      audio:
        'You flew the fixed ship! Did Nova fly the way you planned? If not, that is not a mistake to hide. That is a clue! Swap your cards and try again.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'A victory flight with five new cards.',
      ],
      audio:
        'One flight is never enough! Here comes flight number two: a victory flight, with five new cards, to celebrate the fix.',
    }),
    freeSequence({
      title: 'Build a victory flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Victory flight! Read your five new cards: set height to 2, repeat 3 times, flash lights, wiggle wings, take a bow. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads your victory flight from the top. Time to celebrate!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-set', label: 'set height to 2', say: 'Set height to 2! Nova puts 2 in the height box.', image: art(LINE('set height to 2'), 'card') },
        { id: 'f2-rep', label: 'repeat 3 times:', say: 'Repeat 3 times! Nova runs the line under it three times.', image: art(KEYWORD('repeat 3 times:'), 'card') },
        { id: 'f2-flash', label: 'flash lights', say: 'Flash lights! Nova sparkles bright blue.', image: art(LINE('flash lights'), 'card') },
        { id: 'f2-wiggle', label: 'wiggle wings', say: 'Wiggle wings! Nova wiggles both wings. So silly!', image: art(LINE('wiggle wings'), 'card') },
        { id: 'f2-bow', label: 'take a bow', say: 'Take a bow! Nova bows down low. Thank you, thank you!', image: charArt('nova-hint') },
      ],
    }),
    h1({
      text: 'What a flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a flight! Rocket is cheering, Raven is taking notes, and Nova is still doing loops. The fixed ship flew every flight you wrote. Tomorrow is graduation day, and it happens at home, no screen needed. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two flight programs!',
        'Show someone your program.',
        'Read each line out loud.',
        'Tomorrow is graduation day!',
      ],
      audio:
        'Coders build new things, and today you built two whole flight programs! Now go show someone your program. Read each line out loud, like a proud coder, and tell them about the one-word fix. Tomorrow is graduation day. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: the graduation Crew Quest (offline). The kid keeps two paper
// memory boxes (steps and height), reads the fixed test flight while a
// grown-up flies a hand "ship", watches step 5, then Rocket names the kid a
// Crew Pilot. No gradable activity; the partner box is the hand-off.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = flight(3);

const saturday = day({
  week: 12,
  label: 'Saturday',
  title: 'Crew Quest: graduation day',
  minutes: 15,
  blocks: [
    h1({
      text: 'Graduation day, Code Crew!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Graduation day, Code Crew! Rocket, Raven, and Nova are all here, with their biggest smiles, because today is about you. This last Crew Quest happens at home, with a grown-up. You fly the fixed ship one more time, and then there is a very special ceremony.',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is graduation day, Code Crew!',
        'You found the bug and shipped the fix.',
        'Today you fly the fixed ship at home.',
        'You need two cups and some paper.',
        'You also need a grown-up helper.',
        'Then Rocket names you a Crew Pilot!',
      ],
      audio:
        'It is graduation day, Code Crew! You found the bug and shipped the fix. Today you fly the fixed ship at home. You need two cups and some paper. You also need a grown-up helper. Then Rocket names you a Crew Pilot!',
    }),
    h2({
      text: 'Make two memory boxes',
      image: art(twoBoxScene(['steps', ''], ['height', ''], { label: 'Two empty memory boxes named steps and height' }), 'illustration'),
      image_alt: 'Two empty memory boxes named steps and height',
      audio:
        'First, make two memory boxes. Find two cups. Make a paper name tag that says steps for one cup, and a name tag that says height for the other. Then write the numbers 1 to 6 on little squares of paper. Those are your number papers.',
    }),
    body({
      paragraphs: [
        'Write steps on one cup.',
        'Write height on the other cup.',
        'Write 1 to 6 on little papers.',
      ],
      audio:
        'Write steps on one cup. Write height on the other cup. Write 1 to 6 on little papers. Your two memory boxes are ready!',
    }),
    h2({
      text: 'The graduation flight',
      image: art(programScene(PROGRAM_SAT, { label: 'The graduation flight: test flight one with seven lines' }), 'illustration'),
      image_alt: 'The graduation flight, a seven-line program',
      audio:
        'Here is the graduation flight. It is test flight one, the flight you know best. Seven lines. Your grown-up holds out a flat hand. That hand is the ship.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Read each line out loud. Set height to 3: put the 3 paper in the height cup. Set steps to 3: put a 3 paper in the steps cup. Change steps by 1: swap in a 4. Do check height: peek in the height cup. Is it over 4? Only then would the ship lower. Change steps by 1: swap in a 5. Do check height again. Say height: say the number in the height cup.',
    }),
    body({
      paragraphs: [
        'Read each line out loud.',
        'You keep both cups up to date.',
        'Your grown-up flies a flat-hand ship.',
      ],
      audio:
        'Read each line out loud. You keep both cups up to date. Your grown-up flies a flat-hand ship, and moves it only when the program says so.',
    }),
    h2({
      text: 'Raven says: watch step 5',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. When your steps cup reaches 5, look closely. That is the old drop spot. Peek in the height cup. Is it still 3? Is the ship still level? If it is, the fix works, even at home!',
    }),
    body({
      paragraphs: [
        'Steps reaches 5 on line 5.',
        'Peek in the height cup.',
        'Still 3? The ship stays level!',
      ],
      audio:
        'Steps reaches 5 on line 5. Peek in the height cup. Still 3? Then the ship stays level. No drop!',
    }),
    h2({
      text: 'Level up: teach the fix',
      audio:
        'Want to level up your quest? Teach your grown-up the fix. Show them the old line: if steps over 4. Ask them what it peeks in. Then swap the word together, and read the new line: if height over 4. Teachers learn twice!',
    }),
    body({
      paragraphs: [
        'Show your grown-up the old line.',
        'Swap steps for height together.',
        'Tell them why one word matters.',
      ],
      audio:
        'Show your grown-up the old line. Swap steps for height together. Tell them why one word matters so much.',
    }),
    h2({
      text: 'You are a Crew Pilot!',
      image: art(graduationScene(), 'illustration'),
      image_alt: 'A graduation cap under a Crew Pilot banner with confetti',
      audio:
        'And now, the ceremony. Rocket clears his throat. Code Crew, you read long programs. You kept logbooks of two boxes at once. You hunted a real bug, fixed it with one word, and proved it with three test flights. By the power of the whole crew, I name you a Crew Pilot! When every week on your dashboard shows complete, your certificate will be waiting there, with your name on it. Show a grown-up!',
    }),
    body({
      paragraphs: [
        'Rocket names you a Crew Pilot!',
        'Your certificate waits on the dashboard',
        'when every week shows complete.',
      ],
      audio:
        'Rocket names you a Crew Pilot! Your certificate waits on the dashboard when every week shows complete.',
    }),
    partner({
      title: 'Graduation Crew Quest',
      body: [
        'Make two memory boxes with a grown-up.',
        'Fly the fixed ship, one line at a time.',
        'Watch step 5. No drop!',
        'Tell them about the one-word fix.',
      ],
      audio:
        'Quest started! Make two memory boxes with a grown-up. Fly the fixed ship one line at a time, and keep both cups up to date. Watch step 5, where the old drop used to be. Then tell your grown-up about the one-word fix. Congratulations, Crew Pilot!',
    }),
    h1({
      text: 'Congratulations, Crew Pilot!',
      accent: 'AMBER',
      audio:
        'Congratulations, Crew Pilot! Now the crew has some goodbyes. Rocket says: keep building wild things, inventor. Raven says: keep asking what do you notice, explorer. And Nova beeps her happiest beep: great discovery! Bigger programs and new adventures are waiting for you. Goodbye for now. We are so proud of you!',
    }),
    body({
      paragraphs: [
        'You found the bug.',
        'You shipped the fix.',
        'You are a Crew Pilot now!',
      ],
      audio:
        'You found the bug. You shipped the fix. You proved it with three test flights. You are a Crew Pilot now! Rocket, Raven, and Nova wave goodbye for now. Keep reading lines, keep hunting bugs, and keep building wonderful things.',
    }),
  ],
});

export const week12 = week({
  num: 12,
  title: 'Ship the Fix',
  subtitle: 'Fix the bug, test it, graduate',
  concept:
    'The capstone week: swap the one wrong word in the auto-pilot job (if steps over 4 becomes if height over 4), prove the fix with three test flights and two-box logbooks, review every big idea of the course, and graduate to the Crew Pilot rank.',
  // 1A-AP-14: debug (identify and fix) errors in a program (the one-word fix
  //   and the test flights that prove it).
  // 1A-AP-09: model the way programs store and manipulate data with numbers
  //   (two-box logbooks, lower and change lines).
  // 1A-AP-10: develop programs with sequences and simple loops (the builds and
  //   the Friday free flights).
  // 1A-AP-15: describe steps taken during development using correct terms
  //   (the bug-hunt method, teaching the fix on Saturday).
  csta: ['1A-AP-09', '1A-AP-10', '1A-AP-14', '1A-AP-15'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line, up to nine-line programs). 2.OA.B.2: add and subtract within 20
  // mentally (6 take away 2, steps counting up by 1). SL.2.1: take part in a
  // conversation with a partner (Saturday: teach the fix to a grown-up).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2', 'CCSS.ELA-LITERACY.SL.2.1'],
  vocab: [
    { term: 'fix', def: 'A change that makes a program do what we planned.' },
    { term: 'test', def: 'Run a program to check that it really works.' },
    { term: 'edge', def: 'The number right where a check changes, like 4 in over 4.' },
    { term: 'Crew Pilot', def: 'A coder who can read, test, and fix programs. That is you!' },
  ],
  print_note:
    'Print this week so your coder can keep pencil logbooks of the steps and height boxes for all three test flights.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
