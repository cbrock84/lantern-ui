// Week 6: "This Way or That Way". Last week a check asked a question about a
// box (over, under, is) and a then line ran when the answer was true. This
// week the check gets a SECOND path: the otherwise line runs when the answer
// is false. One check, two paths, and exactly one of them runs every time.
//
// Day arc: Mon meet otherwise (two paths, one runs), Tue the same program
// takes a different path when the box holds a different number, Wed checks
// right on the edge (3 is not over 3) and a box that changes before the
// check, Thu a check inside a longer program (lines before and after always
// run) plus fixing a check word, Fri two free two-path builds, Sat an
// offline Crew Quest where the kid is the check.
//
// Program lines (PLAN.md vocabulary, max 4 words): a check is written as
// three lines, `if height over 3` / `then say too high` / `otherwise say
// safe`. The 4-word cap means then and otherwise lines carry actions (say,
// land, move, flash), never box changes.
//
// Mystery (PLAN.md, weeks 5 to 8): the auto-pilot is being explored as
// checks and jobs. This week adds no new clue: Raven only notices that the
// auto-pilot is full of checks, and every check picks one path.
//
// Cast (Character Bible canon): Rocket introduces each challenge, Raven asks
// what-do-you-notice and investigates, Nova runs lines exactly as written and
// gives hints, never answers. Mistakes are celebrated.
//
// APPEND-ONLY: block order inside a day is live once reviewed; add new days
// after existing ones, never reorder or renumber existing blocks.

import {
  art, charArt, charAlt, h1, h2, body, code,
  pickNext, pickSequence, freeSequence, table, partner,
  LINE, KEYWORD, day, week,
  BOX, SAY, boxScene, traceScene, flightScene,
} from './blocks.mjs';
import { codeScene, MINI, TF, NUM, BOTH, forkScene, checkWordsScene, isKeywordLine } from './art-w06.mjs';

// ---------------------------------------------------------------------------
// Card helpers
// ---------------------------------------------------------------------------
const lineCard = (l, num) => (isKeywordLine(l) ? KEYWORD(l, num) : LINE(l, num));
// A program shown as numbered line cards (prediction rounds).
const progCards = (id, lines) =>
  lines.map((l, i) => ({ id: `${id}-l${i + 1}`, label: l, image: art(lineCard(l, i + 1), 'card') }));
// A box that already holds a number (shown instead of a set line when the
// question is about the check itself, not about what Nova says).
const boxCard = (id, name, value) => ({ id, label: `${name} holds ${value}`, image: art(BOX(name, value), 'card') });
// Choice cards. Exactly one per round passes correct: true.
const sayChoice = (id, text, correct = false) => ({ id, label: String(text), is_correct: correct, image: art(SAY(text), 'card') });
const actChoice = (id, text, correct = false) => ({ id, label: text, is_correct: correct, image: art(LINE(text), 'card') });
const lineChoice = (id, text, correct = false) => ({ id, label: text, is_correct: correct, image: art(lineCard(text), 'card') });
const tfChoice = (id, word, correct = false) => ({ id, label: word, is_correct: correct, image: art(TF(word), 'card') });
const numChoice = (id, n, correct = false) => ({ id, label: String(n), is_correct: correct, image: art(NUM(n), 'card') });
const bothChoice = (id, thenLine, otherwiseLine) => ({ id, label: 'both paths', is_correct: false, image: art(BOTH(thenLine, otherwiseLine), 'card') });
const miniCard = (id, label, lines) => ({ id, label, image: art(MINI(lines), 'card') });

// ---------------------------------------------------------------------------
// Monday: one check, two paths (otherwise enters).
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set height to 5', 'if height over 3', 'then say too high', 'otherwise say safe', 'land'];

const monday = day({
  week: 6,
  label: 'Monday',
  title: 'One check, two paths',
  minutes: 15,
  blocks: [
    h1({
      text: 'One check, two paths!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to week six, Code Crew! Rocket here, and I have an idea! Last week a check could say true or false. When it was true, the then line ran. But what happens when the check is false? Today the check gets a second path. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Last week the crew learned about checks.',
        'A check asks a question about a box.',
        'The answer is true or false.',
        'Rocket reads the auto-pilot program again.',
        'He finds a check with two paths.',
        'One path is for true. One path is for false.',
        'Raven wants to know which path the ship takes.',
      ],
      audio:
        'Last week the crew learned about checks. A check asks a question about a memory box. The answer is true or false. Rocket reads the auto-pilot program again. He finds a check with two paths. One path is for true. One path is for false. Raven wants to know which path the ship takes.',
    }),
    // Warm-up: review Week 5 (over, under, is: true or false).
    pickNext({
      title: 'Warm-up: true or false?',
      instructions: ['Look in the box.', 'Tap true or false.'],
      prompt:
        'Warm-up time! Last week you learned checks: over, under, and is. Peek in the box, read the check, and tap true or false. Three quick rounds!',
      rounds: [
        {
          round_audio: 'Round one. The height box holds 5. The check says: if height over 3. True or false?',
          correct_audio: 'Yes! 5 is more than 3, so the check is true. Your check power is still charged!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Over means more than. Compare the box with the number in the check.',
          shown_steps: [boxCard('mw1-box', 'height', 5), ...progCards('mw1', ['if height over 3'])],
          choices: [tfChoice('mw1-t', 'true', true), tfChoice('mw1-f', 'false')],
        },
        {
          round_audio: 'Round two. The speed box holds 2. The check says: if speed is 4. True or false?',
          correct_audio: 'Yes! The box holds 2, not 4, so the check is false. Great peeking!',
          try_again_audio: 'Good try! Nova beeps: is means exactly the same number. Look at the number in the box.',
          shown_steps: [boxCard('mw2-box', 'speed', 2), ...progCards('mw2', ['if speed is 4'])],
          choices: [tfChoice('mw2-t', 'true'), tfChoice('mw2-f', 'false', true)],
        },
        {
          round_audio: 'Round three. The fuel box holds 1. The check says: if fuel under 2. True or false?',
          correct_audio: 'Yes! 1 is less than 2, so the check is true. Warm-up complete!',
          try_again_audio: 'So close! Nova beeps: under means less than. Is the fuel number less than the check number?',
          shown_steps: [boxCard('mw3-box', 'fuel', 1), ...progCards('mw3', ['if fuel under 2'])],
          choices: [tfChoice('mw3-f', 'false'), tfChoice('mw3-t', 'true', true)],
        },
      ],
    }),
    h2({
      text: 'One check, two paths',
      image: art(forkScene({ check: 'if height over 3', thenLine: 'then say too high', otherwiseLine: 'otherwise say safe', label: 'A check with a true path and a false path' }), 'illustration'),
      image_alt: 'A check with a true path on the left and a false path on the right',
      audio:
        'Look at the picture. At the top is the check: if height over 3. Two paths come out of it. If the check is true, Nova takes the left path: then say too high. If the check is false, Nova takes the right path: otherwise say safe. Otherwise is our new word. It means: if the check is not true, do this instead.',
    }),
    body({
      paragraphs: [
        'True takes the then path.',
        'False takes the otherwise path.',
        'Otherwise means: if not, do this.',
      ],
      audio:
        'True takes the then path. False takes the otherwise path. Otherwise means: if the check is not true, do this instead.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read it with me. Line one: set height to 5. Line two: if height over 3. Line three: then say too high. Line four: otherwise say safe. Line five: land. The box holds 5, and 5 is over 3. So the check is true. Nova says too high, skips the otherwise line, and lands.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven taps her wrist computer. What do you notice? The program has a then line AND an otherwise line. But Nova only ran one of them. Raven tries it again with a different number, and again only one path runs. Never both. Never none. Just one.',
    }),
    body({
      paragraphs: [
        'Only one path runs.',
        'Never both. Never none.',
        'The check picks the path.',
      ],
      audio:
        'Only one path runs. Never both, and never none. The check picks the path, every single time.',
    }),
    pickNext({
      title: 'Which path runs?',
      instructions: ['Read every line.', 'Tap what Nova does.'],
      prompt:
        'Your turn! Read each program from the top. Peek in the box, answer the check, and follow just one path. Then tap what Nova does.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 5. If height over 3, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 5 is over 3, so the check is true, and Nova says too high. You took the then path!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? First decide: is the check true or false?',
          shown_steps: progCards('mp1', ['set height to 5', 'if height over 3', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('mp1-high', 'too high', true), sayChoice('mp1-safe', 'safe'), sayChoice('mp1-5', '5')],
        },
        {
          round_audio: 'Round two. Now set height to 2. Same check. What does Nova say?',
          correct_audio: 'Yes! 2 is not over 3, so the check is false, and the otherwise line runs. Nova says safe!',
          try_again_audio: 'Good try! Nova beeps: is 2 more than 3? A false check takes the other path.',
          shown_steps: progCards('mp2', ['set height to 2', 'if height over 3', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('mp2-high', 'too high'), sayChoice('mp2-2', '2'), sayChoice('mp2-safe', 'safe', true)],
        },
        {
          round_audio: 'Round three, a fuel check! Set fuel to 1. If fuel under 2, then land. Otherwise move right. What does Nova do?',
          correct_audio: 'Yes! 1 is under 2, so the check is true, and Nova lands. Just one path, never both!',
          try_again_audio: 'So close! Nova beeps: here is a hint. Only one path can run. Which one does a true check pick?',
          shown_steps: progCards('mp3', ['set fuel to 1', 'if fuel under 2', 'then land', 'otherwise move right']),
          choices: [actChoice('mp3-land', 'land', true), actChoice('mp3-right', 'move right'), bothChoice('mp3-both', 'then land', 'otherwise move right')],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a fuel check.',
        'Low fuel? The ship lands.',
        'Plenty of fuel? It moves right.',
      ],
      audio:
        'Now you build a fuel check for a test ship. If the fuel is low, the ship lands. Otherwise, it keeps going and moves right. Remember: the check comes first, then its two paths.',
    }),
    pickSequence({
      title: 'Build the fuel check',
      instructions: ['Fill the box first.', 'Then the check and its two paths.'],
      prompt:
        'Builder time! Put the four lines in order. Fill the fuel box, then write the check, then the then path, then the otherwise path.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? A check needs a number in the box before it can ask about it.',
      correct:
        'You built it! The fuel box gets 1. The check asks: is fuel under 2? True! So the ship lands, and the otherwise line sleeps. A perfect two-path check!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'mb-set', label: 'set fuel to 1', image: art(LINE('set fuel to 1'), 'card'), correct_slot: 0 },
        { id: 'mb-if', label: 'if fuel under 2', image: art(KEYWORD('if fuel under 2'), 'card'), correct_slot: 1 },
        { id: 'mb-then', label: 'then land', image: art(KEYWORD('then land'), 'card'), correct_slot: 2 },
        { id: 'mb-other', label: 'otherwise move right', image: art(KEYWORD('otherwise move right'), 'card'), correct_slot: 3 },
      ],
    }),
    h2({
      text: 'Nova takes one path',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'Watch Nova run a check. Nova peeks in the box. Nova answers the check: true or false. If it is true, Nova runs the then line and hops right over the otherwise line. If it is false, Nova hops over the then line and runs the otherwise line. Then Nova keeps going with the next line, like land.',
    }),
    body({
      paragraphs: [
        'Nova peeks and answers the check.',
        'Nova runs one path and skips one.',
        'Then Nova keeps going.',
      ],
      audio:
        'Nova peeks in the box and answers the check. Nova runs one path and skips the other. Then Nova keeps going with the next line.',
    }),
    // Challenge: which line sleeps, and a check right on the edge.
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Read every word.', 'Tap the answer.'],
      prompt:
        'Raven has two tricky ones for super readers. Read every word in the check before you tap!',
      rounds: [
        {
          round_audio: 'Tricky one! The height box holds 6. The check is: if height over 3, then say too high, otherwise say safe. Which line does Nova SKIP?',
          correct_audio: 'Yes! The check is true, so the then line runs and the otherwise line sleeps. You found the sleeping path!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: find the path that runs first. The skipped line is the other one.',
          shown_steps: [boxCard('mc1-box', 'height', 6), ...progCards('mc1', ['if height over 3', 'then say too high', 'otherwise say safe'])],
          choices: [lineChoice('mc1-then', 'then say too high'), lineChoice('mc1-other', 'otherwise say safe', true), lineChoice('mc1-if', 'if height over 3')],
        },
        {
          round_audio: 'Tricky two! Set height to 3. If height over 3, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 3 is not MORE than 3. It is the same. So the check is false, and Nova says safe. Amazing detective work!',
          try_again_audio: 'Wow, this one is tricky! Nova beeps: over means more than. Is 3 more than 3?',
          shown_steps: progCards('mc2', ['set height to 3', 'if height over 3', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('mc2-high', 'too high'), sayChoice('mc2-safe', 'safe', true), sayChoice('mc2-3', '3')],
        },
      ],
    }),
    h1({
      text: 'Two paths, one choice!',
      accent: 'AMBER',
      audio:
        'Code Crew, you learned the otherwise line! A check picks one path: then for true, otherwise for false. Never both, never none. Rocket is cheering, and Raven wants to test more numbers tomorrow. Blast off!',
    }),
    body({
      paragraphs: [
        'True runs the then line.',
        'False runs the otherwise line.',
        'Only one path runs.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a true check runs the then line. A false check runs the otherwise line. Only one path runs. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: the same program takes a different path when the box changes.
// ---------------------------------------------------------------------------
const PROGRAM_TUE = ['set speed to 2', 'if speed under 3', 'then flash lights', 'otherwise spin around', 'land'];
const PROGRAM_TUE_LOG = ['if height over 5', 'then say too high', 'otherwise say safe', 'land'];

const tuesday = day({
  week: 6,
  label: 'Tuesday',
  title: 'Same lines, new number',
  minutes: 15,
  blocks: [
    h1({
      text: 'Same lines, new number!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here with an experiment. What if we run the very same program, but put a different number in the box? Will Nova do the same thing, or something new? Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket runs the same test flight three times.',
        'Each time, the box starts with a new number.',
        'The program lines do not change at all.',
        'But the ship does something different!',
        'Raven wants to know why.',
      ],
      audio:
        'Rocket runs the same test flight three times. Each time, the memory box starts with a new number. The program lines do not change at all. But the ship does something different! Raven wants to know why.',
    }),
    // Warm-up: review Monday (two paths, one runs).
    pickNext({
      title: 'Warm-up: pick the path',
      instructions: ['Answer the check.', 'Tap what Nova does.'],
      prompt:
        'Warm-up time! Yesterday you learned the otherwise line. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 4. If height over 3, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 4 is over 3, so the then line runs. Too high! Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is the check true or false? That picks the path.',
          shown_steps: progCards('tw1', ['set height to 4', 'if height over 3', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('tw1-safe', 'safe'), sayChoice('tw1-high', 'too high', true), sayChoice('tw1-4', '4')],
        },
        {
          round_audio: 'Warm-up round two. The fuel box holds 3. If fuel under 2, then land. Otherwise move right. What does Nova do?',
          correct_audio: 'Yes! 3 is not under 2, so the check is false. Nova moves right. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: under means less than. Is 3 less than 2?',
          shown_steps: [boxCard('tw2-box', 'fuel', 3), ...progCards('tw2', ['if fuel under 2', 'then land', 'otherwise move right'])],
          choices: [actChoice('tw2-land', 'land'), actChoice('tw2-right', 'move right', true), bothChoice('tw2-both', 'then land', 'otherwise move right')],
        },
      ],
    }),
    h2({
      text: 'One program, many flights',
      image: art(codeScene(PROGRAM_TUE, { label: 'The program: set speed to 2, if speed under 3, then flash lights, otherwise spin around, land' }), 'illustration'),
      image_alt: 'A five line program with a speed check',
      audio:
        'Here is Rocket’s test program. Set speed to 2. If speed under 3, then flash lights. Otherwise spin around. Land. Rocket will run it again and again, but each time he changes just the number in line one.',
    }),
    body({
      paragraphs: [
        'The lines stay the same.',
        'The number in the box changes.',
        'So the path can change too!',
      ],
      audio:
        'The lines stay the same. Only the number in the box changes. And that means the path can change too!',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Read it with me. Set speed to 2. If speed under 3. Then flash lights. Otherwise spin around. Land. The box holds 2, and 2 is under 3. True! So Nova flashes the lights and lands. Now imagine line one says set speed to 5. 5 is not under 3. False! So Nova spins around instead.',
    }),
    h2({
      text: 'Speed 5 takes the other path',
      image: art(forkScene({ check: 'if speed under 3', thenLine: 'then flash lights', otherwiseLine: 'otherwise spin around', pick: 'otherwise', box: ['speed', 5], label: 'The speed box holds 5, so the check is false and Nova spins around' }), 'illustration'),
      image_alt: 'The speed box holds 5, so the false path runs and Nova spins around',
      audio:
        'Nova projects a hologram. The speed box holds 5 this time. Is 5 under 3? No. The check is false, so the left path goes dim and the right path lights up. Otherwise spin around! Same program, new number, new path.',
    }),
    body({
      paragraphs: [
        'Speed 2: Nova flashes the lights.',
        'Speed 5: Nova spins around.',
        'Same lines, new number, new path.',
      ],
      audio:
        'With speed 2, Nova flashes the lights. With speed 5, Nova spins around. Same lines, new number, new path.',
    }),
    pickNext({
      title: 'Which path this time?',
      instructions: ['Peek in the box.', 'Tap what Nova does.'],
      prompt:
        'Your turn! Each round has the same kind of check, but a new number in the box. Answer the check, then tap what Nova does.',
      rounds: [
        {
          round_audio: 'Round one. Set speed to 1. If speed under 3, then say slow. Otherwise say fast. What does Nova say?',
          correct_audio: 'Yes! 1 is under 3, so Nova says slow. Great checking!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Is the number in the box less than 3?',
          shown_steps: progCards('tp1', ['set speed to 1', 'if speed under 3', 'then say slow', 'otherwise say fast']),
          choices: [sayChoice('tp1-slow', 'slow', true), sayChoice('tp1-fast', 'fast'), sayChoice('tp1-1', '1')],
        },
        {
          round_audio: 'Round two. Set speed to 4. Same check. What does Nova say now?',
          correct_audio: 'Yes! 4 is not under 3, so the otherwise line runs. Nova says fast. New number, new path!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the number changed. Answer the check again with the new number.',
          shown_steps: progCards('tp2', ['set speed to 4', 'if speed under 3', 'then say slow', 'otherwise say fast']),
          choices: [sayChoice('tp2-slow', 'slow'), sayChoice('tp2-4', '4'), sayChoice('tp2-fast', 'fast', true)],
        },
        {
          round_audio: 'Round three. Set count to 2. If count is 2, then clap wings. Otherwise take a bow. What does Nova do?',
          correct_audio: 'Yes! The box holds exactly 2, so the check is true. Nova claps her wings!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is means the very same number. What is in the count box?',
          shown_steps: progCards('tp3', ['set count to 2', 'if count is 2', 'then clap wings', 'otherwise take a bow']),
          choices: [actChoice('tp3-bow', 'take a bow'), actChoice('tp3-clap', 'clap wings', true), bothChoice('tp3-both', 'then clap wings', 'otherwise take a bow')],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a flight where Nova says slow.',
        'Put a small number in the box.',
        'Land goes last.',
      ],
      audio:
        'Now build a flight where Nova says slow. Put a small number in the speed box, write the check and its two paths, and land last.',
    }),
    pickSequence({
      title: 'Make Nova say slow',
      instructions: ['Box first, then the check.', 'Land goes last.'],
      prompt:
        'Builder time! Use all five cards. Fill the speed box, write the check, the then path, the otherwise path, and land at the end.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The then line and the otherwise line sit right under their check.',
      correct:
        'You built it! Speed is 1, and 1 is under 3, so Nova says slow and lands. The otherwise line slept the whole time!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        { id: 'tb-set', label: 'set speed to 1', image: art(LINE('set speed to 1'), 'card'), correct_slot: 0 },
        { id: 'tb-if', label: 'if speed under 3', image: art(KEYWORD('if speed under 3'), 'card'), correct_slot: 1 },
        { id: 'tb-then', label: 'then say slow', image: art(KEYWORD('then say slow'), 'card'), correct_slot: 2 },
        { id: 'tb-other', label: 'otherwise say fast', image: art(KEYWORD('otherwise say fast'), 'card'), correct_slot: 3 },
        { id: 'tb-land', label: 'land', image: art(LINE('land'), 'card'), correct_slot: 4 },
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven lines up her notes. What do you notice? The if line runs every single time. Nova always asks the question. It is the answer that changes. And the answer depends on the number in the box. Change the box, and you can change the path.',
    }),
    body({
      paragraphs: [
        'Nova always asks the check.',
        'The answer depends on the box.',
        'Change the box, change the path.',
      ],
      audio:
        'Nova always asks the check. The answer depends on the number in the box. Change the box, and you change the path.',
    }),
    // Challenge: a path logbook for four different starting heights.
    code({
      lines: PROGRAM_TUE_LOG,
      audio:
        'Logbook time! This program has no set line. Rocket fills the height box with a different number before each flight. If height over 5, then say too high. Otherwise say safe. Land.',
    }),
    table({
      audio:
        'Check the path logbook! Each row shows the number in the height box, and what the logbook says Nova said. Is the logbook right? Tap T for true or F for false. Watch out for a number right on the edge.',
      headers: ['height box', 'Nova says', 'true?'],
      rows: [
        ['3', 'safe', '____'],
        ['7', 'safe', '____'],
        ['6', 'too high', '____'],
        ['5', 'too high', '____'],
      ],
      answers: [
        ['3', 'safe', 'T'],
        ['7', 'safe', 'F'],
        ['6', 'too high', 'T'],
        ['5', 'too high', 'F'],
      ],
      hint: 'Is the box number more than 5?',
    }),
    h1({
      text: 'New number, new path!',
      accent: 'AMBER',
      audio:
        'Code Crew, you cracked Rocket’s experiment! The program stayed the same, but a new number in the box sent Nova down a new path. You even checked a whole path logbook. Tomorrow, Raven brings numbers right on the edge. Blast off!',
    }),
    body({
      paragraphs: [
        'The check reads the box.',
        'A new number can pick a new path.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: the check reads the box, and a new number can pick a new path. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: checks right on the edge, and a box that changes before the
// check (the check reads the box at the moment it runs).
// ---------------------------------------------------------------------------
const PROGRAM_WED = ['set height to 3', 'change height by 1', 'if height over 3', 'then say too high', 'otherwise say safe'];

const wednesday = day({
  week: 6,
  label: 'Wednesday',
  title: 'Right on the edge',
  minutes: 15,
  blocks: [
    h1({
      text: 'Right on the edge!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a puzzle that fooled me! The box holds 3. The check asks: is it over 3? I said yes right away. Raven said: let’s investigate. Who was right? Let’s find out!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven finds a tricky check to test.',
        'The height box holds 3.',
        'The check asks if height is over 3.',
        'Rocket says that must be true.',
        'Raven is not so sure.',
        'They ask Nova to run it exactly.',
      ],
      audio:
        'Raven finds a tricky check to test. The height box holds 3. The check asks if height is over 3. Rocket says that must be true. Raven is not so sure. They ask Nova to run it exactly as written.',
    }),
    // Warm-up: review Tuesday (same lines, new number).
    pickNext({
      title: 'Warm-up: new number',
      instructions: ['Read every line.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Yesterday you learned that a new number can pick a new path. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 7. If height over 5, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 7 is over 5, so Nova says too high. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: compare the box number with the check number.',
          shown_steps: progCards('ww1', ['set height to 7', 'if height over 5', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('ww1-high', 'too high', true), sayChoice('ww1-safe', 'safe'), sayChoice('ww1-7', '7')],
        },
        {
          round_audio: 'Warm-up round two. Same check, but set height to 2. What does Nova say?',
          correct_audio: 'Yes! 2 is not over 5, so the otherwise line runs. Safe! Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: the number changed. Is 2 more than 5?',
          shown_steps: progCards('ww2', ['set height to 2', 'if height over 5', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('ww2-2', '2'), sayChoice('ww2-high', 'too high'), sayChoice('ww2-safe', 'safe', true)],
        },
      ],
    }),
    h2({
      text: 'Is 3 over 3?',
      image: art(boxScene('height', 3), 'illustration'),
      image_alt: 'A memory box named height holding the number 3',
      audio:
        'Look closely at the box. It holds 3. The check asks: if height over 3. Over means MORE than. Is 3 more than 3? No! 3 is the very same as 3. So the check is false. Raven was right to slow down.',
    }),
    body({
      paragraphs: [
        'Over 3 means more than 3.',
        '3 is not more than 3.',
        'So if height over 3 is false!',
      ],
      audio:
        'Over 3 means more than 3. And 3 is not more than 3. It is the same. So the check if height over 3 is false!',
    }),
    h2({
      text: 'Three check words',
      image: art(checkWordsScene('height', 3, [['if height over 3', false], ['if height under 3', false], ['if height is 3', true]], { label: 'The height box holds 3: over 3 is false, under 3 is false, is 3 is true' }), 'illustration'),
      image_alt: 'The height box holds 3: over 3 false, under 3 false, is 3 true',
      audio:
        'Nova tests all three check words on the same box. The box holds 3. If height over 3: false, 3 is not more than 3. If height under 3: false, 3 is not less than 3. If height is 3: true! The number right on the edge only makes the is check true.',
    }),
    body({
      paragraphs: [
        'The box holds 3.',
        'over 3 is false. under 3 is false.',
        'is 3 is true!',
      ],
      audio:
        'The box holds 3. Over 3 is false. Under 3 is false. But is 3 is true!',
    }),
    pickNext({
      title: 'On the edge',
      instructions: ['Read the check word carefully.', 'Tap what Nova does.'],
      prompt:
        'Your turn! Every round has a number right on the edge. Read the check word slowly: over, under, or is. Then tap what Nova does.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 3. If height over 3, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 3 is not over 3, so the check is false. Nova says safe. Edge detective!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Over means more than. Is 3 more than 3?',
          shown_steps: progCards('wm1', ['set height to 3', 'if height over 3', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('wm1-high', 'too high'), sayChoice('wm1-safe', 'safe', true), sayChoice('wm1-3', '3')],
        },
        {
          round_audio: 'Round two. Set fuel to 2. If fuel under 2, then land. Otherwise move right. What does Nova do?',
          correct_audio: 'Yes! 2 is not under 2, so the check is false, and Nova moves right. You did not fall for the edge!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: under means less than. Is 2 less than 2?',
          shown_steps: progCards('wm2', ['set fuel to 2', 'if fuel under 2', 'then land', 'otherwise move right']),
          choices: [actChoice('wm2-land', 'land'), bothChoice('wm2-both', 'then land', 'otherwise move right'), actChoice('wm2-right', 'move right', true)],
        },
        {
          round_audio: 'Round three. Set count to 4. If count is 4, then say yes. Otherwise say no. What does Nova say?',
          correct_audio: 'Yes! The box holds exactly 4, so the is check is true. Nova says yes!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: this check word is is. Is the box the very same number?',
          shown_steps: progCards('wm3', ['set count to 4', 'if count is 4', 'then say yes', 'otherwise say no']),
          choices: [sayChoice('wm3-no', 'no'), sayChoice('wm3-yes', 'yes', true), sayChoice('wm3-4', '4')],
        },
      ],
    }),
    h2({
      text: 'The box can change first',
      image: art(traceScene(PROGRAM_WED, ['3', '4', '4', '4', '4'], { boxName: 'height', label: 'A logbook: height holds 3, then 4, and stays 4 through the check' }), 'scene'),
      image_alt: 'A logbook: the height box holds 3, then 4 for the rest',
      audio:
        'Nova projects the logbook. After line one, the box holds 3. Line two changes height by 1, so now it holds 4. When the check runs on line three, the box holds 4, not 3. The check always reads the box right at the moment it runs.',
    }),
    body({
      paragraphs: [
        'Line two adds 1. Now height is 4.',
        'The check reads the box right then.',
        '4 is over 3. Nova says too high!',
      ],
      audio:
        'Line two adds 1, so now height is 4. The check reads the box right then, when it runs. 4 is over 3, so Nova says too high!',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Read it with me. Set height to 3. Change height by 1. If height over 3. Then say too high. Otherwise say safe. Keep the box in your head, line by line. What is in the box when the check runs?',
    }),
    pickNext({
      title: 'Track, then check',
      instructions: ['Track the box line by line.', 'Then answer the check.'],
      prompt:
        'Your turn! Keep a logbook in your head. Track the box through every line, and answer the check with the number the box holds right then.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 6. Lower height by 3. If height over 5, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 6 take away 3 is 3. 3 is not over 5, so Nova says safe. Great tracking!',
          try_again_audio: 'That is okay, try again! Nova beeps: work out the box first. What is left after the lower line?',
          shown_steps: progCards('wt1', ['set height to 6', 'lower height by 3', 'if height over 5', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('wt1-high', 'too high'), sayChoice('wt1-3', '3'), sayChoice('wt1-safe', 'safe', true)],
        },
        {
          round_audio: 'Round two. Set speed to 1. Change speed by 2. If speed is 3, then flash lights. Otherwise spin around. What does Nova do?',
          correct_audio: 'Yes! 1 plus 2 is 3, so the is check is true. Nova flashes the lights!',
          try_again_audio: 'Good try! Nova beeps: the box changed before the check. Add first, then check.',
          shown_steps: progCards('wt2', ['set speed to 1', 'change speed by 2', 'if speed is 3', 'then flash lights', 'otherwise spin around']),
          choices: [actChoice('wt2-flash', 'flash lights', true), actChoice('wt2-spin', 'spin around'), bothChoice('wt2-both', 'then flash lights', 'otherwise spin around')],
        },
        {
          round_audio: 'Round three. Set fuel to 1. Change fuel by 2. If fuel under 2, then land. Otherwise move right. What does Nova do?',
          correct_audio: 'Yes! The fuel grew to 3, and 3 is not under 2. Nova moves right. You read the box at the right moment!',
          try_again_audio: 'So close! Nova beeps: here is a hint. The fuel box did not stay at 1. What does it hold when the check runs?',
          shown_steps: progCards('wt3', ['set fuel to 1', 'change fuel by 2', 'if fuel under 2', 'then land', 'otherwise move right']),
          choices: [actChoice('wt3-land', 'land'), actChoice('wt3-right', 'move right', true), bothChoice('wt3-both', 'then land', 'otherwise move right')],
        },
      ],
    }),
    body({
      paragraphs: [
        'Time to build!',
        'The box starts at 5.',
        'Make Nova say safe anyway!',
      ],
      audio:
        'Time to build! The height box starts at 5, and the check asks if height is over 3. Can you still make Nova say safe? Here is a coder tip: a lower line can change the box before the check reads it.',
    }),
    pickSequence({
      title: 'Make Nova say safe',
      instructions: ['Use all five cards.', 'Make Nova say safe.'],
      prompt:
        'Builder time! Use all five cards. Put them in an order that makes Nova say safe, even though the box starts at 5.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Where must the lower line go so the check reads the smaller number?',
      correct:
        'You built it! The box starts at 5, the lower line makes it 2, and 2 is not over 3. Nova says safe. You changed the box before the check!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        { id: 'wb-set', label: 'set height to 5', image: art(LINE('set height to 5'), 'card'), correct_slot: 0 },
        { id: 'wb-lower', label: 'lower height by 3', image: art(LINE('lower height by 3'), 'card'), correct_slot: 1 },
        { id: 'wb-if', label: 'if height over 3', image: art(KEYWORD('if height over 3'), 'card'), correct_slot: 2 },
        { id: 'wb-then', label: 'then say too high', image: art(KEYWORD('then say too high'), 'card'), correct_slot: 3 },
        { id: 'wb-other', label: 'otherwise say safe', image: art(KEYWORD('otherwise say safe'), 'card'), correct_slot: 4 },
      ],
    }),
    // Challenge: edge checks, true or false.
    table({
      audio:
        'Edge check challenge! Each row has a box number and a check. Is the check true? Tap T for true or F for false. Read the check word very carefully.',
      headers: ['box holds', 'check', 'true?'],
      rows: [
        ['3', 'if height over 3', '____'],
        ['3', 'if height is 3', '____'],
        ['2', 'if height under 3', '____'],
        ['4', 'if height under 4', '____'],
      ],
      answers: [
        ['3', 'if height over 3', 'F'],
        ['3', 'if height is 3', 'T'],
        ['2', 'if height under 3', 'T'],
        ['4', 'if height under 4', 'F'],
      ],
      hint: 'Over is more than. Under is less than.',
    }),
    h1({
      text: 'Edge detectives!',
      accent: 'AMBER',
      audio:
        'Edge detectives, you did it! You learned that 3 is not over 3, and that the check reads the box right when it runs. Rocket says: I moved too fast, and Raven helped me slow down. That is teamwork! Tomorrow we put checks inside longer flights. Blast off!',
    }),
    body({
      paragraphs: [
        'Over is more than.',
        'Under is less than.',
        'The check reads the box right then.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: over is more than, under is less than, and is means the same number. The check reads the box right when it runs. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: a check inside a longer program. Lines before and after the
// check always run; one path in the middle sleeps. Plus: fix a check word.
// ---------------------------------------------------------------------------
const PROGRAM_THU = ['set fuel to 3', 'move right', 'if fuel under 2', 'then say low fuel', 'otherwise say safe', 'flash lights', 'land'];

const thursday = day({
  week: 6,
  label: 'Thursday',
  title: 'A check in a longer flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Checks in a longer flight!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and I have an idea! Real auto-pilot programs are long. They have lines before a check and lines after it. Today we read a whole flight with a check in the middle. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven prints out a long test flight program.',
        'It has lines before the check and after it.',
        'Rocket asks which lines run every time.',
        'Raven circles the check with her pencil.',
        'Nova beeps. Let us read it together!',
      ],
      audio:
        'Raven prints out a long test flight program. It has lines before the check and lines after it. Rocket asks which lines run every time. Raven circles the check with her pencil. Nova beeps. Let us read it together!',
    }),
    // Warm-up: review Wednesday (edge numbers, box changes before the check).
    pickNext({
      title: 'Warm-up: edge check',
      instructions: ['Track the box.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you checked numbers right on the edge. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 5. If height over 5, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 5 is not over 5, so Nova says safe. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: over means more than. Is 5 more than 5?',
          shown_steps: progCards('hw1', ['set height to 5', 'if height over 5', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('hw1-high', 'too high'), sayChoice('hw1-safe', 'safe', true), sayChoice('hw1-5', '5')],
        },
        {
          round_audio: 'Warm-up round two. Set count to 1. Change count by 1. If count is 2, then clap wings. Otherwise take a bow. What does Nova do?',
          correct_audio: 'Yes! 1 plus 1 is 2, so the check is true. Nova claps! Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: change the box first, then answer the check.',
          shown_steps: progCards('hw2', ['set count to 1', 'change count by 1', 'if count is 2', 'then clap wings', 'otherwise take a bow']),
          choices: [actChoice('hw2-clap', 'clap wings', true), actChoice('hw2-bow', 'take a bow'), bothChoice('hw2-both', 'then clap wings', 'otherwise take a bow')],
        },
      ],
    }),
    h2({
      text: 'Before, check, after',
      image: art(codeScene(PROGRAM_THU, { label: 'A seven line flight with a fuel check in the middle', dim: [3] }), 'illustration'),
      image_alt: 'A seven line flight with a fuel check in the middle',
      audio:
        'Here is Raven’s long flight. Two lines come before the check: set fuel to 3, and move right. Then the check and its two paths. Then two lines after: flash lights, and land. The fuel box holds 3, so the check is false. Look at line four. It is dotted and grey. That path sleeps on this flight.',
    }),
    body({
      paragraphs: [
        'Lines before the check always run.',
        'Lines after the check always run.',
        'Only one path in the middle runs.',
      ],
      audio:
        'Lines before the check always run. Lines after the check always run. In the middle, only one path runs.',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Read the whole flight with me. Set fuel to 3. Move right. If fuel under 2. Then say low fuel. Otherwise say safe. Flash lights. Land. Trace it! Fuel is 3, Nova moves right, the check is false, Nova says safe, flashes the lights, and lands.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven counts on her fingers. What do you notice? The program has 7 lines. But on one flight, only 6 of them run. The if line runs, because Nova asks the question. One path runs. The other path sleeps. So one line always sleeps.',
    }),
    body({
      paragraphs: [
        'The program has 7 lines.',
        'Only 6 lines run each flight.',
        'One path always sleeps.',
      ],
      audio:
        'The program has 7 lines, but only 6 lines run on each flight. One path always sleeps.',
    }),
    pickNext({
      title: 'How many lines run?',
      instructions: ['Answer the check first.', 'Count the lines that run.'],
      prompt:
        'Your turn! Count the lines that run on this flight. The if line counts, because Nova asks it. The sleeping path does not count.',
      rounds: [
        {
          round_audio: 'Round one. Set fuel to 1. If fuel under 2, then land. Otherwise move right. How many lines run?',
          correct_audio: 'Yes! Set, the check, and then land. 3 lines run, and the otherwise line sleeps.',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Find the sleeping line first, then count the rest.',
          shown_steps: [miniCard('hp1-prog', 'the fuel program', ['set fuel to 1', 'if fuel under 2', 'then land', 'otherwise move right'])],
          choices: [numChoice('hp1-4', 4), numChoice('hp1-3', 3, true), numChoice('hp1-2', 2)],
        },
        {
          round_audio: 'Round two. The fuel box holds 5. Move right. If fuel under 2, then land. Otherwise move right. Flash lights. How many lines run?',
          correct_audio: 'Yes! Move right, the check, otherwise move right, and flash lights. 4 lines run. Then land sleeps.',
          try_again_audio: 'Good thinking, keep going! Nova beeps: is 5 under 2? That tells you which line sleeps.',
          shown_steps: [boxCard('hp2-box', 'fuel', 5), miniCard('hp2-prog', 'the fuel flight', ['move right', 'if fuel under 2', 'then land', 'otherwise move right', 'flash lights'])],
          choices: [numChoice('hp2-4', 4, true), numChoice('hp2-5', 5), numChoice('hp2-3', 3)],
        },
        {
          round_audio: 'Round three, six lines! Set count to 2. Clap wings. If count is 2, then say yes. Otherwise say no. Take a bow. How many lines run?',
          correct_audio: 'Yes! Six lines, and one sleeps. 5 lines run. Six take away one is five!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count all the lines, then take away the one that sleeps.',
          shown_steps: [miniCard('hp3-prog', 'the count show', ['set count to 2', 'clap wings', 'if count is 2', 'then say yes', 'otherwise say no', 'take a bow'])],
          choices: [numChoice('hp3-6', 6), numChoice('hp3-4', 4), numChoice('hp3-5', 5, true)],
        },
      ],
    }),
    body({
      paragraphs: [
        'Rocket has a plan for a flight.',
        'Move right, then check the fuel.',
        'Low fuel? Land. Plenty? Flash lights.',
        'Say done at the very end.',
      ],
      audio:
        'Rocket has a plan. First Nova moves right. Then Nova checks the fuel. If the fuel is low, land. Otherwise, flash the lights. At the very end, Nova says done. The fuel box is already filled for you.',
    }),
    pickSequence({
      title: 'Build the fuel flight',
      instructions: ['Follow the plan in order.', 'Say done goes last.'],
      prompt:
        'Builder time! Five lines. Move right first. Then the fuel check with its then path and its otherwise path. Say done at the end.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Read the plan again. What happens before the check?',
      correct:
        'You built it! Nova moves right, checks the fuel, takes just one path, and always says done at the end. A long flight, read like a pro!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        { id: 'hb-right', label: 'move right', image: art(LINE('move right'), 'card'), correct_slot: 0 },
        { id: 'hb-if', label: 'if fuel under 2', image: art(KEYWORD('if fuel under 2'), 'card'), correct_slot: 1 },
        { id: 'hb-then', label: 'then land', image: art(KEYWORD('then land'), 'card'), correct_slot: 2 },
        { id: 'hb-other', label: 'otherwise flash lights', image: art(KEYWORD('otherwise flash lights'), 'card'), correct_slot: 3 },
        { id: 'hb-done', label: 'say done', image: art(LINE('say done'), 'card'), correct_slot: 4 },
      ],
    }),
    h2({
      text: 'Fix the check word',
      image: charArt('nova-hint'),
      image_alt: charAlt('nova-hint'),
      audio:
        'Nova beeps: let’s debug together! Rocket wrote a check, but it does not match his plan. The plan says: land when the fuel is low. His check says: if fuel over 2. Over 2 means lots of fuel, not low fuel! One word in the check is wrong. Coders fix it by swapping just that word.',
    }),
    body({
      paragraphs: [
        'The plan: land when fuel is low.',
        'The check says: if fuel over 2.',
        'One word is wrong. Swap it!',
      ],
      audio:
        'The plan says: land when the fuel is low. But the check says: if fuel over 2. One word is wrong. Swap it, and the check matches the plan!',
    }),
    // Challenge: fix the check so it matches the plan.
    pickNext({
      title: 'Fix the check',
      instructions: ['Read the plan.', 'Tap the check that matches it.'],
      prompt:
        'Raven has two checks that do not match their plans. Read each plan, then tap the check line that fixes it.',
      rounds: [
        {
          round_audio: 'Fix one! The plan: land when the fuel is low. The check says: if fuel over 2, then land. Which check line matches the plan?',
          correct_audio: 'Yes! Under 2 means low fuel. One word swapped, and the check matches the plan. Bug fixed!',
          try_again_audio: 'Great hunting, keep going! Nova beeps: low fuel means a small number. Which check word asks for less?',
          shown_steps: progCards('hc1', ['if fuel over 2', 'then land']),
          choices: [lineChoice('hc1-under', 'if fuel under 2', true), lineChoice('hc1-over4', 'if fuel over 4'), lineChoice('hc1-is9', 'if fuel is 9')],
        },
        {
          round_audio: 'Fix two! The plan: say yes only when count is exactly 3. The check says: if count over 3, then say yes. Which check line matches the plan?',
          correct_audio: 'Yes! Exactly 3 needs the is word: if count is 3. You fixed it with one word!',
          try_again_audio: 'So close! Nova beeps: exactly 3 means the very same number. Which check word means the same?',
          shown_steps: progCards('hc2', ['if count over 3', 'then say yes']),
          choices: [lineChoice('hc2-under', 'if count under 3'), lineChoice('hc2-over5', 'if count over 5'), lineChoice('hc2-is', 'if count is 3', true)],
        },
      ],
    }),
    // Challenge: which lines run on the long flight when fuel is 1?
    table({
      audio:
        'Last challenge! Look at Raven’s long flight again, but this time the fuel box holds 1, not 3. Does each line run? Tap T for true if it runs, or F for false if it sleeps.',
      headers: ['line', 'runs when fuel is 1?'],
      rows: [
        ['move right', '____'],
        ['then say low fuel', '____'],
        ['otherwise say safe', '____'],
        ['flash lights', '____'],
      ],
      answers: [
        ['move right', 'T'],
        ['then say low fuel', 'T'],
        ['otherwise say safe', 'F'],
        ['flash lights', 'T'],
      ],
      hint: 'Is 1 under 2? Then find the sleeping path.',
    }),
    h1({
      text: 'Long flight, no problem!',
      accent: 'AMBER',
      audio:
        'Code Crew, you read a whole long flight with a check in the middle! You counted the lines that run, found the sleeping path, and fixed two checks with one word each. Tomorrow you build your own two-path flights. Blast off!',
    }),
    body({
      paragraphs: [
        'Before and after lines always run.',
        'One path in the middle sleeps.',
        'One word can fix a check.',
        'Tomorrow: your own flights!',
      ],
      audio:
        'Remember: lines before and after a check always run, and one path in the middle sleeps. One word can fix a check. Tomorrow you build your own flights!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free two-path builds (free_sequence: 5 cards, 4 slots, never
// gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set speed to 4', 'move right', 'if speed over 3', 'then say fast', 'otherwise say slow', 'land'];

const friday = day({
  week: 6,
  label: 'Friday',
  title: 'Build a two-path flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Two-path flight day!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Flight day, Code Crew! Rocket here, and today you write your own auto-pilot checks. Every check you build gets two paths, and Nova will fly whatever you write. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a surprise for the crew.',
        'Today you write the checks for a test ship.',
        'You pick the lines. Nova flies them.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Rocket has a surprise for the crew. Today, you write the checks for a test ship! You pick the lines, and Nova flies them. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (lines before and after a check always run).
    pickNext({
      title: 'Warm-up: which lines run?',
      instructions: ['Answer the check.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you read a check inside a longer flight. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The fuel box holds 4. Move right. If fuel under 2, then land. Otherwise say safe. Which line sleeps?',
          correct_audio: 'Yes! 4 is not under 2, so then land sleeps. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: answer the check first. A true check runs the then line. A false check runs the other one.',
          shown_steps: [boxCard('fw1-box', 'fuel', 4), ...progCards('fw1', ['move right', 'if fuel under 2', 'then land', 'otherwise say safe'])],
          choices: [lineChoice('fw1-right', 'move right'), lineChoice('fw1-land', 'then land', true), lineChoice('fw1-safe', 'otherwise say safe')],
        },
        {
          round_audio: 'Warm-up round two. Does a line AFTER the check always run?',
          correct_audio: 'Yes! Lines after the check run on every flight, true or false. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: think about the long flight. Did flash lights run when the fuel was 3? And when it was 1?',
          shown_steps: [miniCard('fw2-prog', 'a check, then land', ['if fuel under 2', 'then say low fuel', 'otherwise say safe', 'land'])],
          choices: [tfChoice('fw2-yes', 'yes', true), tfChoice('fw2-no', 'no')],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(codeScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set speed to 4, move right, if speed over 3, then say fast, otherwise say slow, land' }), 'illustration'),
      image_alt: 'Rocket example flight program with six lines',
      audio:
        'Before you build, Rocket shows you his own two-path flight. Six lines! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set speed to 4. Line two: move right. Line three: if speed over 3. Line four: then say fast. Line five: otherwise say slow. Line six: land. Speed is 4, and 4 is over 3, so Nova says fast and skips slow. Your flight can be totally different!',
    }),
    body({
      paragraphs: [
        'Speed is 4. The check is true.',
        'Nova says fast and skips slow.',
        'Then Nova lands.',
      ],
      audio:
        'Speed is 4, so the check is true. Nova says fast and skips the slow path. Then Nova lands. Change line one to set speed to 1, and Nova would say slow instead!',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about today’s cards? There is a check card, a then card, and an otherwise card. The then and otherwise cards work best right under their check. But you can put the cards in any order you like. If Nova does something funny, that is a clue!',
    }),
    body({
      paragraphs: [
        'Checks work best with paths under them.',
        'But any order is allowed today.',
        'A funny flight is a clue!',
      ],
      audio:
        'Checks work best with their two paths right under them. But any order is allowed today. A funny flight is not a mistake to hide. It is a clue!',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four lines are ready, press play. Nova reads your program top to bottom and runs every line, exactly as written. Your words become Nova’s flight!',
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
      title: 'Build a height check',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your program.',
      playIntro: 'Nova reads your auto-pilot check from the top. Here comes your flight!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-set', label: 'set height to 4', say: 'Set height to 4! Nova puts 4 in the height box.', image: art(LINE('set height to 4'), 'card') },
        { id: 'f-if', label: 'if height over 3', say: 'If height over 3! Nova peeks in the height box and asks: is it more than 3?', image: art(KEYWORD('if height over 3'), 'card') },
        { id: 'f-then', label: 'then say too high', say: 'Then say too high! If the check was true, Nova says: too high!', image: art(KEYWORD('then say too high'), 'card') },
        { id: 'f-other', label: 'otherwise say safe', say: 'Otherwise say safe! If the check was false, Nova says: safe!', image: art(KEYWORD('otherwise say safe'), 'card') },
        { id: 'f-land', label: 'land', say: 'Land! Nova glides gently down to the ground.', image: art(LINE('land'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'You wrote a two-path check!',
        'Did Nova take the path you planned?',
        'Swap the cards and try again!',
      ],
      audio:
        'You wrote a real two-path check! Did Nova take the path you planned? If not, that is a clue. Swap your cards and try again. Flight number two is coming!',
    }),
    freeSequence({
      title: 'Build a fuel check',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: set fuel to 1, if fuel under 2, then land, otherwise move right, flash lights. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-set', label: 'set fuel to 1', say: 'Set fuel to 1! Nova puts 1 in the fuel box.', image: art(LINE('set fuel to 1'), 'card') },
        { id: 'f2-if', label: 'if fuel under 2', say: 'If fuel under 2! Nova peeks in the fuel box and asks: is it less than 2?', image: art(KEYWORD('if fuel under 2'), 'card') },
        { id: 'f2-then', label: 'then land', say: 'Then land! If the check was true, Nova glides down to land.', image: art(KEYWORD('then land'), 'card') },
        { id: 'f2-other', label: 'otherwise move right', say: 'Otherwise move right! If the check was false, Nova zooms one space right.', image: art(KEYWORD('otherwise move right'), 'card') },
        { id: 'f2-flash', label: 'flash lights', say: 'Flash lights! Nova sparkles bright blue.', image: art(LINE('flash lights'), 'card') },
      ],
    }),
    h1({
      text: 'What a flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a flight! Rocket is cheering, Raven is taking notes, and Nova is still doing happy loops. You built two checks with two paths each. Raven says the auto-pilot is full of checks just like yours, and every one picks a path. We will keep exploring. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two flight checks!',
        'Show someone your program.',
        'Read each line out loud.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two whole flight checks! Now go show someone your program. Read each line out loud, and tell them which path Nova takes. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). The kid draws a number paper into a paper
// memory box, reads the check, and a grown-up acts out the path it picks.
// No gradable activity; the partner box is the hand-off.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = ['if count over 3', 'then jump 2 times', 'otherwise clap 2 times', 'take a bow'];

const saturday = day({
  week: 6,
  label: 'Saturday',
  title: 'Crew Quest: this way or that',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. All week Nova answered the checks. Today, YOU are the check, and your grown-up takes the path you pick!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you play this way or that way.',
        'You need a cup and some paper.',
        'You also need a grown-up helper.',
        'You answer the check. They take the path.',
      ],
      audio:
        'It is the weekend, Code Crew. Today you play a game called this way or that way. You need a cup and some paper. You also need a grown-up helper. You answer the check, and they take the path.',
    }),
    h2({
      text: 'Get your memory box ready',
      image: art(boxScene('count', ''), 'illustration'),
      image_alt: 'An empty memory box named count',
      audio:
        'Get your memory box ready. Use a cup with a paper name tag that says count. Write the numbers 1, 2, 3, 4, and 5 on little squares of paper. Fold them up and mix them in a pile. Those are your number papers.',
    }),
    body({
      paragraphs: [
        'Use a cup with a count name tag.',
        'Write 1 to 5 on little papers.',
        'Fold them and mix them up.',
      ],
      audio:
        'Use a cup with a count name tag. Write 1 to 5 on little papers. Fold them up and mix them, so nobody knows which number comes next.',
    }),
    h2({
      text: 'The quest program',
      image: art(codeScene(PROGRAM_SAT, { label: 'The quest program: if count over 3, then jump 2 times, otherwise clap 2 times, take a bow' }), 'illustration'),
      image_alt: 'The quest program with a check and two paths',
      audio:
        'Here is the quest program. Four lines. If count over 3. Then jump 2 times. Otherwise clap 2 times. Take a bow. There is no set line, because the number paper you pick fills the box!',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Here is how to play. Pick a number paper, open it, and put it in your count cup. Now read the check out loud: is count over 3? Decide true or false. Tell your grown-up the path: jump 2 times, or clap 2 times. Then everyone takes a bow.',
    }),
    body({
      paragraphs: [
        'Pick a paper. Put it in the cup.',
        'Say true or false out loud.',
        'Your grown-up takes that path.',
      ],
      audio:
        'Pick a paper and put it in the cup. Say true or false out loud. Then your grown-up takes that path, exactly as written. Play five rounds, one for each paper!',
    }),
    h2({
      text: 'Raven says: look closely',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. Watch your grown-up very closely. Did they take only ONE path? A robot never jumps AND claps on the same round. And when you pick the 3 paper, be careful. Is 3 over 3? Remember Wednesday!',
    }),
    body({
      paragraphs: [
        'Only one path each round.',
        'Never jump AND clap.',
        'Watch out for the 3 paper!',
      ],
      audio:
        'Only one path runs each round. Never jump and clap together. And watch out for the 3 paper. 3 is not over 3!',
    }),
    h2({
      text: 'Level up: switch roles',
      audio:
        'Want to level up your quest? Switch roles! Now your grown-up picks the paper and answers the check, and YOU take the path. Try to catch them if they say true for the 3 paper. Then sort the papers: which numbers made you jump? Which made you clap?',
    }),
    body({
      paragraphs: [
        'Switch! Now you take the path.',
        'Which numbers made you jump?',
      ],
      audio:
        'Switch roles, so now you take the path. After all five papers, sort them. Which numbers made you jump? Which made you clap? That is a real coder investigation!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Play this way or that way.',
        'Pick a paper and answer the check.',
        'Take only one path each round.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Play this way or that way with your grown-up. Pick a paper, answer the check, and take only one path each round. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your cup, your number papers, and your grown-up helper. Nova says: remember, only one path runs.',
    }),
    body({
      paragraphs: [
        'Answer the check. Pick one path.',
        'Jump or clap, never both!',
        'Have fun this weekend!',
      ],
      audio:
        'Answer the check and pick one path. Jump or clap, never both! Have fun this weekend, Code Crew. On Monday, we learn how to give a group of lines a name.',
    }),
  ],
});

export const week06 = week({
  num: 6,
  title: 'This Way or That Way',
  subtitle: 'One check, two paths',
  concept:
    'A check can have two paths. When the check is true, the then line runs. When it is false, the otherwise line runs. Exactly one of the two paths runs, and the check reads the box at the moment it runs.',
  // 1A-AP-09: model the way programs store and manipulate data with numbers
  // (every check reads a box; Wednesday changes the box before the check).
  // 1A-AP-12: develop plans that describe expected outcomes (every round
  // predicts which path runs; Thursday fixes a check to match its plan).
  csta: ['1A-AP-09', '1A-AP-12'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line and card is read by the kid). 2.OA.B.2: add and subtract within 20
  // mentally (change and lower lines before a check, lines that run).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'path', def: 'One way a program can go.' },
    { term: 'then', def: 'The line that runs when the check is true.' },
    { term: 'otherwise', def: 'The line that runs when the check is false.' },
  ],
  print_note:
    'Print this week so your coder can circle the path that runs and cross out the path that sleeps.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
