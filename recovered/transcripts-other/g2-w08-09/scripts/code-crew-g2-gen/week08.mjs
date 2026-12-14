// Week 8: "Jobs That Use Boxes". Last week the crew named a job (`job
// takeoff:`) and ran it with a do line (`do takeoff`). This week a job reaches
// into the memory boxes: it can PEEK in a box (`fly up height` inside the job
// flies whatever the box holds), and it can CHANGE a box (`change height by 1`
// inside the job). The rule of the week: set the box, then do the job.
//
// Day arc: Mon a job peeks in a box, Tue a job changes a box (logbook), Wed
// set the box first (order, and re-setting between two runs of one job), Thu
// which job moved the box? (a job logbook) and the mystery clue, Fri two free
// builds, Sat an offline Crew Quest with a paper job card and a memory box.
//
// Mystery (PLAN.md): Thursday lands the Week 8 clue. Nova replays a test
// flight with the running job lit up, and the drop happens while the job
// named `check height` is lit. The WHY (the check reads the wrong box) is the
// Week 11 reveal and never appears or is hinted here: no program this week
// checks the steps box, and no line reads `lower height by 2`.
//
// Layout convention (integrator ruling, as G1): a line ending in a colon runs
// the lines under it until a `stop` line or the end of that program or card
// set. A job's definition is ALWAYS shown as its own card set (a violet job
// card, or a job folder illustration), separate from the flight program that
// calls it with `do name`. Flight programs never contain `job` lines.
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
  LINE, KEYWORD, programScene, day, week,
  BOX, SAY, FLY, boxScene, traceScene,
} from './blocks.mjs';
import { PROG, JOBCARD, JOBLINE, JOBTAG, TIMES, jobScene, jobsScene, jobLogScene, jobReplayScene } from './art-w08.mjs';

// ---------------------------------------------------------------------------
// Card helpers
// ---------------------------------------------------------------------------
const isKeyword = (l) => /^(repeat|if|then|otherwise|stop)\b/.test(l);
const isJobLine = (l) => /^(job|do)\b/.test(l);
// One program line as a card (job lines violet, checks and loops warm).
const lineArt = (text, num) => (isJobLine(text) ? JOBLINE(text, num) : isKeyword(text) ? KEYWORD(text, num) : LINE(text, num));
// A job definition as its own card (the job's card set).
const jobCard = (id, name, lines) => ({ id, label: `the ${name} job`, image: art(JOBCARD(name, lines), 'card') });
// The flight program that calls the job, on its own card.
const progCard = (id, lines, label = 'the flight program') => ({ id, label, image: art(PROG(lines), 'card') });
// Choice cards. Exactly one per round passes correct: true.
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const flyChoice = (id, n, correct = false) => ({
  id, label: n === 0 ? 'stay still' : `${n} ${n === 1 ? 'space' : 'spaces'}`, is_correct: correct, image: art(FLY(n), 'card'),
});
const lineChoice = (id, text, correct = false) => ({
  id, label: text, is_correct: correct, image: art(lineArt(text), 'card'),
});
const jobChoice = (id, name, correct = false) => ({
  id, label: name, is_correct: correct, image: art(JOBTAG(name), 'card'),
});
const timesChoice = (id, n, correct = false) => ({
  id, label: `${n} ${n === 1 ? 'time' : 'times'}`, is_correct: correct, image: art(TIMES(n, n === 1 ? 'time' : 'times'), 'card'),
});
const seqCard = (id, text, slot) => ({
  id, label: text, image: art(lineArt(text), 'card'),
  ...(Array.isArray(slot) ? { acceptable_slots: slot } : { correct_slot: slot }),
});

// The jobs of the week (each one is its own card set).
const CLIMB = ['fly up height']; // Mon, Wed, Fri: climb peeks in the box
const CLIMB_GROW = ['change height by 1', 'fly up height']; // Tue: climb changes, then peeks
const GROW1 = ['change height by 1'];
const GROW2 = ['change height by 2'];
const HOP = ['fly up height', 'land'];
const TAKEOFF = ['flash lights', 'move right'];

// ---------------------------------------------------------------------------
// Monday: a job can PEEK in a box.
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set height to 3', 'do climb', 'flash lights', 'land'];

const monday = day({
  week: 8,
  label: 'Monday',
  title: 'A job can peek in a box',
  minutes: 15,
  blocks: [
    h1({
      text: 'Jobs meet memory boxes!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome to week eight, Code Crew! Rocket here, and I have an idea! Last week you learned to name a job. This week, jobs get a super power: they can use the memory boxes. Raven is ready to investigate, and Nova is ready to fly. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Last week the crew learned to name a job.',
        'A job is a group of lines with a name.',
        'Today Rocket has a new question.',
        'Can a job use a memory box?',
        'Raven thinks the auto-pilot jobs use boxes.',
        'Nova is ready to test it.',
      ],
      audio:
        'Last week the crew learned to name a job. A job is a group of lines with a name. Today Rocket has a new question. Can a job use a memory box? Raven thinks the auto-pilot jobs use boxes, too. Nova is ready to test it.',
    }),
    // Warm-up: review Week 7 (a job line names a job, a do line runs it).
    pickNext({
      title: 'Warm-up: name a job',
      instructions: ['Read the job card and the program.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Last week you learned that a job line names a job, and a do line runs it. Three quick rounds to wake up your job power.',
      rounds: [
        {
          round_audio: 'Round one. Here is the takeoff job. Which line makes Nova run the takeoff job?',
          correct_audio: 'Yes! Do takeoff runs the job. The job line only gives the job its name.',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? One line names the job. Another line runs it. Look for the running word.',
          shown_steps: [jobCard('mw1-job', 'takeoff', TAKEOFF)],
          choices: [
            lineChoice('mw1-jobline', 'job takeoff:'),
            lineChoice('mw1-do', 'do takeoff', true),
            lineChoice('mw1-flash', 'flash lights'),
          ],
        },
        {
          round_audio: 'Round two. The takeoff job flashes the lights. The flight program says do takeoff, do takeoff, land. How many times does Nova flash?',
          correct_audio: 'Yes! Two do lines run the job two times, so Nova flashes two times. One job, used again!',
          try_again_audio: 'Good try! Nova beeps: count the do lines. Each one runs the whole job.',
          shown_steps: [jobCard('mw2-job', 'takeoff', ['flash lights']), progCard('mw2-prog', ['do takeoff', 'do takeoff', 'land'])],
          choices: [
            timesChoice('mw2-1', 1),
            timesChoice('mw2-2', 2, true),
            timesChoice('mw2-3', 3),
          ],
        },
        {
          round_audio: 'Round three, tricky! The takeoff job flashes the lights. But the flight program only says move right, land. How many times does Nova flash?',
          correct_audio: 'Yes! Zero times. With no do line, the job never runs. A job card only waits until it is called. Sharp eyes!',
          try_again_audio: 'So close! Nova beeps: here is a hint. Nova only runs a job when a do line calls it. Is there a do line?',
          shown_steps: [jobCard('mw3-job', 'takeoff', ['flash lights']), progCard('mw3-prog', ['move right', 'land'])],
          choices: [
            timesChoice('mw3-0', 0, true),
            timesChoice('mw3-1', 1),
            timesChoice('mw3-2', 2),
          ],
        },
      ],
    }),
    h2({
      text: 'A job peeks in a box',
      image: art(jobScene('climb', CLIMB), 'illustration'),
      image_alt: 'The climb job with one line inside: fly up height',
      audio:
        'Meet the climb job. It has one line: fly up height. It does not say a number. It says height, the name of a memory box. So when the climb job runs, Nova peeks in the height box and flies up that many spaces.',
    }),
    body({
      paragraphs: [
        'The climb job has one line.',
        'It says fly up height.',
        'It peeks in the height box.',
      ],
      audio:
        'The climb job has one line. It says fly up height. So it peeks in the height box to find out how high to fly.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Here is a flight program that uses the climb job. Line one: set height to 3. That fills the box. Line two: do climb. Now Nova runs the climb job, peeks in the box, finds 3, and flies up 3 spaces. Line three: flash lights. Line four: land.',
    }),
    body({
      paragraphs: [
        'Set height to 3 fills the box.',
        'Do climb runs the job.',
        'The job finds 3 and flies up 3!',
      ],
      audio:
        'Set height to 3 fills the box. Do climb runs the job. The job peeks in the box, finds 3, and Nova flies up 3 spaces!',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven taps her wrist computer. What do you notice? The climb job never says 3. It only says height. So the very same job could fly up 2, or 5, or 1. It depends on what is in the box when the job runs. Let’s investigate!',
    }),
    body({
      paragraphs: [
        'The job never says a number.',
        'It flies whatever the box holds.',
      ],
      audio:
        'The job never says a number. It flies whatever the box holds. Change the box, and the same job flies a new way.',
    }),
    pickNext({
      title: 'How high does the job fly?',
      instructions: ['Read the job card, then the program.', 'Tap how high Nova flies.'],
      prompt:
        'Your turn! Every round uses the same climb job: fly up height. Peek in the box, then tap how high Nova flies.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 2. Do climb. How many spaces does Nova fly up?',
          correct_audio: 'Yes! The box holds 2, so the climb job flies up 2 spaces. You read a job that uses a box!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? The job peeks in the height box. What did the set line put there?',
          shown_steps: [jobCard('mm1-job', 'climb', CLIMB), progCard('mm1-prog', ['set height to 2', 'do climb'])],
          choices: [
            flyChoice('mm1-1', 1),
            flyChoice('mm1-2', 2, true),
            flyChoice('mm1-3', 3),
          ],
        },
        {
          round_audio: 'Round two. The very same job. Now the program says set height to 4. Then do climb. How high does Nova fly?',
          correct_audio: 'Yes! Same job, new number. The box holds 4, so Nova flies up 4. The job follows the box!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the job did not change. Did the box change?',
          shown_steps: [jobCard('mm2-job', 'climb', CLIMB), progCard('mm2-prog', ['set height to 4', 'do climb'])],
          choices: [
            flyChoice('mm2-3', 3),
            flyChoice('mm2-2', 2),
            flyChoice('mm2-4', 4, true),
          ],
        },
        {
          round_audio: 'Round three, level up! Set height to 1. Do climb. Do climb. How many spaces does Nova fly up in all?',
          correct_audio: 'Yes! The job runs two times. Up 1, then up 1 more. 1 plus 1 is 2 spaces in all. Great adding!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count the do lines. How far does each one fly? Add them up.',
          shown_steps: [jobCard('mm3-job', 'climb', CLIMB), progCard('mm3-prog', ['set height to 1', 'do climb', 'do climb'])],
          choices: [
            flyChoice('mm3-2', 2, true),
            flyChoice('mm3-1', 1),
            flyChoice('mm3-3', 3),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now you build it.',
        'The climb job must fly up 3.',
        'Then flash the lights and land.',
      ],
      audio:
        'Now you build a flight program! The climb job is ready: fly up height. Rocket wants Nova to fly up 3 spaces, then flash the lights, then land. Coder tip: fill the box, then do the job.',
    }),
    pickSequence({
      title: 'Build the climb flight',
      instructions: ['Fly up 3, flash, then land.', 'Fill the box before the job.'],
      prompt:
        'Builder time! The picture shows the climb job. Put the four flight lines in order: fill the box with 3, do climb, flash lights, and land last.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The job peeks in the box when it runs. Is the box filled before the do line?',
      correct:
        'You built it! The set line fills the box with 3. The do line runs the climb job, and Nova flies up 3 spaces. Then a flash, and a gentle landing. Rocket is cheering!',
      scene: art(jobScene('climb', CLIMB), 'illustration'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('mb-set', 'set height to 3', 0),
        seqCard('mb-do', 'do climb', 1),
        seqCard('mb-flash', 'flash lights', 2),
        seqCard('mb-land', 'land', 3),
      ],
    }),
    h2({
      text: 'Same job, new number',
      image: art(boxScene('height', 5), 'illustration'),
      image_alt: 'A memory box named height holding the number 5',
      audio:
        'Here is the height box holding 5. If a do climb line ran right now, the climb job would peek in, find 5, and fly up 5. Nova keeps the job ready. Every time a do line calls it, Nova peeks in the box right then.',
    }),
    // Challenge: will Nova fly up 3? (includes empty-box and wrong-box traps)
    table({
      audio:
        'Tricky ones! Every program uses the same climb job: fly up height. Will Nova fly up 3? Tap T for true or F for false. Watch out: one program runs the job before the box is filled, and one fills a different box.',
      headers: ['flight program', 'flies up 3?'],
      rows: [
        ['set height to 3, do climb', '____'],
        ['set height to 5, do climb', '____'],
        ['do climb, set height to 3', '____'],
        ['set speed to 3, do climb', '____'],
      ],
      answers: [
        ['set height to 3, do climb', 'T'],
        ['set height to 5, do climb', 'F'],
        ['do climb, set height to 3', 'F'],
        ['set speed to 3, do climb', 'F'],
      ],
      hint: 'The climb job peeks in the height box.',
    }),
    h1({
      text: 'Your jobs can peek!',
      accent: 'AMBER',
      audio:
        'Code Crew, your jobs can peek in memory boxes now! You read a job that never says a number, and you still knew how high Nova would fly. You even spotted a job that ran too early. Rocket is doing a happy dance. Blast off!',
    }),
    body({
      paragraphs: [
        'A job can peek in a box.',
        'Fill the box, then do the job.',
        'Same job, new number, new flight!',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a job can peek in a box. Fill the box, then do the job. Same job, new number, new flight! Tomorrow a job changes the box. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: a job can CHANGE a box. Track it in a logbook.
// ---------------------------------------------------------------------------
const PROGRAM_TUE = ['set height to 1', 'do climb', 'do climb', 'land'];
const PROGRAM_TUE_CHECK = ['set height to 1', 'do grow', 'do grow', 'say height'];

const tuesday = day({
  week: 8,
  label: 'Tuesday',
  title: 'A job can change a box',
  minutes: 15,
  blocks: [
    h1({
      text: 'A job can change a box!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I have an idea! Yesterday a job peeked in a box. What if a job could change the box, too? Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket wants the test ship to climb higher.',
        'He adds a change line to the climb job.',
        'Now the job changes the height box.',
        'Then it flies up height.',
        'Raven wonders what happens if the job runs twice.',
        'Nova gets her logbook ready.',
      ],
      audio:
        'Rocket wants the test ship to climb higher and higher. He adds a change line to the climb job. Now the job changes the height box, and then it flies up height. Raven wonders what happens if the job runs two times. Nova gets her logbook ready.',
    }),
    // Warm-up: review Monday (a job peeks in a box).
    pickNext({
      title: 'Warm-up: the job peeks',
      instructions: ['Read the job card and the program.', 'Tap how high Nova flies.'],
      prompt:
        'Warm-up time! Yesterday a job peeked in a box. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The climb job says fly up height. Set height to 5. Do climb. How high does Nova fly?',
          correct_audio: 'Yes! The job peeks in the box, finds 5, and flies up 5. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: which box does the climb job peek in? What is inside it?',
          shown_steps: [jobCard('tw1-job', 'climb', CLIMB), progCard('tw1-prog', ['set height to 5', 'do climb'])],
          choices: [
            flyChoice('tw1-5', 5, true),
            flyChoice('tw1-1', 1),
            flyChoice('tw1-3', 3),
          ],
        },
        {
          round_audio: 'Warm-up round two, tricky! Set speed to 4. Set height to 2. Do climb. How high does Nova fly?',
          correct_audio: 'Yes! The climb job peeks in the height box, and it holds 2. The speed box did not trick you!',
          try_again_audio: 'Good try! Nova beeps: read the line on the job card. Which name tag does it say?',
          shown_steps: [jobCard('tw2-job', 'climb', CLIMB), progCard('tw2-prog', ['set speed to 4', 'set height to 2', 'do climb'])],
          choices: [
            flyChoice('tw2-4', 4),
            flyChoice('tw2-2', 2, true),
            flyChoice('tw2-6', 6),
          ],
        },
      ],
    }),
    h2({
      text: 'The job changes the box',
      image: art(jobScene('climb', CLIMB_GROW), 'illustration'),
      image_alt: 'The climb job: change height by 1, then fly up height',
      audio:
        'Here is Rocket’s new climb job. It has two lines. First: change height by 1. That adds one to the height box. Then: fly up height. Nova peeks in the box and flies. The job changes the box, and then uses it.',
    }),
    body({
      paragraphs: [
        'First the job adds 1 to height.',
        'Then it flies up height.',
      ],
      audio:
        'First the job adds 1 to the height box. Then it flies up height, using the new number.',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Here is the flight program. Set height to 1. Do climb. Do climb. Land. The climb job runs two times. What happens to the box each time?',
    }),
    h2({
      text: 'Nova keeps a logbook',
      image: art(traceScene(
        ['set height to 1', 'change height by 1', 'fly up height', 'change height by 1', 'fly up height'],
        ['1', '2', '2', '3', '3'],
        { boxName: 'height', label: 'A logbook: height holds 1, then 2, then 3' },
      ), 'scene'),
      image_alt: 'A logbook: the height box holds 1, then 2, then 3',
      audio:
        'Nova projects her logbook. It shows every line in the order it ran, even the lines inside the job. The set line puts 1 in the box. The first do climb runs the job: change height makes it 2, and Nova flies up 2. The second do climb runs the job again: change height makes it 3, and Nova flies up 3.',
    }),
    body({
      paragraphs: [
        'The first climb flies up 2.',
        'The second climb flies up 3.',
        'The box grew each time!',
      ],
      audio:
        'The first climb flies up 2. The second climb flies up 3. The same job flew higher, because the box grew each time!',
    }),
    pickNext({
      title: 'Track the box',
      instructions: ['Keep a logbook in your head.', 'Tap the answer.'],
      prompt:
        'Your turn! Each job changes a box. Track the box every time a do line runs the job. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. The grow job says change height by 2. Set height to 1. Do grow. Say height. What does Nova say?',
          correct_audio: 'Yes! The box held 1. The grow job added 2. 1 plus 2 is 3, so Nova says 3!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Look at the grow job card. How much does it add?',
          shown_steps: [jobCard('tm1-job', 'grow', GROW2), progCard('tm1-prog', ['set height to 1', 'do grow', 'say height'])],
          choices: [
            sayChoice('tm1-1', '1'),
            sayChoice('tm1-2', '2'),
            sayChoice('tm1-3', '3', true),
          ],
        },
        {
          round_audio: 'Round two. The climb job adds 1, then flies up height. Set height to 3. Do climb. How high does Nova fly?',
          correct_audio: 'Yes! The job adds 1 first, so the box holds 4. Then Nova flies up 4. Order inside the job matters!',
          try_again_audio: 'Good thinking! Nova beeps: which line of the job runs first? Work out the box before the fly line.',
          shown_steps: [jobCard('tm2-job', 'climb', CLIMB_GROW), progCard('tm2-prog', ['set height to 3', 'do climb'])],
          choices: [
            flyChoice('tm2-3', 3),
            flyChoice('tm2-4', 4, true),
            flyChoice('tm2-1', 1),
          ],
        },
        {
          round_audio: 'Round three, level up! The grow job adds 1. Set height to 2. Do grow three times. Say height. What does Nova say?',
          correct_audio: 'Yes! 2, then 3, then 4, then 5. Three do lines, three adds. Nova says 5. Logbook master!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: count the do lines. Each one adds 1 to the box.',
          shown_steps: [jobCard('tm3-job', 'grow', GROW1), progCard('tm3-prog', ['set height to 2', 'do grow', 'do grow', 'do grow', 'say height'])],
          choices: [
            sayChoice('tm3-3', '3'),
            sayChoice('tm3-5', '5', true),
            sayChoice('tm3-4', '4'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a flight with the grow job.',
        'The box starts at 2.',
        'Nova must say 4.',
      ],
      audio:
        'Now build a flight program with the grow job. The grow job adds 1 to height. The box starts at 2, and Nova must say 4. How many times should the job run?',
    }),
    pickSequence({
      title: 'Grow the box to 4',
      instructions: ['Start the box at 2.', 'Grow it, then Nova says 4.'],
      prompt:
        'Builder time! The picture shows the grow job. Put the four flight lines in order: set height to 2, run the grow job enough times to reach 4, then say height.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? The box needs a number before the job can add to it.',
      correct:
        'You built it! The box starts at 2. The first do grow makes it 3. The second do grow makes it 4. Nova says 4. You made the job work for you!',
      scene: art(jobScene('grow', GROW1), 'illustration'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('tb-set', 'set height to 2', 0),
        seqCard('tb-do1', 'do grow', [1, 2]),
        seqCard('tb-do2', 'do grow', [1, 2]),
        seqCard('tb-say', 'say height', 3),
      ],
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven looks closely at the logbook. What do you notice? The job lines never changed. But every time the job ran, the box was different. A job that changes a box leaves the box changed for the next line. There is always another clue in a logbook!',
    }),
    body({
      paragraphs: [
        'The job lines stay the same.',
        'But the box keeps changing.',
        'A logbook shows every change.',
      ],
      audio:
        'The job lines stay the same. But the box keeps changing, every time the job runs. A logbook shows every change.',
    }),
    h2({
      text: 'Logbook check',
      image: art(jobScene('grow', GROW2), 'illustration'),
      image_alt: 'The grow job with one line inside: change height by 2',
      audio:
        'Logbook check! This time the grow job says change height by 2. Every time it runs, it adds 2 to the height box.',
    }),
    // Challenge: check a logbook for a job that adds 2.
    code({
      lines: PROGRAM_TUE_CHECK,
      audio:
        'Here is the flight program. Set height to 1. Do grow. Do grow. Say height. Track the box after each line. Remember, grow adds 2.',
    }),
    table({
      audio:
        'Check Nova’s logbook for this program. For each row, is the number right? Tap T for true or F for false.',
      headers: ['after', 'box holds', 'true?'],
      rows: [
        ['set height to 1', '1', '____'],
        ['first do grow', '3', '____'],
        ['second do grow', '4', '____'],
        ['say height', '5', '____'],
      ],
      answers: [
        ['set height to 1', '1', 'T'],
        ['first do grow', '3', 'T'],
        ['second do grow', '4', 'F'],
        ['say height', '5', 'T'],
      ],
      hint: 'Each do grow adds 2 to the box.',
    }),
    h1({
      text: 'Your jobs changed boxes!',
      accent: 'AMBER',
      audio:
        'Code Crew, your jobs changed boxes, and you tracked every change in a logbook! Raven is proud of your detective work. Tomorrow we find out what happens when a job runs too early. Blast off!',
    }),
    body({
      paragraphs: [
        'A job can change a box.',
        'The change stays for the next line.',
        'A logbook tracks every change.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: a job can change a box, and the change stays for the next line. A logbook tracks every change. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: set the box FIRST, then do the job. One job, two runs, a new
// number set in between. A job can also fill a box for another job.
// ---------------------------------------------------------------------------
const FAST_PROGRAM = ['do climb', 'set height to 3', 'flash lights', 'land'];
const PROGRAM_WED = ['set height to 1', 'do hop', 'set height to 4', 'do hop'];
const READY = ['set height to 4'];

const wednesday = day({
  week: 8,
  label: 'Wednesday',
  title: 'Set the box, then do the job',
  minutes: 15,
  blocks: [
    h1({
      text: 'Fill the box first!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a puzzle! I wrote a program in a big hurry, and Nova did not fly up at all. Did I skip a step? I have a guess, but let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket wrote a program very fast.',
        'He put the do line at the top.',
        'Nova ran the climb job right away.',
        'But the ship did not fly up at all!',
        'Raven says, let us investigate.',
        'Nova says, would you like a hint?',
      ],
      audio:
        'Rocket wrote a program very fast. He put the do line at the very top. Nova ran the climb job right away. But the ship did not fly up at all! Raven says, let us investigate. Nova says, would you like a hint?',
    }),
    // Warm-up: review Tuesday (a job changes a box).
    pickNext({
      title: 'Warm-up: the job changes',
      instructions: ['Track the box.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Yesterday a job changed a box. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The grow job adds 1. Set height to 3. Do grow. Say height. What does Nova say?',
          correct_audio: 'Yes! 3 plus 1 is 4. The job changed the box. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: what does the grow job do to the box?',
          shown_steps: [jobCard('ww1-job', 'grow', GROW1), progCard('ww1-prog', ['set height to 3', 'do grow', 'say height'])],
          choices: [
            sayChoice('ww1-3', '3'),
            sayChoice('ww1-4', '4', true),
            sayChoice('ww1-1', '1'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Same grow job. Set height to 1. Do grow. Do grow. Say height. What does Nova say?',
          correct_audio: 'Yes! 1, then 2, then 3. Nova says 3. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: how many do lines? Each one adds 1.',
          shown_steps: [jobCard('ww2-job', 'grow', GROW1), progCard('ww2-prog', ['set height to 1', 'do grow', 'do grow', 'say height'])],
          choices: [
            sayChoice('ww2-3', '3', true),
            sayChoice('ww2-2', '2'),
            sayChoice('ww2-5', '5'),
          ],
        },
      ],
    }),
    h2({
      text: 'The job ran too early',
      image: art(programScene(FAST_PROGRAM, { label: 'Rocket fast program: do climb comes before set height to 3' }), 'illustration'),
      image_alt: 'Rocket fast program: do climb runs before the set line',
      audio:
        'Here is Rocket’s fast program. It uses the climb job: fly up height. Look at the order. Do climb runs first. The set line comes after it. So when the job peeks in the height box, the box is still empty. Nova has no number to fly with, so Nova stays still.',
    }),
    body({
      paragraphs: [
        'Do climb runs before the set line.',
        'The box is still empty.',
        'Nova has nothing to fly with!',
      ],
      audio:
        'Do climb runs before the set line. The box is still empty. So Nova has nothing to fly with, and stays still. The fix is easy: set the box, then do the job!',
    }),
    h2({
      text: 'Meet the hop job',
      image: art(jobScene('hop', HOP), 'illustration'),
      image_alt: 'The hop job: fly up height, then land',
      audio:
        'Now meet the hop job. It has two lines: fly up height, then land. A little hop up, and back down. Let’s use it two times in one flight.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Here is a flight program that gets it right, two times. Set height to 1. Do hop. Set height to 4. Do hop. Touch each line as I read. How high is each hop?',
    }),
    body({
      paragraphs: [
        'The first hop flies up 1.',
        'Then a set line swaps in 4.',
        'The second hop flies up 4!',
      ],
      audio:
        'Raven says: what do you notice? The hop job runs two times, but the hops are different! The first hop flies up 1. Then a new set line swaps in 4. So the second hop flies up 4. The newest number wins!',
    }),
    pickNext({
      title: 'What is in the box?',
      instructions: ['Check the box when the job runs.', 'Tap the answer.'],
      prompt:
        'Your turn! The job peeks in the box at the moment it runs. Check what the box holds right then, and tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. The climb job flies up height. The program says do climb, then set height to 3. How high does Nova fly?',
          correct_audio: 'Yes! The job ran before the box was filled, so Nova stays still. You spotted the early job!',
          try_again_audio: 'That is okay! Nova beeps: would you like a hint? When the do line runs, has the set line run yet?',
          shown_steps: [jobCard('wm1-job', 'climb', CLIMB), progCard('wm1-prog', ['do climb', 'set height to 3'])],
          choices: [
            flyChoice('wm1-3', 3),
            flyChoice('wm1-0', 0, true),
            flyChoice('wm1-1', 1),
          ],
        },
        {
          round_audio: 'Round two. Set height to 2. Do climb. Set height to 5. How high did Nova fly?',
          correct_audio: 'Yes! The job ran when the box held 2. The 5 came too late. Great detective work!',
          try_again_audio: 'Good thinking! Nova beeps: find the do line. What was in the box at that moment?',
          shown_steps: [jobCard('wm2-job', 'climb', CLIMB), progCard('wm2-prog', ['set height to 2', 'do climb', 'set height to 5'])],
          choices: [
            flyChoice('wm2-5', 5),
            flyChoice('wm2-7', 7),
            flyChoice('wm2-2', 2, true),
          ],
        },
        {
          round_audio: 'Round three. The hop job flies up height, then lands. Set height to 3. Do hop. Set height to 1. Do hop. How high is the second hop?',
          correct_audio: 'Yes! The new set line swapped in 1 before the second hop. So the second hop flies up 1!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: find the second do line. Which set line ran just before it?',
          shown_steps: [jobCard('wm3-job', 'hop', HOP), progCard('wm3-prog', ['set height to 3', 'do hop', 'set height to 1', 'do hop'])],
          choices: [
            flyChoice('wm3-3', 3),
            flyChoice('wm3-1', 1, true),
            flyChoice('wm3-4', 4),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Time to build!',
        'The report job makes Nova say height.',
        'Make Nova say 2, then say 5.',
      ],
      audio:
        'Time to build! The report job has one line: say height. Rocket wants Nova to say 2, and later say 5. You get two set cards and two do cards. Which set line goes before each do line?',
    }),
    pickSequence({
      title: 'Say 2, then say 5',
      instructions: ['Set the box before each do line.', 'Nova says 2, then 5.'],
      prompt:
        'Builder time! The picture shows the report job. Set the box and do the report job, two times, so Nova says 2 first and 5 second.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The job says what is in the box when it runs. What should the box hold before each do line?',
      correct:
        'You built it! Set 2, report: Nova says 2. Set 5, report: Nova says 5. One job, two reports, and you set the box every time!',
      scene: art(jobScene('report', ['say height']), 'illustration'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('wb-set2', 'set height to 2', 0),
        seqCard('wb-do1', 'do report', [1, 3]),
        seqCard('wb-set5', 'set height to 5', 2),
        seqCard('wb-do2', 'do report', [1, 3]),
      ],
    }),
    h2({
      text: 'A job can fill a box',
      image: art(jobsScene([['ready', READY], ['climb', CLIMB]], { label: 'Two jobs: ready sets height to 4, climb flies up height' }), 'illustration'),
      image_alt: 'Two jobs: ready sets height to 4, climb flies up height',
      audio:
        'Rocket has one more idea. A job can fill a box, too! The ready job has one line: set height to 4. The climb job flies up height. So which job should run first? Raven has two tricky ones for you.',
    }),
    // Challenge: two jobs, one fills the box, one uses it.
    pickNext({
      title: 'Tricky ones!',
      instructions: ['Which job runs first?', 'Tap how high Nova flies.'],
      prompt:
        'Raven has two tricky flight programs with two jobs. The ready job fills the box. The climb job uses it. Watch the order of the do lines!',
      rounds: [
        {
          round_audio: 'Tricky one! Do ready. Then do climb. How high does Nova fly?',
          correct_audio: 'Yes! The ready job filled the box with 4 first. Then the climb job flew up 4. Teamwork jobs!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. Look at the ready job card. What does it put in the box?',
          shown_steps: [jobCard('wc1-ready', 'ready', READY), jobCard('wc1-climb', 'climb', CLIMB), progCard('wc1-prog', ['do ready', 'do climb'])],
          choices: [
            flyChoice('wc1-4', 4, true),
            flyChoice('wc1-0', 0),
            flyChoice('wc1-8', 8),
          ],
        },
        {
          round_audio: 'Tricky two! The same two jobs, but now it says do climb, then do ready. How high does Nova fly?',
          correct_audio: 'Yes! The climb job ran first, when the box was still empty, so Nova stays still. Order matters for jobs too!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: which job runs first now? Is the box filled yet?',
          shown_steps: [jobCard('wc2-ready', 'ready', READY), jobCard('wc2-climb', 'climb', CLIMB), progCard('wc2-prog', ['do climb', 'do ready'])],
          choices: [
            flyChoice('wc2-4', 4),
            flyChoice('wc2-1', 1),
            flyChoice('wc2-0', 0, true),
          ],
        },
      ],
    }),
    h1({
      text: 'Set it, then do it!',
      accent: 'AMBER',
      audio:
        'Code Crew, you cracked Rocket’s puzzle! A job peeks in the box at the moment it runs, so set the box first, then do the job. Rocket says: we can improve it, and you did! Tomorrow, Nova has a plan for the auto-pilot mystery. Blast off!',
    }),
    body({
      paragraphs: [
        'A job peeks when it runs.',
        'Set the box, then do the job.',
        'A new set line changes the next run.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: a job peeks in the box when it runs. Set the box, then do the job. A new set line changes the next run. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: which job moved the box? A job logbook, then the Week 8 clue:
// on Nova's replay the drop happens while the check height job is lit.
// ---------------------------------------------------------------------------
const CLIMB2 = ['change height by 2'];
const GLIDE = ['lower height by 1'];
const PROGRAM_THU = ['set height to 1', 'do climb', 'do glide', 'say height'];

const thursday = day({
  week: 8,
  label: 'Thursday',
  title: 'Which job moved the box?',
  minutes: 15,
  blocks: [
    h1({
      text: 'Which job did it?',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here, and today is detective day! When a program has two jobs, how can we tell which job changed the box? Nova has a plan. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Nova has a plan for the auto-pilot mystery.',
        'She will replay a test flight, nice and slow.',
        'Each job lights up while it runs.',
        'Then the crew can see which job is busy.',
        'Raven gets her notebook ready.',
        'Rocket says, let us see what happens!',
      ],
      audio:
        'Nova has a plan for the auto-pilot mystery. She will replay a test flight, nice and slow. Each job lights up while it runs. Then the crew can see which job is busy at every moment. Raven gets her notebook ready. Rocket says, let us see what happens!',
    }),
    // Warm-up: review Wednesday (set the box, then do the job).
    pickNext({
      title: 'Warm-up: set it first',
      instructions: ['Check the box when the job runs.', 'Tap how high Nova flies.'],
      prompt:
        'Warm-up time! Yesterday you learned to set the box, then do the job. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The climb job flies up height. Do climb. Then set height to 2. How high does Nova fly?',
          correct_audio: 'Yes! The job ran before the box was filled. Nova stays still. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: is the box filled when the do line runs?',
          shown_steps: [jobCard('hw1-job', 'climb', CLIMB), progCard('hw1-prog', ['do climb', 'set height to 2'])],
          choices: [
            flyChoice('hw1-2', 2),
            flyChoice('hw1-0', 0, true),
            flyChoice('hw1-1', 1),
          ],
        },
        {
          round_audio: 'Warm-up round two. The hop job flies up height, then lands. Set height to 5. Do hop. Set height to 2. Do hop. How high is the second hop?',
          correct_audio: 'Yes! 2 was swapped in before the second hop. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: which set line ran right before the second do line?',
          shown_steps: [jobCard('hw2-job', 'hop', HOP), progCard('hw2-prog', ['set height to 5', 'do hop', 'set height to 2', 'do hop'])],
          choices: [
            flyChoice('hw2-5', 5),
            flyChoice('hw2-7', 7),
            flyChoice('hw2-2', 2, true),
          ],
        },
      ],
    }),
    h2({
      text: 'Two jobs, one box',
      image: art(jobsScene([['climb', CLIMB2], ['glide', GLIDE]], { label: 'Two jobs: climb changes height by 2, glide lowers height by 1' }), 'illustration'),
      image_alt: 'Two jobs: climb changes height by 2, glide lowers height by 1',
      audio:
        'Here are two jobs. The climb job says change height by 2. That adds 2. The glide job says lower height by 1. That takes 1 away. Both jobs touch the same height box. Which job makes the box go up, and which makes it go down?',
    }),
    body({
      paragraphs: [
        'Climb adds 2 to the box.',
        'Glide takes 1 away.',
        'Both jobs touch the height box.',
      ],
      audio:
        'The climb job adds 2 to the box. The glide job takes 1 away. Both jobs touch the very same height box.',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Here is a flight program that uses both jobs. Set height to 1. Do climb. Do glide. Say height. What will Nova say?',
    }),
    h2({
      text: 'A logbook with jobs',
      image: art(jobLogScene(
        [['', 'set height to 1', '1'], ['climb', 'change height by 2', '3'], ['glide', 'lower height by 1', '2'], ['', 'say height', '2']],
        { boxName: 'height', label: 'A job logbook: height goes 1, then 3 in climb, then 2 in glide' },
      ), 'scene'),
      image_alt: 'A job logbook: height goes 1, then 3, then 2',
      audio:
        'Nova adds a new column to her logbook: which job was running. The set line runs in the flight program, and the box holds 1. Then the climb job runs, and the box goes up to 3. Then the glide job runs, and the box goes down to 2. Nova says 2. Now we can see which job moved the box!',
    }),
    body({
      paragraphs: [
        'The box went up in climb.',
        'The box went down in glide.',
        'The logbook shows which job did it.',
      ],
      audio:
        'The box went up while climb was running. The box went down while glide was running. The logbook shows which job did it!',
    }),
    pickNext({
      title: 'Which job did it?',
      instructions: ['Read each job card.', 'Tap the answer.'],
      prompt:
        'Your turn, detective! Read each job card. Find the job that changed the box, then tap it. The last round asks what Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Two jobs: climb and wave. Set height to 2. Do wave. Do climb. Which job made height go up?',
          correct_audio: 'Yes! The climb job has the change line. The wave job only flashes the lights. Great detective work!',
          try_again_audio: 'That is okay! Nova beeps: would you like a hint? Read each job card. Which one has a line with the height box?',
          shown_steps: [jobCard('hm1-climb', 'climb', GROW1), jobCard('hm1-wave', 'wave', ['flash lights']), progCard('hm1-prog', ['set height to 2', 'do wave', 'do climb'])],
          choices: [
            jobChoice('hm1-wavetag', 'wave'),
            jobChoice('hm1-climbtag', 'climb', true),
          ],
        },
        {
          round_audio: 'Round two. Two jobs: rest and beep. Set height to 5. Do beep. Do rest. Which job made height go down?',
          correct_audio: 'Yes! The rest job lowers height by 3. The beep job only says the number. You found it!',
          try_again_audio: 'Good thinking! Nova beeps: saying a box does not change it. Which job has a lower line?',
          shown_steps: [jobCard('hm2-rest', 'rest', ['lower height by 3']), jobCard('hm2-beep', 'beep', ['say height']), progCard('hm2-prog', ['set height to 5', 'do beep', 'do rest'])],
          choices: [
            jobChoice('hm2-resttag', 'rest', true),
            jobChoice('hm2-beeptag', 'beep'),
          ],
        },
        {
          round_audio: 'Round three. The glide job lowers height by 1. Set height to 4. Do glide. Do glide. Say height. What does Nova say?',
          correct_audio: 'Yes! 4, then 3, then 2. Two glides, two steps down. Nova says 2!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: each do glide takes 1 away. Count the do lines.',
          shown_steps: [jobCard('hm3-job', 'glide', GLIDE), progCard('hm3-prog', ['set height to 4', 'do glide', 'do glide', 'say height'])],
          choices: [
            sayChoice('hm3-3', '3'),
            sayChoice('hm3-6', '6'),
            sayChoice('hm3-2', '2', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Use the climb and glide jobs.',
        'The box must go 2, then 4, then 3.',
        'Then Nova says it.',
      ],
      audio:
        'Now build it! The climb job adds 2, and the glide job takes 1 away. Rocket wants the box to go 2, then 4, then 3, and then Nova says it. Which job comes first?',
    }),
    pickSequence({
      title: 'Box goes 2, 4, then 3',
      instructions: ['Climb adds 2. Glide takes away 1.', 'Make the box go 2, 4, 3.'],
      prompt:
        'Builder time! The picture shows the climb and glide jobs. Put the four flight lines in order so the box holds 2, then 4, then 3, and then Nova says height.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? To get from 2 to 4, which job do you need?',
      correct:
        'You built it! Set 2. Climb makes it 4. Glide makes it 3. Nova says 3. You made each job do its part, in order!',
      scene: art(jobsScene([['climb', CLIMB2], ['glide', GLIDE]], { label: 'Two jobs: climb changes height by 2, glide lowers height by 1' }), 'illustration'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        seqCard('hb-set', 'set height to 2', 0),
        seqCard('hb-climb', 'do climb', 1),
        seqCard('hb-glide', 'do glide', 2),
        seqCard('hb-say', 'say height', 3),
      ],
    }),
    // Challenge: true or false about the two-job program.
    code({
      lines: PROGRAM_THU,
      audio:
        'Challenge time! Here is the two-job flight program again. The climb job adds 2. The glide job takes away 1. Set height to 1. Do climb. Do glide. Say height.',
    }),
    table({
      audio:
        'Is it true or false for this program? Tap T for true or F for false. Use a logbook in your head.',
      headers: ['about the program', 'true?'],
      rows: [
        ['climb makes height go up', '____'],
        ['glide makes height go up', '____'],
        ['Nova says 2', '____'],
        ['the box ends at 3', '____'],
      ],
      answers: [
        ['climb makes height go up', 'T'],
        ['glide makes height go up', 'F'],
        ['Nova says 2', 'T'],
        ['the box ends at 3', 'F'],
      ],
      hint: 'Track the box after every line.',
    }),
    h2({
      text: 'Nova replays a test flight',
      image: art(jobReplayScene(), 'illustration'),
      image_alt: 'A test flight map. The drop is where the check height job is lit.',
      audio:
        'Now the big moment. Nova replays a real test flight, nice and slow, over safe, open ground. Each job lights up while it runs. First, takeoff lights up, and the ship climbs. Then the ship flies along. Then look! A job named check height lights up, and right while it is lit, the ship drops down low. The same spot as always.',
    }),
    body({
      paragraphs: [
        'Takeoff lights up. The ship climbs.',
        'Then a job named check height lights up.',
        'The ship drops while check height is lit!',
      ],
      audio:
        'Takeoff lights up, and the ship climbs. Then a job named check height lights up. And the ship drops, right while check height is lit!',
    }),
    h2({
      text: 'Raven finds a clue',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven writes in her notebook. What do you notice? The height box goes down while the check height job is running. So the drop happens inside the check height job! Raven says: we do not know why yet. There is always another clue. Rocket wants to open the job right now, but Raven says: first, we practice reading long programs.',
    }),
    body({
      paragraphs: [
        'Clue: the drop happens inside check height.',
        'We do not know why yet.',
        'Raven writes it down.',
      ],
      audio:
        'Here is our new clue. The drop happens inside the check height job. We do not know why yet. Raven writes it down, and the hunt goes on!',
    }),
    h1({
      text: 'You found a clue!',
      accent: 'AMBER',
      audio:
        'Code Crew, you tracked two jobs in one logbook, and you helped find a real clue! The drop happens inside the check height job. Nova says: great discovery! Tomorrow you build your own job programs. Blast off!',
    }),
    body({
      paragraphs: [
        'A job logbook shows which job did it.',
        'The drop is inside check height.',
        'Tomorrow: your own job flights!',
      ],
      audio:
        'Remember: a job logbook shows which job changed the box. And our clue: the drop is inside the check height job. Tomorrow you build your own job flights. See you then!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free builds (free_sequence: 5 cards, 4 slots, never gradable)
// with ready-made jobs that use boxes.
// ---------------------------------------------------------------------------
const ZOOM = ['change height by 1', 'fly up height'];
const EXAMPLE_FRI = ['set height to 1', 'do zoom', 'do zoom', 'land'];

const friday = day({
  week: 8,
  label: 'Friday',
  title: 'Build your own job flight',
  minutes: 15,
  blocks: [
    h1({
      text: 'Job flight day, Code Crew!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Job flight day, Code Crew! Rocket here, and today is building day! Nova already knows some jobs. You write the flight program that uses them, and Nova flies it. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a surprise for the crew.',
        'Nova learned two jobs that use boxes.',
        'Today you write the program that runs them.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Rocket has a surprise for the crew. Nova learned two jobs that use memory boxes. Today, you write the program that runs them. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (which job moved the box).
    pickNext({
      title: 'Warm-up: which job?',
      instructions: ['Read each job card.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you found which job changed the box. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. The glide job lowers height by 1. Set height to 3. Do glide. Say height. What does Nova say?',
          correct_audio: 'Yes! 3 take away 1 is 2. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: does glide add to the box, or take away?',
          shown_steps: [jobCard('fw1-job', 'glide', GLIDE), progCard('fw1-prog', ['set height to 3', 'do glide', 'say height'])],
          choices: [
            sayChoice('fw1-4', '4'),
            sayChoice('fw1-2', '2', true),
            sayChoice('fw1-3', '3'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Two jobs: sink and rise. Set height to 3. Do sink. Do rise. Which job made height go up?',
          correct_audio: 'Yes! The rise job adds 2. The sink job takes 1 away. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: read each job card. Which one has a change line?',
          shown_steps: [jobCard('fw2-sink', 'sink', GLIDE), jobCard('fw2-rise', 'rise', CLIMB2), progCard('fw2-prog', ['set height to 3', 'do sink', 'do rise'])],
          choices: [
            jobChoice('fw2-sinktag', 'sink'),
            jobChoice('fw2-risetag', 'rise', true),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(jobScene('zoom', ZOOM), 'illustration'),
      image_alt: 'The zoom job: change height by 1, then fly up height',
      audio:
        'Before you build, Rocket shows his own job flight. First, his job. It is called zoom. It adds 1 to height, and then flies up height.',
    }),
    code({
      lines: EXAMPLE_FRI,
      audio:
        'And here is Rocket’s flight program. Set height to 1. Do zoom: the box becomes 2, and Nova flies up 2. Do zoom again: the box becomes 3, and Nova flies up 3 more. Land. Your flight can be totally different!',
    }),
    body({
      paragraphs: [
        'The first zoom flies up 2.',
        'The second zoom flies up 3.',
        'Then Nova lands.',
      ],
      audio:
        'The first zoom flies up 2. The second zoom flies up 3, because the job changed the box. Then Nova lands.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about the cards you will get? Some cards fill or change a box. Some cards run a job. And some cards just make Nova do something fun. A job only knows what is in the box when it runs. Try moving the set card and see what changes!',
    }),
    body({
      paragraphs: [
        'Some cards fill or change a box.',
        'Some cards run a job.',
        'Try moving cards to see what changes.',
      ],
      audio:
        'Some cards fill or change a box. Some cards run a job. Try moving the cards around to see what changes. That is how coders experiment!',
    }),
    h2({
      text: 'Nova knows the climb job',
      image: art(jobScene('climb', CLIMB), 'illustration'),
      image_alt: 'The climb job with one line inside: fly up height',
      audio:
        'For your first flight, Nova already knows the climb job. It has one line: fly up height. When a do climb card runs, Nova peeks in the height box and flies up that many spaces.',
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
      title: 'Build a job flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. The climb job is ready: it flies up height. Then press play and Nova will fly your program.',
      playIntro: 'Nova reads your program from the top, and runs the climb job when you call it. Here comes your flight!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-set', label: 'set height to 2', say: 'Set height to 2! Nova puts 2 in the height box.', image: art(LINE('set height to 2'), 'card') },
        { id: 'f-chg', label: 'change height by 1', say: 'Change height by 1! Nova adds one to the height box.', image: art(LINE('change height by 1'), 'card') },
        { id: 'f-do', label: 'do climb', say: 'Do climb! Nova runs the climb job, peeks in the height box, and flies up that many spaces.', image: art(JOBLINE('do climb'), 'card') },
        { id: 'f-say', label: 'say height', say: 'Say height! Nova peeks in the box and says the number out loud.', image: art(LINE('say height'), 'card') },
        { id: 'f-land', label: 'land', say: 'Land! Nova glides gently down to the ground.', image: art(LINE('land'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'Nova knows a job named cheer.',
        'Cheer beeps count times.',
      ],
      audio:
        'One flight is never enough! Here comes flight number two. Nova knows a new job named cheer. It has one line: beep count times. So cheer peeks in the count box and beeps that many times.',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! The cheer job beeps count times. Read your five new cards: set count to 3, change count by 1, do cheer, flash lights, take a bow. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-set', label: 'set count to 3', say: 'Set count to 3! Nova puts 3 in the count box.', image: art(LINE('set count to 3'), 'card') },
        { id: 'f2-chg', label: 'change count by 1', say: 'Change count by 1! Nova adds one to the count box.', image: art(LINE('change count by 1'), 'card') },
        { id: 'f2-do', label: 'do cheer', say: 'Do cheer! Nova runs the cheer job, peeks in the count box, and beeps that many times.', image: art(JOBLINE('do cheer'), 'card') },
        { id: 'f2-flash', label: 'flash lights', say: 'Flash lights! Nova sparkles bright blue.', image: art(LINE('flash lights'), 'card') },
        { id: 'f2-bow', label: 'take a bow', say: 'Take a bow! Nova bows down low. Thank you, thank you!', image: charArt('nova-hint') },
      ],
    }),
    h1({
      text: 'What a job flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a job flight! Rocket is cheering, Raven is taking notes, and Nova is still beeping. Remember our clue: the drop happens inside the check height job. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two job flights!',
        'Show someone your program.',
        'Tell them what the job does.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two job flights! Now go show someone your program. Read each line out loud, and tell them what the job does with the box. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). The kid makes a paper JOB CARD (cheer: clap
// count times), its own card apart from the flight program, and keeps a real
// memory box while a grown-up runs the job. The job-light game mirrors Nova's
// replay clue. No gradable activity.
// ---------------------------------------------------------------------------
const CHEER = ['clap count times'];
const PROGRAM_SAT = ['set count to 2', 'do cheer', 'change count by 1', 'do cheer'];

const saturday = day({
  week: 8,
  label: 'Saturday',
  title: 'Crew Quest: a real job card',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today you make a real job card and keep a real memory box. Your grown-up becomes the robot who runs the job!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you make a real job card.',
        'You also keep a real memory box.',
        'A grown-up helper runs the job.',
        'You watch the box, just like Nova.',
      ],
      audio:
        'It is the weekend, Code Crew. Today you make a real job card. You also keep a real memory box. A grown-up helper runs the job, and you watch the box, just like Nova does.',
    }),
    h2({
      text: 'Make your job card',
      image: art(jobScene('cheer', CHEER), 'illustration'),
      image_alt: 'The cheer job with one line inside: clap count times',
      audio:
        'First, make a job card. Take a piece of paper. At the top, write: job cheer. Under it, write the job line: clap count times. That is the whole job. When someone reads do cheer, your grown-up picks up this card and does what it says.',
    }),
    body({
      paragraphs: [
        'Write job cheer at the top.',
        'Under it, write clap count times.',
      ],
      audio:
        'Write job cheer at the top of your paper. Under it, write clap count times. Your job card is ready!',
    }),
    h2({
      text: 'Make your memory box',
      image: art(boxScene('count', ''), 'illustration'),
      image_alt: 'An empty memory box named count',
      audio:
        'Next, make a memory box, just like in week one. Find a cup or a small box. Stick on a paper name tag that says count. Then write the numbers 1, 2, 3, 4, and 5 on little squares of paper.',
    }),
    body({
      paragraphs: [
        'Find a cup or a small box.',
        'Write count on a name tag.',
        'Write 1 to 5 on little papers.',
      ],
      audio:
        'Find a cup or a small box. Write count on a paper name tag and stick it on. Write 1 to 5 on little papers. Your memory box is ready!',
    }),
    h2({
      text: 'The quest program',
      image: art(programScene(PROGRAM_SAT, { label: 'The quest program: set count to 2, do cheer, change count by 1, do cheer' }), 'illustration'),
      image_alt: 'The quest program with four lines',
      audio:
        'Here is the quest flight program. It sits on its own paper, apart from the job card. Set count to 2. Do cheer. Change count by 1. Do cheer.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Line one: set count to 2. Put the 2 paper in your cup. Line two: do cheer. Your grown-up holds up the job card, peeks in the cup, and claps that many times. Line three: change count by 1. Swap in the next number. Line four: do cheer again. How many claps now?',
    }),
    body({
      paragraphs: [
        'Put 2 in the cup.',
        'Do cheer: your grown-up claps 2 times.',
        'Add one. Do cheer again!',
      ],
      audio:
        'Put 2 in the cup. At do cheer, your grown-up holds up the job card and claps 2 times. Change count by 1: swap in the 3. Do cheer again: 3 claps!',
    }),
    h2({
      text: 'Raven says: look closely',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. The job card never changes. It always says clap count times. But the number in the cup changes. Watch closely: did your robot clap exactly 2 times, and then exactly 3 times? Robots only do what is written!',
    }),
    body({
      paragraphs: [
        'The job card stays the same.',
        'The number in the cup changes.',
        'So the claps change too!',
      ],
      audio:
        'The job card stays the same. The number in the cup changes. So the claps change too. The job uses the box!',
    }),
    h2({
      text: 'Level up: the job light game',
      audio:
        'Want to level up? Play the job light game, just like Nova’s replay. Run the program again. Every time the job runs, your grown-up holds the job card up high, like a light. Watch the cup. Is the job card up when the claps happen? That is how Nova found our clue: the drop happens while the check height job is lit.',
    }),
    body({
      paragraphs: [
        'Hold the job card up while it runs.',
        'When do the claps happen?',
      ],
      audio:
        'Hold the job card up high while the job runs. When do the claps happen? While the card is up! That is just how Nova found our clue.',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Make a job card with a grown-up.',
        'Keep the memory box up to date.',
        'Your grown-up runs the job.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Make a job card and a memory box. Read the program one line at a time. Keep the box up to date, and let your grown-up run the job. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find your paper, your cup, and your grown-up robot.',
    }),
    body({
      paragraphs: [
        'Make the job card. Keep the box.',
        'Count every clap together.',
        'Have fun this weekend!',
      ],
      audio:
        'Make the job card and keep the box. Count every clap together. Have fun this weekend, Code Crew. Next week, you read programs ten lines long!',
    }),
  ],
});

export const week08 = week({
  num: 8,
  title: 'Jobs That Use Boxes',
  subtitle: 'A job can read and change a box',
  concept:
    'A job (a named group of lines, a function) can peek in a memory box and change it. The job uses whatever the box holds at the moment a do line runs it, so set the box first, then do the job. A job logbook shows which job changed a box.',
  // 1A-AP-09: model the way programs store and manipulate data (jobs that
  //   read and change the memory boxes, logbooks of box values).
  // 1A-AP-11: decompose steps into a precise sequence (named jobs as the
  //   pieces of a program; set the box, then do the job).
  // 1A-AP-10: develop programs with sequences (the builds and Friday flights).
  csta: ['1A-AP-09', '1A-AP-11', '1A-AP-10'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  //   line and card is read by the kid). 2.OA.B.2: add and subtract within
  //   20 mentally (tracking change and lower lines: 1 plus 2, 4 take away 1).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'job', def: 'A group of lines with a name. Coders call it a function.' },
    { term: 'do', def: 'The line that tells Nova to run a job.' },
    { term: 'variable', def: 'A memory box. A job can peek in it and change it.' },
    { term: 'clue', def: 'A fact that helps you find a bug.' },
  ],
  print_note:
    'Print this week so your coder can keep a job logbook: which job ran, and what the box held after every line.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
