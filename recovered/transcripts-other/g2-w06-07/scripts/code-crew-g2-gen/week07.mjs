// Week 7: "Name a Job". A group of lines can get a NAME: the line `job
// takeoff:` names a job, the lines tucked in under it belong to that job, and
// the line `do takeoff` runs every line inside it. Coders call a job a
// function. Doing a job again reuses its lines, which saves writing.
//
// G1 callback: in G1 week 11 kids broke a big job into small jobs and gave a
// group of lines a name. G2 writes that idea as real program lines.
//
// Day arc: Mon meet job and do (naming a job does not run it), Tue do it
// again (reuse saves lines), Wed follow Nova from the do line up to the job
// and back (run order), Thu a check that picks a whole job (then do landing /
// otherwise do patrol) and good job names, Fri two free job builds, Sat an
// offline Crew Quest with a paper job card.
//
// How a job is written: the job line ends with a colon, and the lines inside
// the job are INDENTED by two spaces (program lines stay lowercase and max 4
// words; the build trims before counting words). Scenes and cards draw the
// indent as an orange tab. Crew rule: jobs are written at the top, and the
// program below uses them. Week 7 jobs hold action lines only; jobs that read
// and change memory boxes are Week 8 (PLAN.md).
//
// Mystery (PLAN.md, weeks 5 to 8): the auto-pilot is being explored as
// checks and jobs. No new clue this week: Raven sees the auto-pilot is full
// of jobs and asks a question, nothing more.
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
  LINE, KEYWORD, programScene, day, week,
  BOX, SAY, flightScene,
} from './blocks.mjs';
import { codeScene, MINI, TF, NUM, isKeywordLine } from './art-w06.mjs';
import { JOBLINE, JOBTAG, jobScene } from './art-w07.mjs';

// ---------------------------------------------------------------------------
// Card helpers
// ---------------------------------------------------------------------------
const lineCard = (l, num) => (isKeywordLine(l) ? KEYWORD(l, num) : LINE(l, num));
const progCards = (id, lines) =>
  lines.map((l, i) => ({ id: `${id}-l${i + 1}`, label: l, image: art(lineCard(l, i + 1), 'card') }));
const boxCard = (id, name, value) => ({ id, label: `${name} holds ${value}`, image: art(BOX(name, value), 'card') });
const miniCard = (id, label, lines) => ({ id, label, image: art(MINI(lines), 'card') });
// Choice cards. Exactly one per round passes correct: true.
const sayChoice = (id, text, correct = false) => ({ id, label: String(text), is_correct: correct, image: art(SAY(text), 'card') });
const actChoice = (id, text, correct = false) => ({ id, label: text, is_correct: correct, image: art(LINE(text), 'card') });
const tfChoice = (id, word, correct = false) => ({ id, label: word, is_correct: correct, image: art(TF(word), 'card') });
const numChoice = (id, n, correct = false) => ({ id, label: String(n), is_correct: correct, image: art(NUM(n), 'card') });
const jobChoice = (id, name, correct = false) => ({ id, label: name, is_correct: correct, image: art(JOBTAG(name), 'card') });
// Build cards: the job line and do lines are keyword cards; lines inside a
// job carry the orange job tab.
const jobLineCard = (id, text, slot) => ({ id, label: text, image: art(JOBLINE(text), 'card'), ...slot });
const kwCard = (id, text, slot) => ({ id, label: text, image: art(KEYWORD(text), 'card'), ...slot });
const plainCard = (id, text, slot) => ({ id, label: text, image: art(LINE(text), 'card'), ...slot });

// ---------------------------------------------------------------------------
// Monday: name a job, then do it. Naming a job does not run it.
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['job takeoff:', '  flash lights', '  beep 2 times', '  move up', 'do takeoff', 'land'];

const monday = day({
  week: 7,
  label: 'Monday',
  title: 'Give lines a name',
  minutes: 15,
  blocks: [
    h1({
      text: 'Give lines a name!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to week seven, Code Crew! Rocket here, and I have an idea! What if a whole group of lines could have one short name? Then one little line could run them all. Today we name our first job. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven reads the auto-pilot program again.',
        'She finds lines that start with the word do.',
        'Rocket asks what do means.',
        'Nova beeps. Do runs a job!',
        'A job is a group of lines with a name.',
        'Raven wants to learn how jobs work.',
      ],
      audio:
        'Raven reads the auto-pilot program again. She finds lines that start with the word do. Rocket asks what do means. Nova beeps. Do runs a job! A job is a group of lines with a name. Raven wants to learn how jobs work.',
    }),
    // Warm-up: review Week 6 (then and otherwise, one path runs).
    pickNext({
      title: 'Warm-up: two paths',
      instructions: ['Answer the check.', 'Tap what Nova does.'],
      prompt:
        'Warm-up time! Last week a check got two paths: then for true, otherwise for false. Three quick rounds!',
      rounds: [
        {
          round_audio: 'Round one. Set height to 6. If height over 5, then say too high. Otherwise say safe. What does Nova say?',
          correct_audio: 'Yes! 6 is over 5, so the then line runs. Too high! Your path power still works!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Is the check true or false? That picks the path.',
          shown_steps: progCards('mw1', ['set height to 6', 'if height over 5', 'then say too high', 'otherwise say safe']),
          choices: [sayChoice('mw1-safe', 'safe'), sayChoice('mw1-high', 'too high', true), sayChoice('mw1-6', '6')],
        },
        {
          round_audio: 'Round two. Set fuel to 3. If fuel under 2, then land. Otherwise move right. What does Nova do?',
          correct_audio: 'Yes! 3 is not under 2, so the otherwise line runs. Nova moves right!',
          try_again_audio: 'Good try! Nova beeps: under means less than. Is 3 less than 2?',
          shown_steps: progCards('mw2', ['set fuel to 3', 'if fuel under 2', 'then land', 'otherwise move right']),
          choices: [actChoice('mw2-right', 'move right', true), actChoice('mw2-land', 'land')],
        },
        {
          round_audio: 'Round three. Set count to 5. If count is 3, then say yes. Otherwise say no. What does Nova say?',
          correct_audio: 'Yes! 5 is not 3, so the check is false. Nova says no. Warm-up complete!',
          try_again_audio: 'So close! Nova beeps: is means the very same number. Peek in the count box.',
          shown_steps: progCards('mw3', ['set count to 5', 'if count is 3', 'then say yes', 'otherwise say no']),
          choices: [sayChoice('mw3-yes', 'yes'), sayChoice('mw3-5', '5'), sayChoice('mw3-no', 'no', true)],
        },
      ],
    }),
    h2({
      text: 'Meet a job',
      image: art(jobScene('takeoff', ['flash lights', 'beep 2 times', 'move up'], { label: 'A job named takeoff holding three lines: flash lights, beep 2 times, move up' }), 'illustration'),
      image_alt: 'A job named takeoff holding three lines',
      audio:
        'Here is a job. It is like a folder with a name tab. The tab says: job takeoff. Inside the folder are three lines: flash lights, beep 2 times, and move up. Those three lines belong to the takeoff job. Coders have a special word for a job. They call it a function.',
    }),
    body({
      paragraphs: [
        'job takeoff: gives the job a name.',
        'The lines tucked under it belong to it.',
        'Coders call a job a function.',
      ],
      audio:
        'The line job takeoff gives the job its name. The lines tucked in under it belong to the job. Coders call a job a function. You can say it: function!',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read it with me. Line one: job takeoff. That names the job. Lines two, three, and four are tucked in, so they belong to the job: flash lights, beep 2 times, move up. Line five: do takeoff. Line six: land. Touch each line while I read it again.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks closely. What do you notice? When Nova reads line one, job takeoff, nothing happens yet! The lines inside the job just wait. Nova only runs them when a do line says: do takeoff. Naming a job is not the same as doing it.',
    }),
    body({
      paragraphs: [
        'Naming a job does not run it.',
        'The lines inside wait.',
        'do takeoff runs every line inside.',
      ],
      audio:
        'Naming a job does not run it. The lines inside just wait. Then do takeoff runs every line inside the job.',
    }),
    h2({
      text: 'Nova runs the job',
      image: art(codeScene(PROGRAM_MON, { label: 'An arrow jumps from do takeoff up to the takeoff job', jumps: [[4, 0]] }), 'illustration'),
      image_alt: 'An arrow jumps from the do line up to the job',
      audio:
        'Watch Nova. Nova reads the job line and remembers the name takeoff. Then Nova gets to line five: do takeoff. Zoom! Nova jumps up to the job and runs its lines: flash lights, beep beep, move up. Then Nova comes back down and runs line six: land.',
    }),
    body({
      paragraphs: [
        'At do takeoff, Nova jumps to the job.',
        'Flash, beep beep, move up!',
        'Then Nova comes back and lands.',
      ],
      audio:
        'At do takeoff, Nova jumps up to the job. Flash, beep beep, move up! Then Nova comes back down and lands.',
    }),
    pickNext({
      title: 'What does Nova do?',
      instructions: ['Find the job and the do line.', 'Tap the answer.'],
      prompt:
        'Your turn! Read each program. Remember: a job only runs when a do line says its name. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Job wave: wiggle wings, flash lights. Then do wave. What does Nova do first?',
          correct_audio: 'Yes! Do wave runs the job from the top, so Nova wiggles her wings first. Great reading!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? When the job runs, which line inside it is on top?',
          shown_steps: [miniCard('mp1-prog', 'the wave program', ['job wave:', '  wiggle wings', '  flash lights', 'do wave'])],
          choices: [actChoice('mp1-flash', 'flash lights'), actChoice('mp1-wiggle', 'wiggle wings', true), actChoice('mp1-bow', 'take a bow')],
        },
        {
          round_audio: 'Round two. Job wave: wiggle wings, flash lights. Then land. There is no do line. Does Nova wiggle her wings?',
          correct_audio: 'Yes! No do line means the job never runs. Nova just lands. You spotted it!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: look for a do line. What makes a job run?',
          shown_steps: [miniCard('mp2-prog', 'a job, then land', ['job wave:', '  wiggle wings', '  flash lights', 'land'])],
          choices: [tfChoice('mp2-yes', 'yes'), tfChoice('mp2-no', 'no', true)],
        },
        {
          round_audio: 'Round three. Job show: spin around, take a bow. Then do show, and do show again. How many bows does Nova take?',
          correct_audio: 'Yes! Two do lines run the job two times, so Nova bows 2 times. Bravo!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count the do lines. Each one runs the whole job.',
          shown_steps: [miniCard('mp3-prog', 'the show program', ['job show:', '  spin around', '  take a bow', 'do show', 'do show'])],
          choices: [numChoice('mp3-1', 1), numChoice('mp3-2', 2, true), numChoice('mp3-3', 3)],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a job named show.',
        'Spin around, then take a bow.',
        'Then do the show!',
      ],
      audio:
        'Now you build a job named show. Inside it: spin around, then take a bow. Then add the line that makes the show run. Cards with an orange tab belong inside the job.',
    }),
    pickSequence({
      title: 'Build the show job',
      instructions: ['Name the job first.', 'Then the lines inside, then do.'],
      prompt:
        'Builder time! Put the four lines in order. Name the job, tuck in spin around and then take a bow, and finish with the line that runs the job.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The lines with the orange tab go right under the job line.',
      correct:
        'You built it! The job line names show, the two tucked lines belong to it, and do show runs it. Spin, bow, ta da!',
      slot_labels: ['job line', 'inside the job', 'inside the job', 'run the job'],
      cards: [
        kwCard('mb-job', 'job show:', { correct_slot: 0 }),
        jobLineCard('mb-spin', 'spin around', { correct_slot: 1 }),
        jobLineCard('mb-bow', 'take a bow', { correct_slot: 2 }),
        kwCard('mb-do', 'do show', { correct_slot: 3 }),
      ],
    }),
    // Challenge: jobs mixed with plain lines.
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Read every line.', 'Count carefully.'],
      prompt:
        'Raven has two tricky ones. Some lines are inside a job, and some are not. Count carefully!',
      rounds: [
        {
          round_audio: 'Tricky one! Job show: spin around. Then do show. Then a plain line: spin around. How many times does Nova spin?',
          correct_audio: 'Yes! One spin from the job, and one spin from the plain line. 2 spins! Sneaky!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: a spin can come from the job, or from a plain line. Count both kinds.',
          shown_steps: [miniCard('mc1-prog', 'the spin program', ['job show:', '  spin around', 'do show', 'spin around'])],
          choices: [numChoice('mc1-1', 1), numChoice('mc1-3', 3), numChoice('mc1-2', 2, true)],
        },
        {
          round_audio: 'Tricky two! Job hop: move up, move right. Then do hop, do hop. How many moves does Nova make in all?',
          correct_audio: 'Yes! Each hop is 2 moves, and Nova hops 2 times. 2 plus 2 is 4 moves!',
          try_again_audio: 'Wow, this one is tricky! Nova beeps: how many moves are inside one hop? How many times does the hop run?',
          shown_steps: [miniCard('mc2-prog', 'the hop program', ['job hop:', '  move up', '  move right', 'do hop', 'do hop'])],
          choices: [numChoice('mc2-4', 4, true), numChoice('mc2-2', 2), numChoice('mc2-5', 5)],
        },
      ],
    }),
    h1({
      text: 'You named a job!',
      accent: 'AMBER',
      audio:
        'Code Crew, you named your very first job! You learned that the job line gives a name, the tucked lines belong to it, and nothing runs until a do line says the name. Tomorrow Rocket wants to do a job again and again. Blast off!',
    }),
    body({
      paragraphs: [
        'A job is lines with a name.',
        'Naming it does not run it.',
        'A do line runs the job.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a job is a group of lines with a name. Naming it does not run it. A do line runs the whole job. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: do it again. Reusing a job saves lines.
// ---------------------------------------------------------------------------
const LONG_TUE = ['spin around', 'wiggle wings', 'take a bow', 'spin around', 'wiggle wings', 'take a bow', 'spin around', 'wiggle wings', 'take a bow'];
const JOB_TUE = ['job show:', '  spin around', '  wiggle wings', '  take a bow', 'do show', 'do show', 'do show'];
const HOP_TUE = ['job hop:', '  move up', '  move right', 'do hop', 'do hop', 'do hop', 'do hop'];

const tuesday = day({
  week: 7,
  label: 'Tuesday',
  title: 'Do it again',
  minutes: 15,
  blocks: [
    h1({
      text: 'Do it again!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here. I wrote a test flight where the ship does a little show three times, and my program got SO long. My fingers are tired! I bet a job can fix that. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket wants a test ship to do a show.',
        'Spin, wiggle, and bow, three times in a row.',
        'His program gets very long.',
        'The same three lines are written again and again.',
        'Nova beeps. Make it a job!',
      ],
      audio:
        'Rocket wants a test ship to do a little show. Spin, wiggle, and bow, three times in a row. His program gets very long. The same three lines are written again and again. Nova beeps. Make it a job!',
    }),
    // Warm-up: review Monday (naming a job does not run it; do runs it).
    pickNext({
      title: 'Warm-up: job or do?',
      instructions: ['Look for the do line.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you learned that a job runs only when a do line says its name. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Job hello: flash lights, beep 2 times. Then land. Does Nova flash the lights?',
          correct_audio: 'Yes! There is no do hello, so the job never runs. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: naming a job is not doing it. Is there a do line?',
          shown_steps: [miniCard('tw1-prog', 'a job, then land', ['job hello:', '  flash lights', '  beep 2 times', 'land'])],
          choices: [tfChoice('tw1-yes', 'yes'), tfChoice('tw1-no', 'no', true)],
        },
        {
          round_audio: 'Warm-up round two. Job hello: flash lights. Then do hello, do hello. How many times does Nova flash?',
          correct_audio: 'Yes! Two do lines, two flashes. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: every do line runs the job one time. Count them.',
          shown_steps: [miniCard('tw2-prog', 'the hello program', ['job hello:', '  flash lights', 'do hello', 'do hello'])],
          choices: [numChoice('tw2-1', 1), numChoice('tw2-2', 2, true), numChoice('tw2-4', 4)],
        },
      ],
    }),
    h2({
      text: 'The long way',
      image: art(codeScene(LONG_TUE, { label: 'The long way: spin around, wiggle wings, take a bow, written three times, nine lines' }), 'illustration'),
      image_alt: 'The long way: the same three lines written three times, nine lines',
      audio:
        'Here is Rocket’s long program. Spin around, wiggle wings, take a bow. Spin around, wiggle wings, take a bow. Spin around, wiggle wings, take a bow. Nine lines! Raven yawns. That is a lot of writing for the same three lines.',
    }),
    body({
      paragraphs: [
        'Nine lines!',
        'The same three lines, three times.',
        'So much writing!',
      ],
      audio:
        'Nine lines! The same three lines, written three times. So much writing!',
    }),
    h2({
      text: 'The job way',
      image: art(codeScene(JOB_TUE, { label: 'The job way: job show with three lines inside, then do show three times, seven lines' }), 'illustration'),
      image_alt: 'The job way: a show job with three lines, then do show three times',
      audio:
        'Now the job way. Write the three lines once, inside a job named show. Then write do show, do show, do show. Count the lines: one job line, three lines inside, three do lines. Seven lines! And Nova does the very same show.',
    }),
    body({
      paragraphs: [
        'Write the three lines once.',
        'Then do show three times.',
        'Just 7 lines!',
      ],
      audio:
        'Write the three lines only once, inside the job. Then do show three times. Just 7 lines, and the very same show!',
    }),
    code({
      lines: JOB_TUE,
      audio:
        'Read the job way with me. Job show. Spin around. Wiggle wings. Take a bow. Do show. Do show. Do show. Each do show runs all three lines inside the job. So Nova spins, wiggles, and bows, three times in a row.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven does the math on her wrist computer. What do you notice? The long way has 9 lines. The job way has 7 lines. 9 take away 7 is 2, so the job saves 2 lines. And if Rocket wanted the show 4 times, the long way would need 12 lines, but the job way would need only 8. The more you reuse a job, the more lines it saves!',
    }),
    body({
      paragraphs: [
        'The long way: 9 lines.',
        'The job way: 7 lines.',
        'The job saves 2 lines!',
      ],
      audio:
        'The long way has 9 lines. The job way has 7 lines. The job saves 2 lines, and the more you reuse it, the more it saves!',
    }),
    pickNext({
      title: 'Count and compare',
      instructions: ['Read the job program.', 'Count, then tap.'],
      prompt:
        'Your turn! Read each job program. Count carefully, then tap your answer.',
      rounds: [
        {
          round_audio: 'Round one. Here is the job way for the show. How many times does Nova take a bow?',
          correct_audio: 'Yes! Three do lines, so the show runs 3 times, and Nova bows 3 times!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? The bow is inside the job. How many times does the job run?',
          shown_steps: [miniCard('tp1-prog', 'the show program', JOB_TUE)],
          choices: [numChoice('tp1-1', 1), numChoice('tp1-3', 3, true), numChoice('tp1-7', 7)],
        },
        {
          round_audio: 'Round two. Job hop has 2 lines inside, and the program does hop 4 times. Without a job, how many lines would the long way need?',
          correct_audio: 'Yes! 2 lines, 4 times. 2 plus 2 plus 2 plus 2 is 8 lines the long way!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the long way writes the 2 hop lines every time. Add 2 for each do line.',
          shown_steps: [miniCard('tp2-prog', 'the hop program', HOP_TUE)],
          choices: [numChoice('tp2-8', 8, true), numChoice('tp2-7', 7), numChoice('tp2-2', 2)],
        },
        {
          round_audio: 'Round three. The long way for the hops has 8 lines. The job way has 7 lines. How many lines does the job save?',
          correct_audio: 'Yes! 8 take away 7 is 1. The job saves 1 line. Every saved line counts!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: find how many more lines the long way has.',
          shown_steps: [miniCard('tp3-prog', 'the hop program', HOP_TUE)],
          choices: [numChoice('tp3-8', 8), numChoice('tp3-2', 2), numChoice('tp3-1', 1, true)],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build the job way!',
        'Clap, then flash, inside the job.',
        'Then do the cheer two times.',
      ],
      audio:
        'Build the job way! Make a job named cheer with two lines inside: clap wings, then flash lights. Then do the cheer two times. The two do cards are twins, so either one can go in either do spot.',
    }),
    pickSequence({
      title: 'Build the cheer job',
      instructions: ['Name the job, fill it, then do it.', 'Do the cheer two times.'],
      prompt:
        'Builder time! Five lines. The job line, then clap wings and flash lights inside it, then do cheer two times.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The job and its tucked lines come first. The do lines come after.',
      correct:
        'You built it! Nova claps and flashes, then claps and flashes again. Two cheers, and you only wrote the cheer once!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        kwCard('tb-job', 'job cheer:', { correct_slot: 0 }),
        jobLineCard('tb-clap', 'clap wings', { correct_slot: 1 }),
        jobLineCard('tb-flash', 'flash lights', { correct_slot: 2 }),
        kwCard('tb-do1', 'do cheer', { acceptable_slots: [3, 4] }),
        kwCard('tb-do2', 'do cheer', { acceptable_slots: [3, 4] }),
      ],
    }),
    // Challenge: true or false about the show program.
    table({
      audio:
        'Show program check! Look at the job way for the show again: job show, with spin around, wiggle wings, and take a bow inside, then do show three times. Is each sentence true? Tap T for true or F for false.',
      headers: ['about the show program', 'true?'],
      rows: [
        ['the job has 3 lines inside', '____'],
        ['do show runs just 1 line', '____'],
        ['the program has 7 lines', '____'],
        ['Nova takes 2 bows', '____'],
      ],
      answers: [
        ['the job has 3 lines inside', 'T'],
        ['do show runs just 1 line', 'F'],
        ['the program has 7 lines', 'T'],
        ['Nova takes 2 bows', 'F'],
      ],
      hint: 'Each do line runs every line in the job.',
    }),
    h1({
      text: 'Reuse saves lines!',
      accent: 'AMBER',
      audio:
        'Code Crew, you made Rocket’s long program short! Write the lines once in a job, then do the job again and again. Rocket’s tired fingers say thank you. Tomorrow we follow Nova as she jumps to a job and back. Blast off!',
    }),
    body({
      paragraphs: [
        'Write the lines once in a job.',
        'Do the job again and again.',
        'Reuse saves lines!',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: write the lines once in a job, then do the job again and again. Reuse saves lines! See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: follow Nova from the do line up to the job and back (run order).
// ---------------------------------------------------------------------------
const PROGRAM_WED = ['job hello:', '  wiggle wings', '  flash lights', 'move right', 'do hello', 'land'];
const BUILD_WED = ['job cheer:', '  clap wings', '  beep 2 times', 'spin around', 'do cheer', 'take a bow'];

const wednesday = day({
  week: 7,
  label: 'Wednesday',
  title: 'Jump to the job and back',
  minutes: 15,
  blocks: [
    h1({
      text: 'Jump to the job!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a puzzle! The job is written at the top of the program. But Nova does not run it first. So when DOES it run? Today we follow Nova, line by line, and find out. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven follows Nova with her finger on the page.',
        'At a do line, Nova jumps up to the job.',
        'She runs every line inside it.',
        'Then she jumps back down.',
        'Raven draws arrows to show the path.',
      ],
      audio:
        'Raven follows Nova with her finger on the page. At a do line, Nova jumps up to the job. She runs every line inside it. Then she jumps back down to the next line. Raven draws arrows to show the path.',
    }),
    // Warm-up: review Tuesday (reuse saves lines).
    pickNext({
      title: 'Warm-up: reuse',
      instructions: ['Read the job program.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you learned that reusing a job saves lines. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Job hop: move up, move right. Then do hop, do hop. How many lines are inside the hop job?',
          correct_audio: 'Yes! Two lines are tucked inside: move up and move right. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count only the tucked-in lines under the job line.',
          shown_steps: [miniCard('ww1-prog', 'the hop program', ['job hop:', '  move up', '  move right', 'do hop', 'do hop'])],
          choices: [numChoice('ww1-5', 5), numChoice('ww1-2', 2, true), numChoice('ww1-4', 4)],
        },
        {
          round_audio: 'Warm-up round two. The long show program has 9 lines. The job way has 7 lines. How many lines does the job save?',
          correct_audio: 'Yes! 9 take away 7 is 2. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: how many more lines does the long way have?',
          shown_steps: [miniCard('ww2-prog', 'the show program', JOB_TUE)],
          choices: [numChoice('ww2-2', 2, true), numChoice('ww2-7', 7), numChoice('ww2-9', 9)],
        },
      ],
    }),
    h2({
      text: 'Follow the arrows',
      image: art(codeScene(PROGRAM_WED, { label: 'An arrow jumps from do hello on line 5 up to the hello job on line 1', jumps: [[4, 0]] }), 'illustration'),
      image_alt: 'An arrow jumps from the do line up to the job',
      audio:
        'Follow the arrow. Nova reads the job line and remembers the name hello, but skips over the tucked lines for now. Line four: move right. Line five: do hello. Zoom! Nova jumps up to the job: wiggle wings, flash lights. Then Nova jumps back down to line six: land.',
    }),
    body({
      paragraphs: [
        'At do hello, Nova jumps up to the job.',
        'She runs the lines inside.',
        'Then she comes back down.',
      ],
      audio:
        'At do hello, Nova jumps up to the job. She runs the lines inside it. Then she comes back down to the line after do hello.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Read it with me. Job hello. Wiggle wings. Flash lights. Move right. Do hello. Land. Now say what Nova DOES, in order. Move right. Wiggle wings. Flash lights. Land.',
    }),
    h2({
      text: 'Nova keeps a run log',
      image: art(programScene(['move right', 'wiggle wings', 'flash lights', 'land'], { label: 'The run log: move right, wiggle wings, flash lights, land' }), 'illustration'),
      image_alt: 'The run log: move right, wiggle wings, flash lights, land',
      audio:
        'Nova projects a run log. It lists what Nova did, in the order she did it. Move right came first, even though the job is written above it. Then the job: wiggle wings, flash lights. Then land.',
    }),
    body({
      paragraphs: [
        'First: move right.',
        'Next, the job: wiggle, then flash.',
        'Last: land.',
      ],
      audio:
        'First, move right. Next, the job runs: wiggle, then flash. Last, land.',
    }),
    body({
      paragraphs: [
        'Now you make a run log.',
        'Read the cheer program.',
        'Put what Nova does in order.',
      ],
      audio:
        'Now you make a run log. Read the cheer program in the picture. Then put what Nova does in order, first to last. Watch for the jump!',
    }),
    pickSequence({
      title: 'Make the run log',
      instructions: ['Read the cheer program.', 'Put what Nova does in order.'],
      prompt:
        'Builder time! Read the cheer program. Put the four things Nova does in the order she does them. Remember: the job waits until its do line.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The job is written first, but does it run first?',
      correct:
        'You made the run log! Spin around, then do cheer jumps to the job: clap wings, beep 2 times. Then back down to take a bow. Perfect tracking!',
      scene: art(codeScene(BUILD_WED, { label: 'The cheer program: job cheer, clap wings, beep 2 times, spin around, do cheer, take a bow' }), 'illustration'),
      slot_labels: ['first', 'second', 'third', 'last'],
      cards: [
        plainCard('wb-spin', 'spin around', { correct_slot: 0 }),
        plainCard('wb-clap', 'clap wings', { correct_slot: 1 }),
        plainCard('wb-beep', 'beep 2 times', { correct_slot: 2 }),
        plainCard('wb-bow', 'take a bow', { correct_slot: 3 }),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks at her arrows. What do you notice? The crew writes jobs at the top of a program, so they are ready. But a job does not run where it is written. It runs where the do line is. The do line decides WHEN the job runs.',
    }),
    body({
      paragraphs: [
        'Jobs are written at the top.',
        'They run where the do line is.',
        'The do line decides when.',
      ],
      audio:
        'Jobs are written at the top. But they run where the do line is. The do line decides when the job runs.',
    }),
    pickNext({
      title: 'What comes first?',
      instructions: ['Follow Nova line by line.', 'Tap the answer.'],
      prompt:
        'Your turn! Follow Nova through each program. Jump to the job only at the do line. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Job spin: spin around, take a bow. Then flash lights. Then do spin. What does Nova do first?',
          correct_audio: 'Yes! The job waits, so flash lights runs first. Then the spin job runs. Great tracking!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Does the job run where it is written?',
          shown_steps: [miniCard('wp1-prog', 'the spin program', ['job spin:', '  spin around', '  take a bow', 'flash lights', 'do spin'])],
          choices: [actChoice('wp1-spin', 'spin around'), actChoice('wp1-flash', 'flash lights', true), actChoice('wp1-bow', 'take a bow')],
        },
        {
          round_audio: 'Round two. The same program. What does Nova do LAST?',
          correct_audio: 'Yes! Do spin is the last line, and the last line inside the job is take a bow. So Nova bows last!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the last line is do spin. What is the last line inside that job?',
          shown_steps: [miniCard('wp2-prog', 'the spin program', ['job spin:', '  spin around', '  take a bow', 'flash lights', 'do spin'])],
          choices: [actChoice('wp2-bow', 'take a bow', true), actChoice('wp2-flash', 'flash lights'), actChoice('wp2-spin', 'spin around')],
        },
        {
          round_audio: 'Round three, two jobs! Job up: move up. Job show: spin around. Then do show. Then do up. What does Nova do first?',
          correct_audio: 'Yes! Do show comes before do up, so Nova spins first. The do lines decide the order!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: skip past the jobs. Which do line comes first?',
          shown_steps: [miniCard('wp3-prog', 'the two job program', ['job up:', '  move up', 'job show:', '  spin around', 'do show', 'do up'])],
          choices: [actChoice('wp3-up', 'move up'), actChoice('wp3-spin', 'spin around', true)],
        },
      ],
    }),
    // Challenge: counting across jobs and plain lines.
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Follow every jump.', 'Count carefully.'],
      prompt:
        'Raven has two tricky counting puzzles. Follow every jump to the job, and count carefully!',
      rounds: [
        {
          round_audio: 'Tricky one! Job show: spin around. Then do show, spin around, do show. How many times does Nova spin?',
          correct_audio: 'Yes! Two spins from the two do lines, and one plain spin in the middle. 3 spins! Dizzy detective!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: count the do lines, then look for a plain spin line too.',
          shown_steps: [miniCard('wc1-prog', 'the spin program', ['job show:', '  spin around', 'do show', 'spin around', 'do show'])],
          choices: [numChoice('wc1-2', 2), numChoice('wc1-3', 3, true), numChoice('wc1-1', 1)],
        },
        {
          round_audio: 'Tricky two! Job beep: beep 2 times. Then do beep, do beep, do beep. How many beeps in all?',
          correct_audio: 'Yes! 2 beeps each time, 3 times. 2 plus 2 plus 2 is 6 beeps! Beep beep hooray!',
          try_again_audio: 'Wow, this one is tricky! Nova beeps: how many beeps does one job make? How many times does it run?',
          shown_steps: [miniCard('wc2-prog', 'the beep program', ['job beep:', '  beep 2 times', 'do beep', 'do beep', 'do beep'])],
          choices: [numChoice('wc2-3', 3), numChoice('wc2-5', 5), numChoice('wc2-6', 6, true)],
        },
      ],
    }),
    h1({
      text: 'Jump and back, done!',
      accent: 'AMBER',
      audio:
        'Code Crew, you followed Nova up to the job and back down again! You made a run log, and you know the do line decides when a job runs. Tomorrow a check gets to pick a whole job. Blast off!',
    }),
    body({
      paragraphs: [
        'At a do line, Nova jumps to the job.',
        'Then she comes back down.',
        'The do line decides when.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: at a do line, Nova jumps up to the job, runs it, and comes back down. The do line decides when the job runs. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: a check picks a whole job (then do landing / otherwise do
// patrol), and good job names. Raven asks her auto-pilot question.
// ---------------------------------------------------------------------------
const PROGRAM_THU = ['job landing:', '  flash lights', '  land', 'job patrol:', '  move right', '  move right', 'if fuel under 2', 'then do landing', 'otherwise do patrol'];
const checkCards = (id) => progCards(id, ['if fuel under 2', 'then do landing', 'otherwise do patrol']);
const bothJobs = (id) => ({ id, label: 'both jobs', is_correct: false, image: art(MINI(['then do landing', 'otherwise do patrol']), 'card') });

const thursday = day({
  week: 7,
  label: 'Thursday',
  title: 'A check picks a job',
  minutes: 15,
  blocks: [
    h1({
      text: 'Jobs meet checks!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and I have a BIG idea! Last week a check picked one line. What if a check could pick a whole job? One line could start a landing, or a patrol. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a big idea for the test ship.',
        'What if a check could pick a whole job?',
        'Low fuel could run a landing job.',
        'Plenty of fuel could run a patrol job.',
        'Raven says, let us read it slowly.',
      ],
      audio:
        'Rocket has a big idea for the test ship. What if a check could pick a whole job? Low fuel could run a landing job. Plenty of fuel could run a patrol job. Raven says, let us read it slowly.',
    }),
    // Warm-up: review Wednesday (run order: jump to the job and back).
    pickNext({
      title: 'Warm-up: jump and back',
      instructions: ['Follow Nova line by line.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you followed Nova to the job and back. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Job cheer: clap wings. Then move up. Then do cheer. What does Nova do first?',
          correct_audio: 'Yes! The job waits for its do line, so Nova moves up first. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: does a job run where it is written, or where its do line is?',
          shown_steps: [miniCard('hw1-prog', 'the cheer program', ['job cheer:', '  clap wings', 'move up', 'do cheer'])],
          choices: [actChoice('hw1-clap', 'clap wings'), actChoice('hw1-up', 'move up', true)],
        },
        {
          round_audio: 'Warm-up round two. The same program. What does Nova do last?',
          correct_audio: 'Yes! Do cheer is last, so the clap comes last. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: the last line is do cheer. What is inside that job?',
          shown_steps: [miniCard('hw2-prog', 'the cheer program', ['job cheer:', '  clap wings', 'move up', 'do cheer'])],
          choices: [actChoice('hw2-up', 'move up'), actChoice('hw2-clap', 'clap wings', true)],
        },
      ],
    }),
    h2({
      text: 'A check that picks a job',
      image: art(codeScene(PROGRAM_THU, { label: 'Nine lines: a landing job, a patrol job, and a fuel check that picks one of them' }), 'illustration'),
      image_alt: 'Nine lines: a landing job, a patrol job, and a fuel check',
      audio:
        'Here is Rocket’s program. Nine lines! At the top, two jobs. The landing job: flash lights, land. The patrol job: move right, move right. At the bottom, a fuel check. If fuel under 2, then do landing. Otherwise do patrol.',
    }),
    body({
      paragraphs: [
        'then do landing runs a whole job.',
        'otherwise do patrol runs the other one.',
        'Still, only one path runs!',
      ],
      audio:
        'Then do landing runs the whole landing job. Otherwise do patrol runs the whole patrol job. And still, only one path runs!',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Read all nine lines with me. Job landing. Flash lights. Land. Job patrol. Move right. Move right. If fuel under 2. Then do landing. Otherwise do patrol. The jobs wait at the top. The check at the bottom decides which job wakes up.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven reads it slowly, just like she said. What do you notice? The two jobs at the top do nothing on their own. They are just names, waiting. The check at the bottom picks ONE of them. Low fuel wakes up landing. Plenty of fuel wakes up patrol. The other job keeps sleeping.',
    }),
    body({
      paragraphs: [
        'The jobs at the top just wait.',
        'The check picks which job wakes up.',
        'The other job keeps sleeping.',
      ],
      audio:
        'The jobs at the top just wait. The check picks which job wakes up. The other job keeps sleeping.',
    }),
    pickNext({
      title: 'Which job runs?',
      instructions: ['Peek in the fuel box.', 'Tap the job that runs.'],
      prompt:
        'Your turn! Peek in the fuel box and answer the check. Then tap the job that runs.',
      rounds: [
        {
          round_audio: 'Round one. The fuel box holds 1. If fuel under 2, then do landing. Otherwise do patrol. Which job runs?',
          correct_audio: 'Yes! 1 is under 2, so the check is true, and the landing job runs. Flash, land!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Is 1 less than 2?',
          shown_steps: [boxCard('hp1-box', 'fuel', 1), ...checkCards('hp1')],
          choices: [jobChoice('hp1-land', 'landing', true), jobChoice('hp1-patrol', 'patrol'), bothJobs('hp1-both')],
        },
        {
          round_audio: 'Round two. The fuel box holds 5. Same check. Which job runs?',
          correct_audio: 'Yes! 5 is not under 2, so the otherwise path runs the patrol job. Move right, move right!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: is 5 less than 2? A false check takes the otherwise path.',
          shown_steps: [boxCard('hp2-box', 'fuel', 5), ...checkCards('hp2')],
          choices: [jobChoice('hp2-land', 'landing'), jobChoice('hp2-patrol', 'patrol', true), bothJobs('hp2-both')],
        },
        {
          round_audio: 'Round three, on the edge! The fuel box holds 2. Same check. Which job runs?',
          correct_audio: 'Yes! 2 is not under 2, so the check is false. The patrol job runs. Edge detective!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: remember Wednesday of last week. Is 2 less than 2?',
          shown_steps: [boxCard('hp3-box', 'fuel', 2), ...checkCards('hp3')],
          choices: [bothJobs('hp3-both'), jobChoice('hp3-land', 'landing'), jobChoice('hp3-patrol', 'patrol', true)],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a cheer check.',
        'When count is 3, do the cheer.',
        'Otherwise, Nova says no.',
      ],
      audio:
        'Build a cheer check! First write a job named cheer, with clap wings inside. Then a check: if count is 3, then do cheer. Otherwise, Nova says no. The count box is already filled for you.',
    }),
    pickSequence({
      title: 'Build the cheer check',
      instructions: ['The job goes at the top.', 'Then the check and its paths.'],
      prompt:
        'Builder time! Five lines. The cheer job and its tucked line go at the top. Then the check, the then path, and the otherwise path.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The crew writes jobs at the top, ready to use.',
      correct:
        'You built it! The cheer job waits at the top. If count is 3, then do cheer runs it, and Nova claps. Otherwise Nova says no. A check that picks a job!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4', 'line 5'],
      cards: [
        kwCard('hb-job', 'job cheer:', { correct_slot: 0 }),
        jobLineCard('hb-clap', 'clap wings', { correct_slot: 1 }),
        kwCard('hb-if', 'if count is 3', { correct_slot: 2 }),
        kwCard('hb-then', 'then do cheer', { correct_slot: 3 }),
        kwCard('hb-other', 'otherwise say no', { correct_slot: 4 }),
      ],
    }),
    h2({
      text: 'Name it well',
      image: charArt('nova-hint'),
      image_alt: charAlt('nova-hint'),
      audio:
        'Nova beeps: here is a coder tip! A good job name tells what the job does. If a job were named thing, you would have to read every line to know what it does. But a job named landing? You know right away. Good names make programs easy to read.',
    }),
    body({
      paragraphs: [
        'A good name tells what the job does.',
        'A job named thing is hard to read.',
        'Pick names that make sense.',
      ],
      audio:
        'A good name tells what the job does. A job named thing is hard to read. Pick names that make sense.',
    }),
    // Challenge: pick the best name for each group of lines.
    pickNext({
      title: 'Pick the best name',
      instructions: ['Read the lines.', 'Tap the name that fits.'],
      prompt:
        'Raven found three jobs with no names! Read the lines in each one, then tap the name that tells what the job does.',
      rounds: [
        {
          round_audio: 'Name one. The lines are: flash lights, land. Which name fits best?',
          correct_audio: 'Yes! Flash the lights and land. That job is a landing. Great name!',
          try_again_audio: 'Great try, keep going! Nova beeps: read the last line. Where does the ship end up?',
          shown_steps: [miniCard('hc1-prog', 'lines with no name', ['flash lights', 'land'])],
          choices: [jobChoice('hc1-show', 'show'), jobChoice('hc1-land', 'landing', true), jobChoice('hc1-take', 'takeoff')],
        },
        {
          round_audio: 'Name two. The lines are: spin around, wiggle wings, take a bow. Which name fits best?',
          correct_audio: 'Yes! Spinning, wiggling, and bowing is a little show. Take a bow, coder!',
          try_again_audio: 'Good try! Nova beeps: none of these lines fly anywhere. What do you call a spin, a wiggle, and a bow?',
          shown_steps: [miniCard('hc2-prog', 'lines with no name', ['spin around', 'wiggle wings', 'take a bow'])],
          choices: [jobChoice('hc2-show', 'show', true), jobChoice('hc2-land', 'landing'), jobChoice('hc2-take', 'takeoff')],
        },
        {
          round_audio: 'Name three. The lines are: flash lights, move up, move up. Which name fits best?',
          correct_audio: 'Yes! Flash, then up and up and away. That is a takeoff!',
          try_again_audio: 'So close! Nova beeps: which way does the ship move in these lines?',
          shown_steps: [miniCard('hc3-prog', 'lines with no name', ['flash lights', 'move up', 'move up'])],
          choices: [jobChoice('hc3-land', 'landing'), jobChoice('hc3-show', 'show'), jobChoice('hc3-take', 'takeoff', true)],
        },
      ],
    }),
    h2({
      text: 'Raven reads the auto-pilot',
      image: art(flightScene(), 'illustration'),
      image_alt: 'A test ship flight path that drops down at the same spot',
      audio:
        'Raven looks at the auto-pilot program one more time. Now she can read it! It is full of jobs, each with a name, and do lines that run them. Raven looks at the flight map, with the same gentle drop at the same spot. She asks a question: could the drop be hiding inside one of these jobs? There is always another clue. Next week, we learn how jobs use memory boxes.',
    }),
    body({
      paragraphs: [
        'The auto-pilot is full of jobs!',
        'Each job has a name.',
        'Could the drop hide inside a job?',
      ],
      audio:
        'The auto-pilot is full of jobs, and each job has a name. Raven asks: could the drop be hiding inside a job? We will keep investigating.',
    }),
    h1({
      text: 'A check picked a job!',
      accent: 'AMBER',
      audio:
        'Code Crew, you read a nine line program with two jobs and a check! You picked which job runs, built your own cheer check, and gave jobs great names. And Raven has a new question for the auto-pilot hunt. Tomorrow you build your own jobs. Blast off!',
    }),
    body({
      paragraphs: [
        'A check can pick a whole job.',
        'Good names tell what a job does.',
        'Tomorrow: build your own jobs!',
      ],
      audio:
        'Remember: a check can pick a whole job, and good names tell what a job does. Tomorrow you build your own jobs. See you then!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free job builds (free_sequence: 5 cards, 4 slots, never
// gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FRI = ['job twirl:', '  spin around', '  flash lights', 'move right', 'do twirl', 'do twirl', 'land'];

const friday = day({
  week: 7,
  label: 'Friday',
  title: 'Build your own job',
  minutes: 15,
  blocks: [
    h1({
      text: 'Job building day!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Job building day, Code Crew! Rocket here, and today you name your own jobs and do them. Nova will fly whatever you write. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a surprise for the crew.',
        'Today you write jobs for a test ship.',
        'You pick the lines. Nova flies them.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Rocket has a surprise for the crew. Today, you write jobs for a test ship! You pick the lines, and Nova flies them. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (a check picks a job; good names).
    pickNext({
      title: 'Warm-up: checks and names',
      instructions: ['Read the cards.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday a check picked a whole job, and you gave jobs good names. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The fuel box holds 0. If fuel under 2, then do landing. Otherwise do patrol. Which job runs?',
          correct_audio: 'Yes! 0 is under 2, so the landing job runs. Time to land and refuel. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is 0 less than 2? A true check takes the then path.',
          shown_steps: [boxCard('fw1-box', 'fuel', 0), ...checkCards('fw1')],
          choices: [jobChoice('fw1-patrol', 'patrol'), jobChoice('fw1-land', 'landing', true)],
        },
        {
          round_audio: 'Warm-up round two. A job has these lines: move up, move up. Which name fits best?',
          correct_audio: 'Yes! Up and up means taking off. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: which way does the ship go? Up or down?',
          shown_steps: [miniCard('fw2-prog', 'lines with no name', ['move up', 'move up'])],
          choices: [jobChoice('fw2-take', 'takeoff', true), jobChoice('fw2-land', 'landing')],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(codeScene(EXAMPLE_FRI, { label: 'Rocket example: job twirl with spin around and flash lights, then move right, do twirl, do twirl, land' }), 'illustration'),
      image_alt: 'Rocket example program with a twirl job, seven lines',
      audio:
        'Before you build, Rocket shows you his own job program. Seven lines! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FRI,
      audio:
        'Line one: job twirl. Tucked inside: spin around, flash lights. Then move right. Then do twirl, and do twirl again. Then land. So Nova moves right, spins and flashes, spins and flashes again, and lands. Your jobs can be totally different!',
    }),
    body({
      paragraphs: [
        'Nova moves right first.',
        'Then the twirl job runs two times.',
        'Then Nova lands.',
      ],
      audio:
        'Nova moves right first. Then the twirl job runs two times: spin, flash, spin, flash. Then Nova lands.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about today’s cards? Some cards have an orange tab. Those lines like to go inside a job, right under the job line. There is a job card, and a do card that runs it. But you can put the cards in any order you like. If Nova does something funny, that is a clue!',
    }),
    body({
      paragraphs: [
        'Orange tab cards go inside a job.',
        'A do card runs the job.',
        'Any order is allowed today!',
      ],
      audio:
        'Cards with an orange tab go inside a job. A do card runs the job. But any order is allowed today. A funny flight is a clue!',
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
      title: 'Build a show job',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your program.',
      playIntro: 'Nova reads your job program from the top. Here comes your show!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-job', label: 'job show:', say: 'Job show! Nova remembers the name show for the lines tucked under it.', image: art(KEYWORD('job show:'), 'card') },
        { id: 'f-spin', label: 'spin around', say: 'Spin around! Nova twirls in a circle.', image: art(JOBLINE('spin around'), 'card') },
        { id: 'f-wiggle', label: 'wiggle wings', say: 'Wiggle wings! Nova wiggles both wings. So silly!', image: art(JOBLINE('wiggle wings'), 'card') },
        { id: 'f-do', label: 'do show', say: 'Do show! Nova jumps to the show job and runs every line inside it.', image: art(KEYWORD('do show'), 'card') },
        { id: 'f-flash', label: 'flash lights', say: 'Flash lights! Nova sparkles bright blue.', image: art(LINE('flash lights'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'You wrote a job program!',
        'Did Nova do the show you planned?',
        'Swap the cards and try again!',
      ],
      audio:
        'You wrote a real job program! Did Nova do the show you planned? If not, that is a clue. Swap your cards and try again. Flight number two is coming!',
    }),
    freeSequence({
      title: 'Build a hop job',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: job hop, move up, move right, do hop, clap wings. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-job', label: 'job hop:', say: 'Job hop! Nova remembers the name hop for the lines tucked under it.', image: art(KEYWORD('job hop:'), 'card') },
        { id: 'f2-up', label: 'move up', say: 'Move up! Nova rises one space.', image: art(JOBLINE('move up'), 'card') },
        { id: 'f2-right', label: 'move right', say: 'Move right! Nova zooms one space to the right.', image: art(JOBLINE('move right'), 'card') },
        { id: 'f2-do', label: 'do hop', say: 'Do hop! Nova jumps to the hop job and runs every line inside it.', image: art(KEYWORD('do hop'), 'card') },
        { id: 'f2-clap', label: 'clap wings', say: 'Clap wings! Nova claps her wings together. Clap clap!', image: art(LINE('clap wings'), 'card') },
      ],
    }),
    h1({
      text: 'What a job!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a job! Rocket is cheering, Raven is taking notes, and Nova is still twirling. You named jobs and did them, just like real coders write functions. Remember Raven’s question: could the drop be hiding inside an auto-pilot job? Next week we find out how jobs use boxes. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two job programs!',
        'Show someone your program.',
        'Read each line out loud.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two whole job programs! Now go show someone your program. Read each line out loud, and tell them which lines belong to the job. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). The kid writes a paper job card, and a
// grown-up does the whole job every time the kid reads a do line. No
// gradable activity; the partner box is the hand-off.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = ['job dance:', '  jump 1 time', '  clap 2 times', '  spin around', 'do dance', 'wave hello', 'do dance'];

const saturday = day({
  week: 7,
  label: 'Saturday',
  title: 'Crew Quest: a paper job card',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. All week Nova ran the jobs. Today, YOU write a job on paper, and your grown-up becomes the robot who does it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you make a real job card.',
        'You need paper and a pencil.',
        'You also need a grown-up helper.',
        'You say do dance. They do the whole job.',
      ],
      audio:
        'It is the weekend, Code Crew. Today you make a real job card. You need paper and a pencil. You also need a grown-up helper. When you say do dance, they do the whole job.',
    }),
    h2({
      text: 'Make your job card',
      image: art(jobScene('dance', ['jump 1 time', 'clap 2 times', 'spin around'], { label: 'A job card named dance with three lines: jump 1 time, clap 2 times, spin around' }), 'illustration'),
      image_alt: 'A job card named dance with three lines',
      audio:
        'Here is how to make your job card. At the top of a paper, write: job dance. Underneath, a little tucked in, write three lines: jump 1 time, clap 2 times, spin around. That is your dance job. Put it where your grown-up can see it.',
    }),
    body({
      paragraphs: [
        'Write job dance at the top.',
        'Tuck three lines under it.',
        'Jump, clap, spin!',
      ],
      audio:
        'Write job dance at the top of the paper. Tuck three lines under it: jump 1 time, clap 2 times, spin around. Jump, clap, spin!',
    }),
    h2({
      text: 'The quest program',
      image: art(codeScene(PROGRAM_SAT, { label: 'The quest program: the dance job, then do dance, wave hello, do dance' }), 'illustration'),
      image_alt: 'The quest program with a dance job and two do lines',
      audio:
        'Here is the quest program. Seven lines. The dance job at the top: jump 1 time, clap 2 times, spin around. Then: do dance. Wave hello. Do dance.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Read the program out loud to your grown-up, one line at a time. When you read job dance, they just listen. The dance does not happen yet! When you read do dance, they point at the job card and do the whole dance. Then wave hello. Then do dance one more time.',
    }),
    body({
      paragraphs: [
        'Read one line at a time.',
        'At do dance, they do the whole job.',
        'Then they come back for the next line.',
      ],
      audio:
        'Read one line at a time. At do dance, your grown-up does the whole job. Then they come back for the next line, just like Nova.',
    }),
    h2({
      text: 'Raven says: look closely',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. Watch very closely. When you read job dance, did your robot wait? When you read do dance, did they do all three lines, in order? Count the claps: exactly 2 each time. Robots only do what is written!',
    }),
    body({
      paragraphs: [
        'Did they wait at job dance?',
        'Did they do all three lines?',
        'Count every clap together!',
      ],
      audio:
        'Did they wait at job dance? Did they do all three lines in order? Count every clap together. How many claps in the whole program? Two dances, two claps each. That is 4 claps!',
    }),
    h2({
      text: 'Level up: a second job',
      audio:
        'Want to level up your quest? Make a second job card! Name it well, so the name tells what the job does. Maybe job stretch, with reach up high and touch your toes. Then write a program that does both jobs. Which job goes first? You decide!',
    }),
    body({
      paragraphs: [
        'Make a second job card.',
        'Give it a name that fits.',
      ],
      audio:
        'Make a second job card and give it a name that fits. Then write a program that does both jobs. You are the job designer!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Write a job card with a grown-up.',
        'Read the program one line at a time.',
        'At do dance, they do the whole job.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Write a job card, read the program one line at a time, and watch your grown-up do the whole job at every do line. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your paper, your pencil, and your grown-up robot. Nova says: a job waits until its do line!',
    }),
    body({
      paragraphs: [
        'Name the job. Do the job.',
        'Dance, dance, dance!',
        'Have fun this weekend!',
      ],
      audio:
        'Name the job, then do the job. Dance, dance, dance! Have fun this weekend, Code Crew. On Monday, our jobs start using memory boxes, and the auto-pilot hunt continues!',
    }),
  ],
});

export const week07 = week({
  num: 7,
  title: 'Name a Job',
  subtitle: 'A job is lines with a name',
  concept:
    'A job (a function) is a group of lines with a name. The job line gives the name and the lines tucked under it belong to the job. A do line runs every line in the job, and doing a job again reuses its lines, which saves writing.',
  // 1A-AP-10: develop programs with sequences to express ideas (the builds,
  // the run log, and Friday's free job programs).
  // 1A-AP-11: decompose the steps needed to solve a problem into a precise
  // sequence of instructions (grouping steps into named jobs such as
  // landing and patrol, and naming a group of lines by what it does).
  csta: ['1A-AP-10', '1A-AP-11'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line and card is read by the kid). 2.OA.B.2: add and subtract within 20
  // mentally (lines saved, 9 take away 7; beeps and moves, 2 plus 2 plus 2).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'job', def: 'A group of lines with a name.' },
    { term: 'function', def: 'The coder word for a job.' },
    { term: 'do', def: 'Run every line in a job.' },
    { term: 'reuse', def: 'Do the same job again instead of writing it again.' },
  ],
  print_note:
    'Print this week so your coder can draw an arrow from each do line up to its job and back.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
