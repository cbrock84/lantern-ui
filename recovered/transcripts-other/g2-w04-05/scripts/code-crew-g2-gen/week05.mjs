// Week 5: "Is It Over?". The checks phase opens. A check compares a memory
// box with a number, written as two lines as in G1: the `if` line asks the
// question (`if height over 3`), the `then` line is the action Nova runs
// only when the answer is true (`then land`). Over means bigger than, under
// means smaller than, is means exactly the same number.
//
// Mystery arc: Nova scans the auto-pilot and finds it is full of checks
// (Monday). A check inside a loop can stay false for some laps and then turn
// true on the very same lap every run, just like the drop (Thursday). The
// exact check is NOT revealed (that is Week 11).
//
// Loops keep the Week 4 convention (art-w04.mjs): pushed-in lines (two
// leading spaces) run every lap. A `then` line inside a loop is pushed in
// too, right under its `if` line.
//
// Day arc: Mon over (true or false), Tue under, Wed is (exactly), Thu a check
// inside a loop, Fri two free check flights, Sat an offline Crew Quest where
// the kid is the check.
//
// Cast (Character Bible canon): Rocket introduces each challenge, Raven asks
// what-do-you-notice and investigates, Nova (the AI drone-bird) runs program
// lines exactly as written and gives HINTS, never answers. Mistakes are
// celebrated. Try-again lines point at where to look, never at the answer.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, programScene, day, week,
  BOX, SAY, boxScene,
} from './blocks.mjs';
import { LOOPLINE, LAPS, loopScene, lapLogScene, isPushedIn, isKeywordLine } from './art-w04.mjs';
import { TF, compareScene, numberLineScene, threeChecksScene, tfPairScene } from './art-w05.mjs';

// ---------------------------------------------------------------------------
// Card helpers
// ---------------------------------------------------------------------------
const lineArt = (l, num) =>
  art(isPushedIn(l) ? LOOPLINE(l, num) : isKeywordLine(l) ? KEYWORD(l, num) : LINE(l, num), 'card');
const progCards = (id, lines) =>
  lines.map((l, i) => ({ id: `${id}-l${i + 1}`, label: l, image: lineArt(l, i + 1) }));
// Choice cards. Exactly one per round passes correct: true.
const tfChoice = (id, ok, correct = false) => ({
  id, label: ok ? 'true' : 'false', is_correct: correct, image: art(TF(ok), 'card'),
});
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const lapChoice = (id, n, correct = false) => ({
  id, label: String(n), is_correct: correct, image: art(LAPS(n), 'card'),
});
const buildCard = (id, label, slot) => ({
  id, label, image: lineArt(label),
  ...(Array.isArray(slot) ? { acceptable_slots: slot } : { correct_slot: slot }),
});
const freeCard = (id, label, say, image) => ({ id, label, say, image: image ?? lineArt(label) });

// ---------------------------------------------------------------------------
// Monday: a check asks a question. Over means bigger than. True or false.
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set height to 5', 'fly up height', 'if height over 3', 'then land'];

const monday = day({
  week: 5,
  label: 'Monday',
  title: 'A check asks a question',
  minutes: 15,
  blocks: [
    h1({
      text: 'Welcome to Week 5, Crew!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to Week 5, Code Crew! Rocket here, and I have an idea! Last week you found a big clue. This week we learn the secret words the auto-pilot uses to make choices. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Last week, Raven found a big clue.',
        'The ship drops when steps reaches 5.',
        'Today Nova scans the auto-pilot again.',
        'It is full of lines that start with if.',
        'Rocket says those lines are checks.',
        'A check asks a question about a box.',
      ],
      audio:
        'Last week, Raven found a big clue. The ship drops when the steps box reaches 5. Today Nova scans the auto-pilot program again, with a bright blue beam. It is full of lines that start with the word if. Rocket says those lines are called checks. A check asks a question about a box.',
    }),
    // Warm-up: review Week 4 (loop logbooks, repeat steps times, off by one).
    pickNext({
      title: 'Warm-up: loop logbooks',
      instructions: ['Follow every lap.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Last week you tracked loops lap by lap. Three quick rounds to wake up your loop powers!',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 0. Repeat 4 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! Four laps from 0 makes 4. Your logbook power still works!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Count the laps. Each lap adds 1.',
          shown_steps: progCards('mw1', ['set steps to 0', 'repeat 4 times:', '  change steps by 1']),
          choices: [
            boxChoice('mw1-3', 'steps', 3),
            boxChoice('mw1-4', 'steps', 4, true),
            boxChoice('mw1-5', 'steps', 5),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 2. Repeat steps times: clap wings. How many laps does the loop run?',
          correct_audio: 'Yes! The repeat line peeks in the steps box and finds 2. Two laps!',
          try_again_audio: 'Good try! Nova beeps: here is a hint. The repeat line names a box. Peek inside it.',
          shown_steps: progCards('mw2', ['set steps to 2', 'repeat steps times:', '  clap wings']),
          choices: [
            lapChoice('mw2-2', 2, true),
            lapChoice('mw2-3', 3),
            lapChoice('mw2-1', 1),
          ],
        },
        {
          round_audio: 'Round three, off by one alert! Set steps to 1. Repeat 4 times: change steps by 1. What does steps hold at the end?',
          correct_audio: 'Yes! It started at 1, so four laps take it to 5. No off by one bug here!',
          try_again_audio: 'Great hunting, keep going! Nova beeps: check where the box starts before you count.',
          shown_steps: progCards('mw3', ['set steps to 1', 'repeat 4 times:', '  change steps by 1']),
          choices: [
            boxChoice('mw3-4', 'steps', 4),
            boxChoice('mw3-5', 'steps', 5, true),
            boxChoice('mw3-6', 'steps', 6),
          ],
        },
      ],
    }),
    h2({
      text: 'A check asks a question',
      image: art(compareScene('height', 5, 'over', 3), 'illustration'),
      image_alt: 'The height box holds 5. Is it over 3? True.',
      audio:
        'Look at this picture. The height box holds 5. The check asks a question: is height over 3? Nova peeks inside and finds 5. Is 5 bigger than 3? Yes! So the answer is true.',
    }),
    body({
      paragraphs: [
        'A check peeks inside a box.',
        'Then it asks a question.',
        'Is height over 3? Yes. True!',
      ],
      audio:
        'A check peeks inside a box. Then it asks a question about the number. Is height over 3? Yes, 5 is over 3. The answer is true!',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read it with me. Line one: set height to 5. Line two: fly up height. Line three is a check: if height over 3. Line four: then land. The then line runs only when the check is true. Is it true? Height holds 5, and 5 is over 3. So Nova lands!',
    }),
    h2({
      text: 'Over means bigger than',
      image: art(numberLineScene(3, 'over'), 'illustration'),
      image_alt: 'Numbers 0 to 8. The numbers over 3 are green. 3 is ringed.',
      audio:
        'Here is a number line. The green numbers are over 3: 4, 5, 6, 7, and 8. They are all bigger than 3. Look closely at 3 itself. It has a ring, but it is not green. 3 is not over 3. It is the same!',
    }),
    body({
      paragraphs: [
        'Over 3 means bigger than 3.',
        '4, 5, and 6 are over 3.',
        'But 3 is not over 3!',
      ],
      audio:
        'Over 3 means bigger than 3. 4, 5, and 6 are over 3. But 3 is not over 3, because 3 is not bigger than itself. Watch out for that one!',
    }),
    pickNext({
      title: 'True or false?',
      instructions: ['Peek in the box.', 'Tap true or false.'],
      prompt:
        'Your turn! Peek in the box, then answer the check. Tap true or false.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 5. If height over 3. Is the check true or false?',
          correct_audio: 'Yes! 5 is bigger than 3, so the check is true. You answered your first check!',
          try_again_audio: 'Oops, that is how we learn! Nova beeps: would you like a hint? Peek in the box. Is that number bigger than 3?',
          shown_steps: progCards('mm1', ['set height to 5', 'if height over 3']),
          choices: [
            tfChoice('mm1-t', true, true),
            tfChoice('mm1-f', false),
          ],
        },
        {
          round_audio: 'Round two. Set height to 2. If height over 3. True or false?',
          correct_audio: 'Yes! 2 is smaller than 3, not bigger. The check is false. Great checking!',
          try_again_audio: 'Good try! Nova beeps: find 2 and 3 on the number line. Which one is bigger?',
          shown_steps: progCards('mm2', ['set height to 2', 'if height over 3']),
          choices: [
            tfChoice('mm2-t', true),
            tfChoice('mm2-f', false, true),
          ],
        },
        {
          round_audio: 'Round three, tricky! Set height to 3. If height over 3. True or false?',
          correct_audio: 'Yes! 3 is the same as 3, not bigger. So it is not over 3. The check is false. Super sharp!',
          try_again_audio: 'So tricky! Nova beeps: is a number bigger than itself?',
          shown_steps: progCards('mm3', ['set height to 3', 'if height over 3']),
          choices: [
            tfChoice('mm3-f', false, true),
            tfChoice('mm3-t', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a check flight.',
        'Fly up first. Then check.',
        'Land if height is over 2.',
      ],
      audio:
        'Now build a check flight! Rocket wants Nova to fill the box, fly up, and then check. If height is over 2, then Nova lands.',
    }),
    pickSequence({
      title: 'Build a check flight',
      instructions: ['Fill the box and fly up.', 'Then the check, then land.'],
      prompt:
        'Builder time! Put the four lines in order: fill the box, fly up, check the box, and land if the check is true. The then line goes right under its if line.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The then line always sits right under its if line.',
      correct:
        'You built it! The box gets 4, Nova flies up 4, the check asks is height over 2, and it is true. So Nova lands!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        buildCard('mb-set', 'set height to 4', 0),
        buildCard('mb-fly', 'fly up height', 1),
        buildCard('mb-if', 'if height over 2', 2),
        buildCard('mb-then', 'then land', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks closely at the two check lines. What do you notice? The then line waits for the if line. When the check is true, Nova runs the then line. When the check is false, Nova skips right over it.',
    }),
    body({
      paragraphs: [
        'The then line waits for the check.',
        'True? Nova runs the then line.',
        'False? Nova skips it.',
      ],
      audio:
        'The then line waits for the check. True? Nova runs the then line. False? Nova skips it and keeps going.',
    }),
    // Challenge: will Nova land?
    table({
      audio:
        'Will Nova land? Each row shows what the height box holds, and the check if height over 3, then land. Tap T if Nova lands, or F if Nova skips the then line.',
      headers: ['height holds', 'check', 'Nova lands?'],
      rows: [
        ['5', 'if height over 3', '____'],
        ['1', 'if height over 3', '____'],
        ['4', 'if height over 3', '____'],
        ['3', 'if height over 3', '____'],
      ],
      answers: [
        ['5', 'if height over 3', 'T'],
        ['1', 'if height over 3', 'F'],
        ['4', 'if height over 3', 'T'],
        ['3', 'if height over 3', 'F'],
      ],
      hint: 'Nova lands only when the check is true.',
    }),
    h1({
      text: 'You answered a check!',
      accent: 'AMBER',
      audio:
        'Code Crew, you answered your very first checks! You found true ones, false ones, and even a sneaky 3. Rocket is doing a happy dance. Tomorrow, a brand new check word. Blast off!',
    }),
    body({
      paragraphs: [
        'A check asks about a box.',
        'Over means bigger than.',
        'True runs the then line.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a check asks a question about a box. Over means bigger than. When the check is true, Nova runs the then line. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: under means smaller than. Over and under can both be false.
// ---------------------------------------------------------------------------
const PROGRAM_TUE = ['set height to 1', 'if height under 3', 'then flash lights', 'land'];
const PROGRAM_TUE_CHECK = ['set height to 2', 'change height by 1', 'if height under 3', 'then land'];

const tuesday = day({
  week: 5,
  label: 'Tuesday',
  title: 'Is it under?',
  minutes: 15,
  blocks: [
    h1({
      text: 'Is it under?',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I have an idea! Yesterday our checks asked: is it over? Today we ask the opposite question. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a new check for a test ship.',
        'He wants to know when the ship is low.',
        'So he writes a check with the word under.',
        'Raven asks what under means.',
        'Nova beeps. Under means smaller than.',
      ],
      audio:
        'Rocket has a new check for a test ship. He wants to know when the ship is flying low. So he writes a check with the word under. Raven asks what under means. Nova beeps. Under means smaller than.',
    }),
    // Warm-up: review Monday (over, true or false).
    pickNext({
      title: 'Warm-up: is it over?',
      instructions: ['Peek in the box.', 'Tap true or false.'],
      prompt:
        'Warm-up time! Yesterday you learned that over means bigger than. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 6. If height over 5. True or false?',
          correct_audio: 'Yes! 6 is bigger than 5. True! Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is the number in the box bigger than 5?',
          shown_steps: progCards('tw1', ['set height to 6', 'if height over 5']),
          choices: [
            tfChoice('tw1-t', true, true),
            tfChoice('tw1-f', false),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set speed to 2. If speed over 2. True or false?',
          correct_audio: 'Yes! 2 is not bigger than 2. False! Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: is a number bigger than itself?',
          shown_steps: progCards('tw2', ['set speed to 2', 'if speed over 2']),
          choices: [
            tfChoice('tw2-t', true),
            tfChoice('tw2-f', false, true),
          ],
        },
      ],
    }),
    h2({
      text: 'Under means smaller than',
      image: art(numberLineScene(3, 'under'), 'illustration'),
      image_alt: 'Numbers 0 to 8. The numbers under 3 are green. 3 is ringed.',
      audio:
        'Here is the number line again. This time the green numbers are under 3: 0, 1, and 2. They are all smaller than 3. And look at 3 itself. It is not green. 3 is not under 3!',
    }),
    body({
      paragraphs: [
        'Under 3 means smaller than 3.',
        '0, 1, and 2 are under 3.',
        'But 3 is not under 3!',
      ],
      audio:
        'Under 3 means smaller than 3. 0, 1, and 2 are under 3. But 3 is not under 3, because 3 is not smaller than itself.',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Read it with me. Line one: set height to 1. Line two, a check: if height under 3. Line three: then flash lights. Line four: land. Height holds 1. Is 1 under 3? Yes! So Nova flashes the lights, and then lands.',
    }),
    h2({
      text: 'Is 1 under 3?',
      image: art(compareScene('height', 1, 'under', 3), 'illustration'),
      image_alt: 'The height box holds 1. Is it under 3? True.',
      audio:
        'Nova peeks in the height box and finds 1. The check asks: under 3? 1 is smaller than 3. True! So the then line runs, and Nova flashes the lights.',
    }),
    body({
      paragraphs: [
        'Height holds 1.',
        '1 is under 3. True!',
        'So Nova flashes the lights.',
      ],
      audio:
        'Height holds 1. 1 is under 3, so the check is true. That means Nova runs the then line, and flashes the lights!',
    }),
    pickNext({
      title: 'Under or not?',
      instructions: ['Peek in the box.', 'Tap true or false.'],
      prompt:
        'Your turn! Each check uses the word under. Peek in the box, then tap true or false.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 2. If height under 4. True or false?',
          correct_audio: 'Yes! 2 is smaller than 4. True! Great checking!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Under means smaller than. Is 2 smaller than 4?',
          shown_steps: progCards('tm1', ['set height to 2', 'if height under 4']),
          choices: [
            tfChoice('tm1-f', false),
            tfChoice('tm1-t', true, true),
          ],
        },
        {
          round_audio: 'Round two. Set height to 6. If height under 4. True or false?',
          correct_audio: 'Yes! 6 is bigger than 4, not smaller. False!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: find 6 and 4 on the number line. Which one is smaller?',
          shown_steps: progCards('tm2', ['set height to 6', 'if height under 4']),
          choices: [
            tfChoice('tm2-t', true),
            tfChoice('tm2-f', false, true),
          ],
        },
        {
          round_audio: 'Round three, tricky! Set speed to 4. If speed under 4. True or false?',
          correct_audio: 'Yes! 4 is the same as 4, not smaller. So the check is false. Sharp eyes!',
          try_again_audio: 'So tricky! Nova beeps: is a number smaller than itself?',
          shown_steps: progCards('tm3', ['set speed to 4', 'if speed under 4']),
          choices: [
            tfChoice('tm3-t', true),
            tfChoice('tm3-f', false, true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a speed check.',
        'Nova says the speed if it is low.',
        'Then Nova lands.',
      ],
      audio:
        'Build a speed check! Rocket wants Nova to say the speed box, but only if the speed is under 2. Then Nova lands.',
    }),
    pickSequence({
      title: 'Build a speed check',
      instructions: ['Fill the box, then check it.', 'Land goes last.'],
      prompt:
        'Builder time! Put the four lines in order: fill the speed box, check it, say it if the check is true, then land.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? A check needs a number in the box before it can peek.',
      correct:
        'You built it! Speed holds 1, and 1 is under 2. True! Nova says 1, then lands. Perfect check!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        buildCard('tb-set', 'set speed to 1', 0),
        buildCard('tb-if', 'if speed under 2', 1),
        buildCard('tb-then', 'then say speed', 2),
        buildCard('tb-land', 'land', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice? Say the box holds exactly 3. Is it over 3? No, false. Is it under 3? No, false again! When the box holds the very same number, over and under are both false.',
    }),
    body({
      paragraphs: [
        'Height holds 3.',
        'Is it over 3? False.',
        'Is it under 3? False too!',
      ],
      audio:
        'Height holds 3. Is it over 3? False. Is it under 3? False too! The same number is neither bigger nor smaller.',
    }),
    // Challenge: a check after a change line.
    code({
      lines: PROGRAM_TUE_CHECK,
      audio:
        'Logbook time! Set height to 2. Change height by 1. If height under 3. Then land. Work out the box first, then answer the check.',
    }),
    table({
      audio:
        'Read the program: set height to 2, change height by 1, if height under 3, then land. Is each sentence true? Tap T for true or F for false.',
      headers: ['sentence', 'true?'],
      rows: [
        ['after line 1, height is 2', '____'],
        ['after line 2, height is 3', '____'],
        ['the check is true', '____'],
        ['Nova lands', '____'],
      ],
      answers: [
        ['after line 1, height is 2', 'T'],
        ['after line 2, height is 3', 'T'],
        ['the check is true', 'F'],
        ['Nova lands', 'F'],
      ],
      hint: 'Is 3 smaller than 3?',
    }),
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Work out the box first.', 'Then tap true or false.'],
      prompt:
        'Raven has two tricky checks. The box changes before the check, so work out the box first!',
      rounds: [
        {
          round_audio: 'Tricky one! Set height to 5. Lower height by 3. If height under 3. True or false?',
          correct_audio: 'Yes! 5 take away 3 is 2, and 2 is under 3. True! Great math and great checking!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Lower takes away. What is in the box when the check peeks?',
          shown_steps: progCards('tk1', ['set height to 5', 'lower height by 3', 'if height under 3']),
          choices: [
            tfChoice('tk1-t', true, true),
            tfChoice('tk1-f', false),
          ],
        },
        {
          round_audio: 'Tricky two! Set speed to 1. Change speed by 2. If speed under 3. True or false?',
          correct_audio: 'Yes! 1 plus 2 is 3, and 3 is not under 3. False! You spotted the same number trick!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: add first. Then ask: is it smaller than 3, or the same?',
          shown_steps: progCards('tk2', ['set speed to 1', 'change speed by 2', 'if speed under 3']),
          choices: [
            tfChoice('tk2-t', true),
            tfChoice('tk2-f', false, true),
          ],
        },
      ],
    }),
    h1({
      text: 'Over and under, done!',
      accent: 'AMBER',
      audio:
        'Code Crew, you checked over and under, and you caught the same number trick! Tomorrow, one more check word: is. Blast off!',
    }),
    body({
      paragraphs: [
        'Under means smaller than.',
        'The same number is not over or under.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: under means smaller than. And the same number is not over, and not under. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: is means exactly the same number. Three check words. A check
// only peeks; it never changes the box.
// ---------------------------------------------------------------------------
const PROGRAM_WED = ['set steps to 3', 'if steps is 3', 'then flash lights', 'land'];
const PROGRAM_WED_PEEK = ['set speed to 5', 'if speed is 5', 'then flash lights', 'say speed'];

const wednesday = day({
  week: 5,
  label: 'Wednesday',
  title: 'Is it exactly?',
  minutes: 15,
  blocks: [
    h1({
      text: 'Is it exactly the same?',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a new puzzle! Over asks: is it bigger? Under asks: is it smaller? But what if we want one exact number? I have an idea. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven wants a check for one exact number.',
        'Not bigger, and not smaller.',
        'Just that one number.',
        'Nova beeps. Use the word is!',
        'Is checks if the box holds that number.',
      ],
      audio:
        'Raven wants a check for one exact number. Not bigger, and not smaller. Just that one number. Nova beeps. Use the word is! Is checks if the box holds exactly that number.',
    }),
    // Warm-up: review Tuesday (under).
    pickNext({
      title: 'Warm-up: is it under?',
      instructions: ['Peek in the box.', 'Tap true or false.'],
      prompt:
        'Warm-up time! Yesterday you learned that under means smaller than. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 1. If height under 2. True or false?',
          correct_audio: 'Yes! 1 is smaller than 2. True! Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is the number in the box smaller than 2?',
          shown_steps: progCards('ww1', ['set height to 1', 'if height under 2']),
          choices: [
            tfChoice('ww1-t', true, true),
            tfChoice('ww1-f', false),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 2. If height under 2. True or false?',
          correct_audio: 'Yes! 2 is not smaller than 2. False! Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: is a number smaller than itself?',
          shown_steps: progCards('ww2', ['set height to 2', 'if height under 2']),
          choices: [
            tfChoice('ww2-t', true),
            tfChoice('ww2-f', false, true),
          ],
        },
      ],
    }),
    h2({
      text: 'Is means exactly',
      image: art(compareScene('steps', 3, 'is', 3), 'illustration'),
      image_alt: 'The steps box holds 3. Is it 3? True.',
      audio:
        'Here is a check with the word is. The steps box holds 3. The check asks: is steps 3? Nova peeks inside and finds exactly 3. True!',
    }),
    body({
      paragraphs: [
        'If steps is 3 asks one thing.',
        'Does the box hold exactly 3?',
        'Only 3 makes it true.',
      ],
      audio:
        'If steps is 3 asks just one thing. Does the box hold exactly 3? Only 3 makes it true. 2 is false. 4 is false. Only 3!',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Read it with me. Line one: set steps to 3. Line two: if steps is 3. Line three: then flash lights. Line four: land. Steps holds exactly 3, so the check is true, and Nova flashes the lights before landing.',
    }),
    h2({
      text: 'Three check words',
      image: art(threeChecksScene('height', 4, 3), 'illustration'),
      image_alt: 'The height box holds 4. Over 3 is true, under 3 is false, is 3 is false.',
      audio:
        'Now you know three check words. Look at this box. Height holds 4. Is height over 3? True, 4 is bigger. Is height under 3? False. Is height 3? False, it is 4. One box, three different questions!',
    }),
    body({
      paragraphs: [
        'Over means bigger.',
        'Under means smaller.',
        'Is means exactly the same.',
      ],
      audio:
        'Over means bigger. Under means smaller. Is means exactly the same. Three check words, three different questions.',
    }),
    pickNext({
      title: 'Which checks are true?',
      instructions: ['Work out the box.', 'Tap true or false.'],
      prompt:
        'Your turn! These checks use the word is. Work out what is in the box, then tap true or false.',
      rounds: [
        {
          round_audio: 'Round one. Set steps to 4. If steps is 4. True or false?',
          correct_audio: 'Yes! Steps holds exactly 4. True!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Is the number in the box the very same as 4?',
          shown_steps: progCards('wm1', ['set steps to 4', 'if steps is 4']),
          choices: [
            tfChoice('wm1-t', true, true),
            tfChoice('wm1-f', false),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 4. If steps is 5. True or false?',
          correct_audio: 'Yes! Steps holds 4, not 5. So the check is false. Close is not the same!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: is means exactly. Look at both numbers again.',
          shown_steps: progCards('wm2', ['set steps to 4', 'if steps is 5']),
          choices: [
            tfChoice('wm2-t', true),
            tfChoice('wm2-f', false, true),
          ],
        },
        {
          round_audio: 'Round three, level up! Set count to 2. Change count by 1. If count is 3. True or false?',
          correct_audio: 'Yes! 2 plus 1 is 3, and the check asks for exactly 3. True!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: work out the box first. What is in it after the change line?',
          shown_steps: progCards('wm3', ['set count to 2', 'change count by 1', 'if count is 3']),
          choices: [
            tfChoice('wm3-f', false),
            tfChoice('wm3-t', true, true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a flash on 3.',
        'Count starts at 2.',
        'Nova flashes only if count is 3.',
      ],
      audio:
        'Build a flash on 3! The count box starts at 2. Add one, then check. Nova flashes the lights only if count is exactly 3.',
    }),
    pickSequence({
      title: 'Build a flash on 3',
      instructions: ['Fill the box, add one.', 'Then the check, then the flash.'],
      prompt:
        'Builder time! Put the four lines in order so the check is true and Nova flashes the lights.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The box must hold 3 before the check peeks inside.',
      correct:
        'You built it! Count starts at 2, grows to 3, the check is true, and Nova flashes. Exactly right!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        buildCard('wb-set', 'set count to 2', 0),
        buildCard('wb-chg', 'change count by 1', 1),
        buildCard('wb-if', 'if count is 3', 2),
        buildCard('wb-then', 'then flash lights', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven investigates. What do you notice? A check only peeks in the box. It asks its question, but it never changes the number. Just like a say line!',
    }),
    body({
      paragraphs: [
        'A check only peeks in the box.',
        'It never changes the number.',
      ],
      audio:
        'A check only peeks in the box. It never changes the number inside. Let us prove it.',
    }),
    // Challenge: check a list of checks against one box value.
    code({
      lines: PROGRAM_WED_PEEK,
      audio:
        'Read it. Set speed to 5. If speed is 5. Then flash lights. Say speed. The check peeks, Nova flashes, and then Nova says speed. The check did not change the box, so Nova says 5.',
    }),
    table({
      audio:
        'Checks galore! Each row shows what the box holds and a check. Is the check true? Tap T for true or F for false.',
      headers: ['box holds', 'check', 'true?'],
      rows: [
        ['count holds 2', 'if count is 2', '____'],
        ['count holds 2', 'if count over 2', '____'],
        ['count holds 2', 'if count under 3', '____'],
        ['count holds 7', 'if count is 1', '____'],
      ],
      answers: [
        ['count holds 2', 'if count is 2', 'T'],
        ['count holds 2', 'if count over 2', 'F'],
        ['count holds 2', 'if count under 3', 'T'],
        ['count holds 7', 'if count is 1', 'F'],
      ],
      hint: 'Over is bigger. Under is smaller. Is is the same.',
    }),
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Work out the box first.', 'Then tap true or false.'],
      prompt:
        'Raven has two tricky checks for super readers. One of them has a loop in it!',
      rounds: [
        {
          round_audio: 'Tricky one! Set height to 6. Lower height by 2. If height is 4. True or false?',
          correct_audio: 'Yes! 6 take away 2 is 4, and the check asks for exactly 4. True!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Lower takes away. Work out the box, then compare.',
          shown_steps: progCards('wk1', ['set height to 6', 'lower height by 2', 'if height is 4']),
          choices: [
            tfChoice('wk1-t', true, true),
            tfChoice('wk1-f', false),
          ],
        },
        {
          round_audio: 'Tricky two! Set steps to 0. Repeat 3 times: change steps by 1. Then, not pushed in: if steps is 4. True or false?',
          correct_audio: 'Yes! Three laps make steps 3, not 4. The check is false. A loop and a check, and you cracked both!',
          try_again_audio: 'Great try, this one is tricky! Nova beeps: count the laps first. What is in steps when the check peeks?',
          shown_steps: progCards('wk2', ['set steps to 0', 'repeat 3 times:', '  change steps by 1', 'if steps is 4']),
          choices: [
            tfChoice('wk2-t', true),
            tfChoice('wk2-f', false, true),
          ],
        },
      ],
    }),
    h1({
      text: 'Three check words!',
      accent: 'AMBER',
      audio:
        'Code Crew, you know all three check words: over, under, and is! You even checked a box after a loop. Tomorrow, Rocket puts a check inside a loop. Blast off!',
    }),
    body({
      paragraphs: [
        'Over, under, and is.',
        'A check only peeks.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: over, under, and is are the three check words. A check only peeks, and never changes the box. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: a check inside a loop is asked every lap. False on some laps,
// then true on the same lap every run, just like the drop.
// ---------------------------------------------------------------------------
const PROGRAM_THU = ['set count to 0', 'repeat 4 times:', '  change count by 1', '  if count over 2', '  then flash lights'];

const thursday = day({
  week: 5,
  label: 'Thursday',
  title: 'A check in a loop',
  minutes: 15,
  blocks: [
    h1({
      text: 'Check every lap!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and I have an idea! What if we put a check inside a loop? Then Nova asks the question again and again, every lap. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket puts a check inside a loop.',
        'Now Nova asks the question every lap.',
        'On some laps the answer is false.',
        'Then on one lap, it turns true!',
        'Raven thinks about the auto-pilot drop.',
        'The drop also comes on one lap, every time.',
      ],
      audio:
        'Rocket puts a check inside a loop. Now Nova asks the question every single lap. On some laps the answer is false. Then, on one lap, it turns true! Raven thinks about the auto-pilot drop. The drop also comes on one lap, every time. Hmm.',
    }),
    // Warm-up: review Wednesday (is means exactly).
    pickNext({
      title: 'Warm-up: is it exactly?',
      instructions: ['Peek in the box.', 'Tap true or false.'],
      prompt:
        'Warm-up time! Yesterday you learned the check word is. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set count to 3. If count is 3. True or false?',
          correct_audio: 'Yes! Count holds exactly 3. True! Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is the number in the box the very same as 3?',
          shown_steps: progCards('hw1', ['set count to 3', 'if count is 3']),
          choices: [
            tfChoice('hw1-f', false),
            tfChoice('hw1-t', true, true),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set count to 3. If count over 3. True or false?',
          correct_audio: 'Yes! 3 is not bigger than 3. False! Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: this check says over, not is. Is 3 bigger than 3?',
          shown_steps: progCards('hw2', ['set count to 3', 'if count over 3']),
          choices: [
            tfChoice('hw2-t', true),
            tfChoice('hw2-f', false, true),
          ],
        },
      ],
    }),
    h2({
      text: 'A check in a loop',
      image: art(loopScene(PROGRAM_THU, { label: 'The program: set count to 0, repeat 4 times, then pushed in: change count by 1, if count over 2, then flash lights' }), 'illustration'),
      image_alt: 'A loop with a check pushed in under the repeat',
      audio:
        'Look closely. The check lines are pushed in, under the repeat. So they are inside the loop. Every lap, Nova adds 1 to count, then asks: is count over 2? If it is true, Nova flashes the lights.',
    }),
    body({
      paragraphs: [
        'The check is pushed in.',
        'So Nova asks it every lap.',
        'The then line is pushed in too.',
      ],
      audio:
        'The check is pushed in, so Nova asks it every lap. The then line is pushed in too, right under its if line.',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Read it with me. Line one: set count to 0. Line two: repeat 4 times. Pushed in: change count by 1. If count over 2. Then flash lights. Four laps, four questions!',
    }),
    h2({
      text: 'The lap logbook',
      image: art(lapLogScene({ headers: ['lap', 'count', 'over 2?'], rows: [['lap 1', '1', 'false'], ['lap 2', '2', 'false'], ['lap 3', '3', 'true'], ['lap 4', '4', 'true']], highlight: 2, label: 'A lap logbook: count is 1, 2, 3, 4 and the check over 2 is false, false, true, true' }), 'scene'),
      image_alt: 'A lap logbook where the check turns true on lap 3',
      audio:
        'Nova projects the lap logbook, with a column for the check. Lap 1: count is 1. Over 2? False. Lap 2: count is 2. Over 2? False. Lap 3: count is 3. Over 2? True! Flash! Lap 4: count is 4. True again. Flash!',
    }),
    body({
      paragraphs: [
        'Laps 1 and 2: false. No flash.',
        'Laps 3 and 4: true. Flash!',
      ],
      audio:
        'Laps 1 and 2 are false, so no flash. Laps 3 and 4 are true, so Nova flashes. The check turned true on lap 3.',
    }),
    // Main activity: does Nova flash on each lap?
    table({
      audio:
        'The program is: set count to 0, repeat 4 times, change count by 1, if count over 2, then flash lights. Does Nova flash on each lap? Tap T for true or F for false.',
      headers: ['lap', 'count', 'Nova flashes?'],
      rows: [
        ['lap 1', '1', '____'],
        ['lap 2', '2', '____'],
        ['lap 3', '3', '____'],
        ['lap 4', '4', '____'],
      ],
      answers: [
        ['lap 1', '1', 'F'],
        ['lap 2', '2', 'F'],
        ['lap 3', '3', 'T'],
        ['lap 4', '4', 'T'],
      ],
      hint: 'Is count bigger than 2 on that lap?',
    }),
    pickNext({
      title: 'What does Nova say?',
      instructions: ['Check every lap.', 'Tap the last number Nova says.'],
      prompt:
        'Your turn! Nova says the box only when the check is true. Follow every lap, then tap the last number Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Set count to 0. Repeat 3 times: change count by 1, if count under 3, then say count. What is the last number Nova says?',
          correct_audio: 'Yes! Lap 1, Nova says 1. Lap 2, Nova says 2. Lap 3, count is 3, and 3 is not under 3, so Nova stays quiet. The last number is 2!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Make a logbook. On which laps is the check true?',
          shown_steps: progCards('hm1', ['set count to 0', 'repeat 3 times:', '  change count by 1', '  if count under 3', '  then say count']),
          choices: [
            sayChoice('hm1-2', '2', true),
            sayChoice('hm1-3', '3'),
            sayChoice('hm1-1', '1'),
          ],
        },
        {
          round_audio: 'Round two. Set steps to 0. Repeat 5 times: change steps by 1, if steps is 2, then say steps. What does Nova say?',
          correct_audio: 'Yes! The check is true only on lap 2, when steps is exactly 2. Nova says 2, just once!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the check word is is. On which lap is steps exactly that number?',
          shown_steps: progCards('hm2', ['set steps to 0', 'repeat 5 times:', '  change steps by 1', '  if steps is 2', '  then say steps']),
          choices: [
            sayChoice('hm2-5', '5'),
            sayChoice('hm2-2', '2', true),
            sayChoice('hm2-1', '1'),
          ],
        },
        {
          round_audio: 'Round three, level up! Set count to 5. Repeat 2 times: lower count by 1, if count over 3, then say count. What is the last number Nova says?',
          correct_audio: 'Yes! Lap 1, count is 4, and 4 is over 3, so Nova says 4. Lap 2, count is 3, not over 3, so Nova stays quiet. The last number is 4!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: lower takes away. Write the box for each lap, then check each one.',
          shown_steps: progCards('hm3', ['set count to 5', 'repeat 2 times:', '  lower count by 1', '  if count over 3', '  then say count']),
          choices: [
            sayChoice('hm3-3', '3'),
            sayChoice('hm3-4', '4', true),
            sayChoice('hm3-5', '5'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a flash on lap 3.',
        'Count starts at 0.',
        'Add one, then check.',
      ],
      audio:
        'Build a flash on lap 3! Count starts at 0. Every lap, add one first, and then check if count is exactly 3.',
    }),
    pickSequence({
      title: 'Build a flash on lap 3',
      instructions: ['Pushed-in cards go under the repeat.', 'Add one before the check.'],
      prompt:
        'Builder time! Put the five cards in order so Nova flashes the lights on lap 3, and only on lap 3.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? Make a logbook. What is count when the check peeks on lap 3?',
      correct:
        'You built it! Each lap adds one, then checks. On lap 3, count is exactly 3. Flash! Perfect loop check!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        buildCard('hb-set', 'set count to 0', 0),
        buildCard('hb-rep', 'repeat 3 times:', 1),
        buildCard('hb-chg', '  change count by 1', 2),
        buildCard('hb-if', '  if count is 3', 3),
        buildCard('hb-then', '  then flash lights', 4),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven gets very quiet, thinking. What do you notice? Run the program again, and the check turns true on the very same lap. Every single time. Hmm. The auto-pilot drop comes at the same spot every time, too. Could a check be part of the drop? Raven writes it down. There is always another clue.',
    }),
    body({
      paragraphs: [
        'The check turns true on the same lap.',
        'Every run, the very same lap.',
        'Just like the drop. A new clue?',
      ],
      audio:
        'The check turns true on the same lap, every run. Just like the drop. Could a check be part of the drop? We will keep investigating.',
    }),
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Check the name tags.', 'Tap the last number Nova says.'],
      prompt:
        'Raven has two tricky loop checks. Read every line, and check which box each check peeks in!',
      rounds: [
        {
          round_audio: 'Tricky one! Set height to 3. Set steps to 0. Repeat 4 times: change steps by 1, if height over 2, then say steps. What is the last number Nova says?',
          correct_audio: 'Yes! The check peeks in height, not steps. Height holds 3 every lap, so the check is true every lap. Nova says 1, 2, 3, 4. The last number is 4!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Which box does the check line name? Does that box ever change?',
          shown_steps: progCards('tk1', ['set height to 3', 'set steps to 0', 'repeat 4 times:', '  change steps by 1', '  if height over 2', '  then say steps']),
          choices: [
            sayChoice('tk1-4', '4', true),
            sayChoice('tk1-1', '1'),
            sayChoice('tk1-3', '3'),
          ],
        },
        {
          round_audio: 'Tricky two! Set count to 0. Repeat 3 times: if count is 2, then say count, change count by 1. The check comes first! What does Nova say?',
          correct_audio: 'Yes! The check peeks before the box changes. Lap 1, count is 0. Lap 2, count is 1. Lap 3, count is 2. True! Nova says 2. Amazing detective work!',
          try_again_audio: 'Great try, this one is tricky! Nova beeps: the change line comes last in the loop. What is count when the check peeks on each lap?',
          shown_steps: progCards('tk2', ['set count to 0', 'repeat 3 times:', '  if count is 2', '  then say count', '  change count by 1']),
          choices: [
            sayChoice('tk2-3', '3'),
            sayChoice('tk2-2', '2', true),
            sayChoice('tk2-1', '1'),
          ],
        },
      ],
    }),
    h1({
      text: 'You checked every lap!',
      accent: 'AMBER',
      audio:
        'Code Crew, you put checks inside loops and followed them lap by lap! Raven has a new question for her notebook: could a check be part of the drop? Tomorrow you build your own check flights. Blast off!',
    }),
    body({
      paragraphs: [
        'A check in a loop runs every lap.',
        'It can turn true on one lap.',
        'Tomorrow: your own check flights!',
      ],
      audio:
        'Remember: a check inside a loop is asked every lap, and it can turn true on one special lap. Tomorrow you build your own check flights. See you then!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free check flights (free_sequence: 5 cards, 4 slots, never
// gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set height to 1', 'repeat 4 times:', '  change height by 1', '  if height is 3', '  then flash lights', 'land'];

const friday = day({
  week: 5,
  label: 'Friday',
  title: 'Build your own check flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Check day, Code Crew!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Check day, Code Crew! Rocket here, and today is building day! You get to write your own flights with checks in them, and Nova will fly them. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Today you write check flights for Nova.',
        'You pick the cards. Nova flies them.',
        'A then card runs only if its check is true.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Today you write check flights for Nova. You pick the cards, and Nova flies them. A then card runs only if its check is true. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (a check inside a loop).
    pickNext({
      title: 'Warm-up: checks and loops',
      instructions: ['Check every lap.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you put checks inside loops. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set count to 0. Repeat 3 times: change count by 1, if count over 1, then say count. What is the last number Nova says?',
          correct_audio: 'Yes! Nova stays quiet on lap 1, then says 2, then 3. The last number is 3. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: make a logbook. What is count on the last lap?',
          shown_steps: progCards('fw1', ['set count to 0', 'repeat 3 times:', '  change count by 1', '  if count over 1', '  then say count']),
          choices: [
            sayChoice('fw1-3', '3', true),
            sayChoice('fw1-2', '2'),
            sayChoice('fw1-1', '1'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 4. If height under 5. True or false?',
          correct_audio: 'Yes! 4 is smaller than 5. True! Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: under means smaller than. Is 4 smaller than 5?',
          shown_steps: progCards('fw2', ['set height to 4', 'if height under 5']),
          choices: [
            tfChoice('fw2-f', false),
            tfChoice('fw2-t', true, true),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(loopScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set height to 1, repeat 4 times, then pushed in: change height by 1, if height is 3, then flash lights, then land' }), 'illustration'),
      image_alt: 'Rocket example check flight with six lines',
      audio:
        'Before you build, Rocket shows you his own check flight. Six lines, with a loop and a check! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set height to 1. Line two: repeat 4 times. Pushed in: change height by 1. If height is 3. Then flash lights. Last line, not pushed in: land. Height goes 2, 3, 4, 5. Nova flashes only on lap 2, when height is exactly 3. Then Nova lands. Your flight can be totally different!',
    }),
    body({
      paragraphs: [
        'Height goes 2, 3, 4, 5.',
        'On lap 2, height is 3.',
        'Flash! Then Nova lands.',
      ],
      audio:
        'Height goes 2, 3, 4, 5. On lap 2, height is exactly 3. Flash! After the loop, Nova lands.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about the cards? The if card and the then card are partners. Put the then card right under its if card. And the box needs a number before any check peeks inside!',
    }),
    body({
      paragraphs: [
        'The if card and then card are partners.',
        'Put then right under its if.',
        'Fill the box before the check.',
      ],
      audio:
        'The if card and the then card are partners. Put then right under its if. And fill the box before the check peeks. After that, mix the cards any way you like!',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four cards are ready, press play. Nova reads your program top to bottom and flies every line, exactly as written. Your words become Nova’s flight!',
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
      title: 'Build a check flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your check flight.',
      playIntro: 'Nova reads your check flight from the top. Here we go!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        freeCard('f-set', 'set height to 4', 'Set height to 4! Nova puts 4 in the height box.'),
        freeCard('f-if', 'if height over 3', 'If height over 3! Nova peeks in the height box and asks: is it bigger than 3?'),
        freeCard('f-then', 'then flash lights', 'Then flash lights! If the check was true, Nova sparkles bright blue.'),
        freeCard('f-fly', 'fly up height', 'Fly up height! Nova peeks in the box and flies up that many spaces.'),
        freeCard('f-land', 'land', 'Land! Nova glides gently down to the ground.'),
      ],
    }),
    body({
      paragraphs: [
        'You wrote a check flight!',
        'Did Nova fly the way you planned?',
        'If not, that is a clue. Try again!',
      ],
      audio:
        'You wrote a real check flight! Did Nova fly the way you planned? If not, that is not a mistake to hide. That is a clue! Swap your cards and try again.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'Five new cards and the speed box.',
        'This check uses the word under.',
      ],
      audio:
        'One flight is never enough! Here comes flight number two, with five new cards and the speed box. This check uses the word under.',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: set speed to 1, change speed by 1, if speed under 3, then say speed, and take a bow. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        freeCard('f2-set', 'set speed to 1', 'Set speed to 1! Nova puts 1 in the speed box.'),
        freeCard('f2-chg', 'change speed by 1', 'Change speed by 1! Nova adds one to the speed box.'),
        freeCard('f2-if', 'if speed under 3', 'If speed under 3! Nova peeks in the speed box and asks: is it smaller than 3?'),
        freeCard('f2-then', 'then say speed', 'Then say speed! If the check was true, Nova says the number in the speed box.'),
        freeCard('f2-bow', 'take a bow', 'Take a bow! Nova bows down low. Thank you, thank you!', charArt('nova-hint')),
      ],
    }),
    h1({
      text: 'What a check flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a check flight! Rocket is cheering, Raven is taking notes, and Nova is flashing with joy. Remember Raven’s question: could a check be part of the drop? We keep hunting next week. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two check flights!',
        'Show someone your program.',
        'Read each line out loud.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two whole check flights! Now go show someone your program. Read each line out loud, and tell them if each check is true or false. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). The kid is the check: a grown-up fills a
// paper height box, the kid reads the check and holds up a paper true or
// false card, and the grown-up runs the then line (sits down) only on true.
// No gradable activity; the partner box is the hand-off.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = ['set height to 4', 'if height over 3', 'then sit down', 'say height'];

const saturday = day({
  week: 5,
  label: 'Saturday',
  title: 'Crew Quest: be the check',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. All week Nova answered the checks. Today, YOU are the check!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you are the check.',
        'You need a cup and some paper.',
        'You also need a grown-up helper.',
        'They fill the box. You say true or false.',
      ],
      audio:
        'It is the weekend, Code Crew. Today, you are the check. You need a cup and some paper. You also need a grown-up helper. They fill the box. You say true or false.',
    }),
    h2({
      text: 'Make true and false cards',
      image: art(tfPairScene(), 'illustration'),
      image_alt: 'Two paper cards: one says true, one says false',
      audio:
        'First, make your answer cards. Write the word true on one paper. Write the word false on another paper. Then make a height box: a cup with a paper name tag that says height, and little papers with the numbers 1 to 6.',
    }),
    body({
      paragraphs: [
        'Write true on one paper.',
        'Write false on another paper.',
        'Make a height box and number papers.',
      ],
      audio:
        'Write true on one paper, and false on another. Then make a height box, with number papers from 1 to 6. You are ready!',
    }),
    h2({
      text: 'The quest program',
      image: art(programScene(PROGRAM_SAT, { label: 'The quest program: set height to 4, if height over 3, then sit down, say height' }), 'illustration'),
      image_alt: 'The quest program with a check and a then line',
      audio:
        'Here is the quest program. Four lines. Set height to 4. If height over 3. Then sit down. Say height. Sitting down is your grown-up’s way of landing.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Line one: your grown-up puts the 4 paper in the cup. Line two: you peek and hold up true or false. Line three: if you held up true, your grown-up sits down. Line four: your grown-up says the number in the cup.',
    }),
    body({
      paragraphs: [
        'Your grown-up puts 4 in the box.',
        'You read the check. Hold up a card.',
        'True? They sit down, like landing!',
      ],
      audio:
        'Your grown-up puts 4 in the box. You read the check and hold up a card. Is 4 over 3? True! So your grown-up sits down, just like landing.',
    }),
    h2({
      text: 'Raven says: look closely',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. Run the quest again, but ask your grown-up to put a different number in the box. Try 3. Try 5. Try 1. Watch the check flip between true and false. Which numbers make your grown-up sit down?',
    }),
    body({
      paragraphs: [
        'Now try 3, then 5, then 1.',
        'Which numbers make it true?',
      ],
      audio:
        'Now try 3, then 5, then 1. Which numbers make the check true? Only the ones bigger than 3!',
    }),
    h2({
      text: 'Level up: switch the word',
      audio:
        'Want to level up? Change the check word. Make it say if height under 3. Or if height is 3. Now which numbers make your grown-up sit down? Take turns: you fill the box, and your grown-up is the check!',
    }),
    body({
      paragraphs: [
        'Swap over for under or is.',
        'Now which numbers make it true?',
        'Take turns being the check!',
      ],
      audio:
        'Swap over for under, or for is. Now which numbers make it true? Take turns being the check!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Make true and false cards.',
        'Your grown-up fills the height box.',
        'You read the check and hold up a card.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Make your true and false cards, let your grown-up fill the box, and be the check. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your paper, your cup, and your grown-up. You are the check today!',
    }),
    body({
      paragraphs: [
        'You are the check today.',
        'True runs the then line.',
        'Next week: this way or that way!',
      ],
      audio:
        'You are the check today. True runs the then line. False skips it. Next week, a check gets two paths: this way, or that way. The auto-pilot hunt continues. See you Monday, Crew!',
    }),
  ],
});

export const week05 = week({
  num: 5,
  title: 'Is It Over?',
  subtitle: 'A check asks a question about a box',
  concept:
    'A check compares a memory box with a number using over (bigger than), under (smaller than), or is (exactly the same). The answer is true or false. When the check is true, Nova runs the then line under it; when it is false, Nova skips it. A check only peeks and never changes the box.',
  // 1A-AP-09: model the way programs store and manipulate data with numbers
  // (a check reads the number in a box and compares it). 1A-AP-10: develop
  // programs with sequences and simple loops (the check builds, the loop with
  // a check inside, and the Friday flights).
  csta: ['1A-AP-09', '1A-AP-10'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line and card is read by the kid). 2.OA.B.2: add and subtract within 20
  // mentally (working out the box before a check: 5 take away 3, 1 plus 2,
  // 6 take away 2).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'check', def: 'A line that asks a true or false question about a box.' },
    { term: 'true', def: 'The answer when the check question is right. Nova runs the then line.' },
    { term: 'false', def: 'The answer when the check question is not right. Nova skips the then line.' },
    { term: 'over', def: 'Bigger than.' },
    { term: 'under', def: 'Smaller than.' },
    { term: 'is', def: 'Exactly the same number.' },
  ],
  print_note:
    'Print this week so your coder can write true or false beside each check, and keep a pencil lap logbook for the checks inside loops.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
