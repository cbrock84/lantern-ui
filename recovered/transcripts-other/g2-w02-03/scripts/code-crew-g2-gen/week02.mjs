// Week 2: "Two Boxes, One Ship". The auto-pilot uses more than one memory
// box. Kids read programs with TWO boxes (height and speed), copy one box
// into another (`set speed to height`), take away from a box
// (`lower height by 2`), and keep a two-column logbook. Kids still read
// program lines and answer by tapping (zero typing).
//
// Day arc: Mon two boxes keep their own numbers, Tue copy one box into
// another (a copy, not a move), Wed lower a box (take away; Raven finds the
// lower line that makes the auto-pilot drop, but not WHEN it runs), Thu the
// two-column logbook, Fri two free flight builds, Sat an offline Crew Quest
// with two paper memory boxes.
//
// Mystery (PLAN.md): the phase clue ("the drop happens when steps reaches
// 5") is NOT given this week. Wednesday only shows that the drop itself is a
// `lower height by 2` line, which stays true for the Week 11 reveal.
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
  BOX, SAY, FLY, boxScene, twoBoxScene, flightScene,
} from './blocks.mjs';
import { copyScene, lowerScene, twoTraceScene } from './art-w02.mjs';

// ---------------------------------------------------------------------------
// Card helpers (same shapes as week01.mjs)
// ---------------------------------------------------------------------------
const isKeyword = (l) => /^(repeat|if|then)\b/.test(l);
const progCards = (id, lines) =>
  lines.map((l, i) => ({
    id: `${id}-l${i + 1}`,
    label: l,
    image: art(isKeyword(l) ? KEYWORD(l, i + 1) : LINE(l, i + 1), 'card'),
  }));
const boxChoice = (id, name, value, correct = false) => ({
  id, label: value === '' ? 'empty' : String(value), is_correct: correct, image: art(BOX(name, value), 'card'),
});
const sayChoice = (id, text, correct = false) => ({
  id, label: String(text), is_correct: correct, image: art(SAY(text), 'card'),
});
const flyChoice = (id, n, correct = false) => ({
  id, label: n === 0 ? 'stay still' : `${n} ${n === 1 ? 'space' : 'spaces'}`, is_correct: correct, image: art(FLY(n), 'card'),
});
const lineCard = (id, label, slot, extra = {}) => ({ id, label, image: art(LINE(label), 'card'), correct_slot: slot, ...extra });

// ---------------------------------------------------------------------------
// Monday: two boxes, each with its own number. Warm-up reviews Week 1.
// ---------------------------------------------------------------------------
const PROGRAM_MON = ['set height to 3', 'set speed to 2', 'say speed', 'say height'];

const monday = day({
  week: 2,
  label: 'Monday',
  title: 'Two boxes, one ship',
  minutes: 15,
  blocks: [
    h1({
      text: 'Welcome back, Code Crew!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Welcome back, Code Crew! Rocket here, and I have an idea! Last week you met your first memory box. This week, Nova keeps TWO boxes at once. Raven is ready to investigate, and Nova is ready to fly. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven opens the auto-pilot program again.',
        'She reads it slowly, line by line.',
        'This time she finds two memory boxes.',
        'One box is height. One box is speed.',
        'Rocket asks if two boxes get mixed up.',
        'Nova beeps. Let us find out together!',
      ],
      audio:
        'Raven opens the auto-pilot program again. She reads it slowly, line by line. This time she finds two memory boxes. One box is called height. One box is called speed. Rocket asks: do two boxes get mixed up? Nova beeps. Let us find out together!',
    }),
    // Warm-up: review Week 1 (set, say, the newest number wins, change).
    pickNext({
      title: 'Warm-up: memory box powers',
      instructions: ['Read each little program.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Last week you learned set, say, swap, and change. Let us wake up those memory box powers with three quick rounds.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 4. Say height. What does Nova say?',
          correct_audio: 'Yes! Set puts 4 in the box, and Nova peeks and says 4. Memory power, still charged!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: would you like a hint? Nova says the number inside the box, not its name.',
          shown_steps: progCards('mw1', ['set height to 4', 'say height']),
          choices: [
            sayChoice('mw1-word', 'height'),
            sayChoice('mw1-4', '4', true),
            sayChoice('mw1-3', '3'),
          ],
        },
        {
          round_audio: 'Round two. Set height to 2. Set height to 6. Say height. What does Nova say?',
          correct_audio: 'Yes! The 2 came out and the 6 went in. The newest number wins!',
          try_again_audio: 'Good try! Nova beeps: here is a hint. A box holds only one number. Which set line ran last?',
          shown_steps: progCards('mw2', ['set height to 2', 'set height to 6', 'say height']),
          choices: [
            sayChoice('mw2-2', '2'),
            sayChoice('mw2-8', '8'),
            sayChoice('mw2-6', '6', true),
          ],
        },
        {
          round_audio: 'Round three. Set height to 3. Change height by 1. Change height by 1. Say height. What does Nova say?',
          correct_audio: 'Yes! 3, then 4, then 5. Two change lines, two adds. Nova says 5!',
          try_again_audio: 'Great thinking, keep going! Nova beeps: count the change lines. Each one adds 1 to the box.',
          shown_steps: progCards('mw3', ['set height to 3', 'change height by 1', 'change height by 1', 'say height']),
          choices: [
            sayChoice('mw3-5', '5', true),
            sayChoice('mw3-4', '4'),
            sayChoice('mw3-3', '3'),
          ],
        },
      ],
    }),
    h2({
      text: 'Back to the mystery',
      image: art(flightScene(), 'illustration'),
      image_alt: 'A test ship flight path that drops down at the same spot',
      audio:
        'Here is the flight map again. The test ship flies level, level, level, and then it drops at the circled spot. Every flight, the same spot. Raven says: the auto-pilot has two boxes. To hunt this bug, we must read two boxes at once.',
    }),
    body({
      paragraphs: [
        'The ship still drops at the same spot.',
        'The auto-pilot uses two boxes.',
        'Bug hunters must read them both.',
      ],
      audio:
        'The ship still drops at the same spot. The auto-pilot uses two boxes, so bug hunters must learn to read them both. Let us practice!',
    }),
    h2({
      text: 'Two boxes, two numbers',
      image: art(twoBoxScene(['height', 3], ['speed', 2], { label: 'Two memory boxes: height holds 3 and speed holds 2' }), 'illustration'),
      image_alt: 'Two memory boxes: height holds 3 and speed holds 2',
      audio:
        'Look closely. Nova keeps two boxes now. The height box holds 3. The speed box holds 2. Each box has its own name tag, and each box holds its own number.',
    }),
    body({
      paragraphs: [
        'Nova keeps two boxes now.',
        'Height holds 3. Speed holds 2.',
        'Each box has its own name tag.',
      ],
      audio:
        'Nova keeps two boxes now. Height holds 3. Speed holds 2. Each box has its own name tag, so Nova never mixes them up.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven taps her wrist computer. What do you notice? A line only touches the box it names. Set speed to 5 goes into the speed box. It never touches the height box. The height box keeps its own number.',
    }),
    body({
      paragraphs: [
        'A line only touches the box it names.',
        'The other box stays the same.',
      ],
      audio:
        'A line only touches the box it names. The other box stays exactly the same. That is how two boxes stay tidy.',
    }),
    code({
      lines: PROGRAM_MON,
      audio:
        'Read this program with me. Line one: set height to 3. Line two: set speed to 2. Line three: say speed. Line four: say height. Touch each line as I read it. Which number does Nova say first?',
    }),
    body({
      paragraphs: [
        'Nova says 2 first, from speed.',
        'Then Nova says 3, from height.',
        'Each box kept its own number!',
      ],
      audio:
        'Line three says speed, so Nova peeks in the speed box and says 2. Line four says height, so Nova peeks in the height box and says 3. Each box kept its own number!',
    }),
    pickNext({
      title: 'Which box? Which number?',
      instructions: ['Read every line.', 'Check the name tags. Tap the answer.'],
      prompt:
        'Your turn! Each program uses two boxes. Read every line, check the name tags, and tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 5. Set speed to 1. Say height. What does Nova say?',
          correct_audio: 'Yes! The say line names height, and height holds 5. The speed box did not trick you!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Which name tag is on the say line? Peek in that box.',
          shown_steps: progCards('mm1', ['set height to 5', 'set speed to 1', 'say height']),
          choices: [
            sayChoice('mm1-1', '1'),
            sayChoice('mm1-6', '6'),
            sayChoice('mm1-5', '5', true),
          ],
        },
        {
          round_audio: 'Round two. Set speed to 4. Set height to 2. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed holds 4, and setting height did not touch it. Nova says 4!',
          try_again_audio: 'Good try! Nova beeps: which box does the say line peek in? Find the line that filled that box.',
          shown_steps: progCards('mm2', ['set speed to 4', 'set height to 2', 'say speed']),
          choices: [
            sayChoice('mm2-4', '4', true),
            sayChoice('mm2-2', '2'),
            sayChoice('mm2-6', '6'),
          ],
        },
        {
          round_audio: 'Round three, four lines! Set height to 3. Set speed to 6. Set height to 1. Fly up height. How high does Nova fly?',
          correct_audio: 'Yes! Height got swapped from 3 to 1, and speed stayed out of it. Up 1 space. Two-box reader!',
          try_again_audio: 'So sneaky! Nova beeps: which box does the fly line peek in? Follow only that box, line by line.',
          shown_steps: progCards('mm3', ['set height to 3', 'set speed to 6', 'set height to 1', 'fly up height']),
          choices: [
            flyChoice('mm3-3', 3),
            flyChoice('mm3-1', 1, true),
            flyChoice('mm3-6', 6),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a two-box test.',
        'Nova must say 3, then say 5.',
        'Fill each box before Nova peeks in it.',
      ],
      audio:
        'Now you build a two-box test. Rocket wants Nova to say 3, and then say 5. Coder tip: fill each box before Nova peeks in it!',
    }),
    // Several orders are correct here (fill height any time before say
    // height, fill speed any time before say speed): acceptable_slots lists
    // exactly those orders.
    pickSequence({
      title: 'Build a two-box test',
      instructions: ['Read each card.', 'Make Nova say 3, then say 5.'],
      prompt:
        'Builder time! Put the four lines in order so Nova says 3 first, and then says 5. There is more than one right way!',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Can Nova say a box before that box is filled?',
      correct:
        'You built it! Height gets 3, speed gets 5, and Nova says 3, then 5. Two boxes, zero mix-ups!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('mb-seth', 'set height to 3', 0, { acceptable_slots: [0, 1] }),
        lineCard('mb-sets', 'set speed to 5', 1, { acceptable_slots: [0, 1, 2] }),
        lineCard('mb-sayh', 'say height', 2, { acceptable_slots: [1, 2] }),
        lineCard('mb-says', 'say speed', 3),
      ],
    }),
    // Challenge: will Nova say 4? (includes a say on an empty box)
    table({
      audio:
        'Tricky ones! Read each program. Will Nova say 4? Tap T for true or F for false. Watch the name tags: one program peeks in a box that was never filled.',
      headers: ['program', 'Nova says 4?'],
      rows: [
        ['set height to 4, say height', '____'],
        ['set speed to 4, say height', '____'],
        ['set height to 4, set speed to 1, say height', '____'],
        ['set speed to 4, set speed to 2, say speed', '____'],
      ],
      answers: [
        ['set height to 4, say height', 'T'],
        ['set speed to 4, say height', 'F'],
        ['set height to 4, set speed to 1, say height', 'T'],
        ['set speed to 4, set speed to 2, say speed', 'F'],
      ],
      hint: 'Find the box the say line names.',
    }),
    h1({
      text: 'Two boxes, no mix-ups!',
      accent: 'AMBER',
      audio:
        'Code Crew, you read two boxes at once, and you never mixed them up! Rocket is cheering, and Raven says we are one step closer to the auto-pilot bug. Tomorrow, Nova copies one box into another. Blast off!',
    }),
    body({
      paragraphs: [
        'Each box has its own name.',
        'A line only touches the box it names.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: each box has its own name, and a line only touches the box it names. Tomorrow we copy a box. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Tuesday: copy one box into another (`set speed to height`). A copy, not a
// move: the first box keeps its number.
// ---------------------------------------------------------------------------
const PROGRAM_TUE = ['set height to 4', 'set speed to height', 'say speed', 'say height'];
const PROGRAM_TUE_LATE = ['set height to 2', 'set speed to height', 'set height to 5', 'say speed'];

const tuesday = day({
  week: 2,
  label: 'Tuesday',
  title: 'Copy a box',
  minutes: 15,
  blocks: [
    h1({
      text: 'Copy a box!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Hello again, Code Crew! Rocket here, and I have an idea! What if one box could get its number from another box? Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a plan for a test ship.',
        'He wants its speed to match its height.',
        'He could write the same number two times.',
        'But Nova knows a faster way.',
        'A line can copy one box into another!',
        'Raven wonders if the first box goes empty.',
      ],
      audio:
        'Rocket has a plan for a test ship. He wants its speed to match its height. He could write the same number two times. But Nova knows a faster way. A line can copy one box into another! Raven wonders: does the first box go empty? Let us investigate.',
    }),
    // Warm-up: review Monday (two boxes, each keeps its own number).
    pickNext({
      title: 'Warm-up: two boxes',
      instructions: ['Check the name tags.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Yesterday you read two boxes at once. Each box keeps its own number. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 2. Set speed to 6. Say height. What does Nova say?',
          correct_audio: 'Yes! The say line names height, and height holds 2. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: which name tag is on the say line?',
          shown_steps: progCards('tw1', ['set height to 2', 'set speed to 6', 'say height']),
          choices: [
            sayChoice('tw1-6', '6'),
            sayChoice('tw1-2', '2', true),
            sayChoice('tw1-8', '8'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set speed to 3. Set height to 5. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed holds 3. Setting height did not touch it. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: follow only the speed box. Which line filled it?',
          shown_steps: progCards('tw2', ['set speed to 3', 'set height to 5', 'say speed']),
          choices: [
            sayChoice('tw2-5', '5'),
            sayChoice('tw2-3', '3', true),
            sayChoice('tw2-word', 'speed'),
          ],
        },
      ],
    }),
    h2({
      text: 'Copy one box into another',
      image: art(copyScene('height', 'speed', 4, { label: 'The number 4 is copied from the height box into the speed box' }), 'illustration'),
      image_alt: 'The number 4 is copied from the height box into the speed box',
      audio:
        'Here is a new kind of set line: set speed to height. This time there is no number at the end. There is a box name! Nova peeks in the height box, finds 4, writes a copy of 4 on a new paper, and puts it in the speed box.',
    }),
    body({
      paragraphs: [
        'Set speed to height copies a number.',
        'Nova peeks in the height box.',
        'Nova puts the same number in speed.',
      ],
      audio:
        'Set speed to height copies a number. Nova peeks in the height box, and puts the very same number in the speed box.',
    }),
    code({
      lines: PROGRAM_TUE,
      audio:
        'Read it with me. Line one: set height to 4. Line two: set speed to height. Line three: say speed. Line four: say height. What will Nova say on line three? And on line four?',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven says: let’s investigate. After line two, the speed box holds 4. But look closely at the height box. It still holds 4 too! A copy does not take the number away. So Nova says 4, and then 4 again.',
    }),
    body({
      paragraphs: [
        'Height still holds 4.',
        'A copy does not empty a box.',
        'Now both boxes hold 4!',
      ],
      audio:
        'Height still holds 4. A copy does not empty a box. Now both boxes hold 4, and Nova says 4 two times.',
    }),
    pickNext({
      title: 'Copy the box',
      instructions: ['Read every line.', 'Tap the answer.'],
      prompt:
        'Your turn! Each program copies a box. Read every line, then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 2. Set speed to height. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed got a copy of height, and height holds 2. Nova says 2!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Speed copies height. What went into height?',
          shown_steps: progCards('tm1', ['set height to 2', 'set speed to height', 'say speed']),
          choices: [
            sayChoice('tm1-word', 'height'),
            sayChoice('tm1-2', '2', true),
            sayChoice('tm1-4', '4'),
          ],
        },
        {
          round_audio: 'Round two. Set height to 5. Set speed to height. What does the speed box hold now?',
          correct_audio: 'Yes! The speed box holds a copy of 5. Great copying!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the last line has a box name at the end. Peek in that box.',
          shown_steps: progCards('tm2', ['set height to 5', 'set speed to height']),
          choices: [
            boxChoice('tm2-e', 'speed', ''),
            boxChoice('tm2-2', 'speed', 2),
            boxChoice('tm2-5', 'speed', 5, true),
          ],
        },
        {
          round_audio: 'Round three. Set height to 3. Set speed to height. Say height. What does Nova say?',
          correct_audio: 'Yes! A copy leaves the first box full. Height still holds 3. Copy master!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: when you copy a drawing, does the first drawing disappear?',
          shown_steps: progCards('tm3', ['set height to 3', 'set speed to height', 'say height']),
          choices: [
            sayChoice('tm3-0', '0'),
            sayChoice('tm3-6', '6'),
            sayChoice('tm3-3', '3', true),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a copy test.',
        'Speed must match height.',
        'Nova says speed, then lands.',
      ],
      audio:
        'Now build a copy test. Rocket wants the speed box to match the height box. Then Nova says speed, and lands.',
    }),
    pickSequence({
      title: 'Build a copy test',
      instructions: ['Read each card.', 'Fill, copy, say, then land.'],
      prompt:
        'Builder time! Put the four lines in order: fill height with 3, copy it into speed, say speed, and land last.',
      tryAgain:
        'Not yet, and that is how coders learn! Nova beeps: would you like a hint? Can Nova copy a box that is still empty?',
      correct:
        'You built it! Height gets 3, speed gets a copy of 3, Nova says 3, and lands. A perfect copy test!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('tb-set', 'set height to 3', 0),
        lineCard('tb-copy', 'set speed to height', 1),
        lineCard('tb-say', 'say speed', 2),
        lineCard('tb-land', 'land', 3),
      ],
    }),
    h2({
      text: 'The copy happens once',
      image: art(programScene(PROGRAM_TUE_LATE, { label: 'The program: set height to 2, set speed to height, set height to 5, say speed' }), 'illustration'),
      image_alt: 'The program: set height to 2, set speed to height, set height to 5, say speed',
      audio:
        'Look at this program. Line two copies height into speed. At that moment, height holds 2, so speed gets 2. Then line three swaps height to 5. Does speed change too? No! The copy happened on line two, and speed keeps its 2. So Nova says 2.',
    }),
    body({
      paragraphs: [
        'The copy happens when its line runs.',
        'Later lines about height do not reach speed.',
      ],
      audio:
        'The copy happens when its line runs. Later lines about height do not reach the speed box. Speed keeps the copy it got.',
    }),
    // Challenge: copy, then change one of the boxes.
    pickNext({
      title: 'Tricky copies!',
      instructions: ['Track both boxes.', 'Tap what Nova says.'],
      prompt:
        'Raven has two tricky copy programs for super readers. Track both boxes, line by line!',
      rounds: [
        {
          round_audio: 'Tricky one! Set height to 1. Set speed to height. Set height to 4. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed copied a 1 on line two. Swapping height later did not reach speed. Nova says 1!',
          try_again_audio: 'So sneaky! Nova beeps: here is a hint. What did height hold at the moment of the copy?',
          shown_steps: progCards('tk1', ['set height to 1', 'set speed to height', 'set height to 4', 'say speed']),
          choices: [
            sayChoice('tk1-4', '4'),
            sayChoice('tk1-5', '5'),
            sayChoice('tk1-1', '1', true),
          ],
        },
        {
          round_audio: 'Tricky two! Set height to 2. Set speed to height. Change speed by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! Change speed only touches speed. Height still holds 2. Name tag champion!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: which box does the change line name? Which box does Nova say?',
          shown_steps: progCards('tk2', ['set height to 2', 'set speed to height', 'change speed by 2', 'say height']),
          choices: [
            sayChoice('tk2-2', '2', true),
            sayChoice('tk2-4', '4'),
            sayChoice('tk2-0', '0'),
          ],
        },
      ],
    }),
    table({
      audio:
        'Last check! Read each program. At the end, does the speed box hold 4? Tap T for true or F for false.',
      headers: ['program', 'speed holds 4?'],
      rows: [
        ['set height to 4, set speed to height', '____'],
        ['set height to 2, set speed to height', '____'],
        ['set height to 4, set speed to height, change height by 1', '____'],
        ['set height to 4, set speed to height, change speed by 1', '____'],
      ],
      answers: [
        ['set height to 4, set speed to height', 'T'],
        ['set height to 2, set speed to height', 'F'],
        ['set height to 4, set speed to height, change height by 1', 'T'],
        ['set height to 4, set speed to height, change speed by 1', 'F'],
      ],
      hint: 'Speed keeps its copy unless a line names speed.',
    }),
    h1({
      text: 'You copied a box!',
      accent: 'AMBER',
      audio:
        'Code Crew, you copied a box! You found out that a copy leaves the first box full, and that the copy happens when its line runs. Raven is very proud. Tomorrow we find the line that makes the test ship drop. Blast off!',
    }),
    body({
      paragraphs: [
        'Set speed to height makes a copy.',
        'Height keeps its number too.',
        'See you tomorrow, Crew!',
      ],
      audio:
        'Remember: set speed to height makes a copy, and height keeps its number too. See you tomorrow, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Wednesday: lower a box (`lower height by 2`) takes away. Raven finds the
// lower line inside the auto-pilot: that line IS the drop. When it runs is
// still the mystery.
// ---------------------------------------------------------------------------
const PROGRAM_WED = ['set height to 5', 'lower height by 2', 'say height', 'land'];

const wednesday = day({
  week: 2,
  label: 'Wednesday',
  title: 'Lower the box',
  minutes: 15,
  blocks: [
    h1({
      text: 'Take some away!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew, Rocket here with a new puzzle! Last week, change added to a box. But can a line take some away? I have a guess. Let’s see what happens!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Raven reads the auto-pilot program very slowly.',
        'Deep inside, she finds a new kind of line.',
        'It says lower height by 2.',
        'Nova beeps. That line makes the ship drop!',
        'But why does it run at the same spot?',
        'Raven says there is always another clue.',
      ],
      audio:
        'Raven reads the auto-pilot program very slowly. Deep inside, she finds a new kind of line. It says: lower height by 2. Nova beeps. That line makes the ship drop! But why does it run at the very same spot, every flight? Raven smiles. There is always another clue.',
    }),
    // Warm-up: review Tuesday (copy a box).
    pickNext({
      title: 'Warm-up: copy a box',
      instructions: ['Read every line.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Yesterday you copied one box into another. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 6. Set speed to height. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed got a copy of 6. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: speed copies height. What is in height?',
          shown_steps: progCards('ww1', ['set height to 6', 'set speed to height', 'say speed']),
          choices: [
            sayChoice('ww1-6', '6', true),
            sayChoice('ww1-0', '0'),
            sayChoice('ww1-word', 'height'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 2. Set speed to height. Say height. What does Nova say?',
          correct_audio: 'Yes! A copy leaves height full. Nova says 2. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: does copying take the number out of the first box?',
          shown_steps: progCards('ww2', ['set height to 2', 'set speed to height', 'say height']),
          choices: [
            sayChoice('ww2-0', '0'),
            sayChoice('ww2-2', '2', true),
            sayChoice('ww2-4', '4'),
          ],
        },
      ],
    }),
    h2({
      text: 'Lower takes some away',
      image: art(lowerScene('height', 5, 2, 3, { label: 'The height box held 5, is lowered by 2, and now holds 3' }), 'illustration'),
      image_alt: 'The height box held 5, is lowered by 2, and now holds 3',
      audio:
        'Meet a new line: lower height by 2. It takes 2 away from the number already in the box. The box held 5. Take away 2. Now it holds 3.',
    }),
    body({
      paragraphs: [
        'Lower height by 2 takes 2 away.',
        'The box held 5.',
        'Now it holds 3.',
      ],
      audio:
        'Lower height by 2 takes 2 away from the box. The box held 5. Five take away two is three. Now it holds 3.',
    }),
    code({
      lines: PROGRAM_WED,
      audio:
        'Read it with me. Line one: set height to 5. Line two: lower height by 2. Line three: say height. Line four: land. Touch each line. What number will Nova say?',
    }),
    h2({
      text: 'Change or lower?',
      image: art(programScene(['change height by 2', 'lower height by 2'], { label: 'Two lines: change height by 2 and lower height by 2' }), 'illustration'),
      image_alt: 'Two lines: change height by 2 and lower height by 2',
      audio:
        'Raven asks: what do you notice about these two lines? They look almost the same! But the first word is different. Change adds to the box. Lower takes away from the box. Always read the first word carefully.',
    }),
    body({
      paragraphs: [
        'Change adds to the box.',
        'Lower takes away from the box.',
        'Read the first word carefully!',
      ],
      audio:
        'Change adds to the box. Lower takes away from the box. The first word tells you which one. Read it carefully!',
    }),
    pickNext({
      title: 'Lower the box',
      instructions: ['Track the box line by line.', 'Tap the answer.'],
      prompt:
        'Your turn! Track the box line by line. Watch for change and lower. Then tap the answer.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 6. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! 6 take away 2 is 4. Nova says 4. You lowered the box!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Lower takes away. Start at the set number and count back.',
          shown_steps: progCards('wm1', ['set height to 6', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('wm1-8', '8'),
            sayChoice('wm1-4', '4', true),
            sayChoice('wm1-6', '6'),
          ],
        },
        {
          round_audio: 'Round two. Set height to 4. Lower height by 1. Fly up height. How high does Nova fly?',
          correct_audio: 'Yes! The box went from 4 down to 3, so Nova flies up 3 spaces.',
          try_again_audio: 'Good thinking, keep going! Nova beeps: work out the box first. Then fly that many spaces.',
          shown_steps: progCards('wm2', ['set height to 4', 'lower height by 1', 'fly up height']),
          choices: [
            flyChoice('wm2-5', 5),
            flyChoice('wm2-4', 4),
            flyChoice('wm2-3', 3, true),
          ],
        },
        {
          round_audio: 'Round three, level up! Set height to 3. Change height by 2. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! Up 2 to 5, then down 2 to 3. Back where it started. Amazing tracking!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: one line adds and one line takes away. Track the box after each one.',
          shown_steps: progCards('wm3', ['set height to 3', 'change height by 2', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('wm3-3', '3', true),
            sayChoice('wm3-5', '5'),
            sayChoice('wm3-7', '7'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Build a flight up 3 spaces.',
        'Start the box at 5.',
        'Lower it before Nova flies. Then land.',
      ],
      audio:
        'Now build a flight up 3 spaces. Start the box at 5. Lower it by 2 before Nova flies. Then land.',
    }),
    pickSequence({
      title: 'Build a flight up 3',
      instructions: ['Start at 5, lower by 2, fly, land.'],
      prompt:
        'Builder time! Put the four lines in order so Nova flies up 3 spaces and then lands.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? The box needs a number before you can lower it.',
      correct:
        'You built it! The box starts at 5, lowers to 3, Nova flies up 3 spaces, and lands. Smooth flying!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        lineCard('wb-set', 'set height to 5', 0),
        lineCard('wb-lower', 'lower height by 2', 1),
        lineCard('wb-fly', 'fly up height', 2),
        lineCard('wb-land', 'land', 3),
      ],
    }),
    h2({
      text: 'Raven checks the drop',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven gets very quiet, thinking. The auto-pilot has a lower height by 2 line. When that line runs, the height box goes down by 2, and the ship flies lower. That is the drop! But WHEN does the line run? And why at the same spot every time? Raven writes the question in her notebook. We will keep investigating.',
    }),
    body({
      paragraphs: [
        'The lower line makes the drop.',
        'But when does that line run?',
        'Raven writes the question down.',
      ],
      audio:
        'The lower line makes the drop. But when does that line run, and why always at the same spot? Raven writes the question down. Great bug hunters ask great questions.',
    }),
    // Challenge: two boxes plus lower.
    pickNext({
      title: 'Tricky drops!',
      instructions: ['Track both boxes.', 'Tap what Nova says.'],
      prompt:
        'Raven has two tricky programs. They copy AND lower. Track both boxes carefully!',
      rounds: [
        {
          round_audio: 'Tricky one! Set height to 5. Set speed to height. Lower height by 2. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed copied 5 before the lower line ran, and lower height only touches height. Nova says 5!',
          try_again_audio: 'So sneaky! Nova beeps: which box does the lower line name? Which box does Nova say?',
          shown_steps: progCards('wk1', ['set height to 5', 'set speed to height', 'lower height by 2', 'say speed']),
          choices: [
            sayChoice('wk1-3', '3'),
            sayChoice('wk1-5', '5', true),
            sayChoice('wk1-7', '7'),
          ],
        },
        {
          round_audio: 'Tricky two! Set height to 4. Lower height by 2. Set speed to height. Say speed. What does Nova say?',
          correct_audio: 'Yes! This time the lower line ran first, so speed copied a 2. Order matters!',
          try_again_audio: 'Great try, this one is sneaky! Nova beeps: what did height hold at the moment of the copy?',
          shown_steps: progCards('wk2', ['set height to 4', 'lower height by 2', 'set speed to height', 'say speed']),
          choices: [
            sayChoice('wk2-4', '4'),
            sayChoice('wk2-6', '6'),
            sayChoice('wk2-2', '2', true),
          ],
        },
      ],
    }),
    table({
      audio:
        'Last check! Read each program. Will Nova say 3? Tap T for true or F for false. Watch for change and lower.',
      headers: ['program', 'Nova says 3?'],
      rows: [
        ['set height to 5, lower height by 2, say height', '____'],
        ['set height to 3, lower height by 2, say height', '____'],
        ['set height to 5, set speed to height, lower speed by 2, say speed', '____'],
        ['set height to 1, lower height by 2, say height', '____'],
      ],
      answers: [
        ['set height to 5, lower height by 2, say height', 'T'],
        ['set height to 3, lower height by 2, say height', 'F'],
        ['set height to 5, set speed to height, lower speed by 2, say speed', 'T'],
        ['set height to 1, change height by 2, say height', 'T'],
      ].map((r, i) => (i === 3 ? ['set height to 1, lower height by 2, say height', 'F'] : r)),
      hint: 'Lower takes away. Change adds.',
    }),
    h1({
      text: 'You lowered the box!',
      accent: 'AMBER',
      audio:
        'Code Crew, you lowered the box, and you found the line that makes the test ship drop! Now we need to find out WHEN it runs. Tomorrow, Raven shows you a two-column logbook. Blast off!',
    }),
    body({
      paragraphs: [
        'Change adds to a box.',
        'Lower takes away from a box.',
        'The lower line makes the drop.',
        'Great work, Crew!',
      ],
      audio:
        'Remember: change adds to a box, and lower takes away. The lower line makes the drop. Great work, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Thursday: the two-column logbook (what BOTH boxes hold after every line).
// ---------------------------------------------------------------------------
const PROGRAM_THU = ['set height to 4', 'set speed to height', 'lower height by 2', 'change speed by 1', 'say height'];
const THU_HEIGHT = ['4', '4', '2', '2', '2'];
const THU_SPEED = ['', '4', '4', '5', '5'];
const BUILD_THU = ['set height to 5', 'set speed to height', 'lower height by 2', 'say speed'];
const PROGRAM_THU_CHECK = ['set height to 2', 'set speed to height', 'change height by 3', 'lower speed by 1', 'say speed'];

const thursday = day({
  week: 2,
  label: 'Thursday',
  title: 'A two-column logbook',
  minutes: 15,
  blocks: [
    h1({
      text: 'Track two boxes!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Code Crew! Rocket here. Two boxes, copy lines, lower lines... my head is spinning! I have an idea: let’s write it all down. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket and Raven study the auto-pilot together.',
        'Two boxes change as the program runs.',
        'It is hard to keep track in your head.',
        'Raven opens her notebook.',
        'She draws a logbook with two columns.',
        'One column for height. One column for speed.',
      ],
      audio:
        'Rocket and Raven study the auto-pilot together. Two boxes change as the program runs. It is hard to keep track of everything in your head. So Raven opens her notebook. She draws a logbook with two columns. One column for height, and one column for speed.',
    }),
    // Warm-up: review Wednesday (lower takes away).
    pickNext({
      title: 'Warm-up: lower the box',
      instructions: ['Track the box.', 'Tap what Nova says.'],
      prompt:
        'Warm-up time! Yesterday you learned that lower takes away. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 7. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! 7 take away 2 is 5. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: lower takes away. Count back from the set number.',
          shown_steps: progCards('hw1', ['set height to 7', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('hw1-9', '9'),
            sayChoice('hw1-7', '7'),
            sayChoice('hw1-5', '5', true),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 2. Change height by 3. Lower height by 1. Say height. What does Nova say?',
          correct_audio: 'Yes! Up to 5, then down to 4. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: track the box after each line. One adds, one takes away.',
          shown_steps: progCards('hw2', ['set height to 2', 'change height by 3', 'lower height by 1', 'say height']),
          choices: [
            sayChoice('hw2-4', '4', true),
            sayChoice('hw2-6', '6'),
            sayChoice('hw2-5', '5'),
          ],
        },
      ],
    }),
    h2({
      text: 'A two-column logbook',
      image: art(twoTraceScene(PROGRAM_THU, ['height', 'speed'], THU_HEIGHT, THU_SPEED, { label: 'A logbook with a height column and a speed column for a five line program' }), 'scene'),
      image_alt: 'A logbook with a height column and a speed column',
      audio:
        'Nova projects Raven’s logbook as a hologram. Each row is one line of the program. The orange cells show what each box holds after that line runs. On row one, speed is still blank, because the speed box has no number yet.',
    }),
    body({
      paragraphs: [
        'Each row is one line of the program.',
        'Write what each box holds after it.',
        'An empty box stays blank.',
      ],
      audio:
        'Each row is one line of the program. Write what each box holds after that line runs. A box with no number yet stays blank.',
    }),
    code({
      lines: PROGRAM_THU,
      audio:
        'Here is the logbook program. Line one: set height to 4. Line two: set speed to height. Line three: lower height by 2. Line four: change speed by 1. Line five: say height. Follow the logbook row by row as I read.',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about the logbook? Each line changes one box at most. The other box just copies down from the row above. Line three only lowers height, so speed stays 4. Line four only changes speed, so height stays 2. Line five only peeks, so nothing changes, and Nova says 2.',
    }),
    body({
      paragraphs: [
        'Each line changes one box at most.',
        'The other box copies down unchanged.',
        'Nova says 2 at the end.',
      ],
      audio:
        'Each line changes one box at most. The other box copies down unchanged from the row above. At the end, height holds 2, so Nova says 2.',
    }),
    pickNext({
      title: 'Track both boxes',
      instructions: ['Keep a logbook in your head.', 'Tap what Nova says.'],
      prompt:
        'Your turn! Keep a two-column logbook in your head, or on paper. Track both boxes, then tap what Nova says.',
      rounds: [
        {
          round_audio: 'Round one. Set height to 3. Set speed to height. Change speed by 2. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed copied 3, then grew by 2 to 5. Nova says 5!',
          try_again_audio: 'That is okay, try again! Nova beeps: would you like a hint? Follow the speed column, row by row.',
          shown_steps: progCards('hm1', ['set height to 3', 'set speed to height', 'change speed by 2', 'say speed']),
          choices: [
            sayChoice('hm1-3', '3'),
            sayChoice('hm1-5', '5', true),
            sayChoice('hm1-2', '2'),
          ],
        },
        {
          round_audio: 'Round two. Set height to 6. Set speed to height. Lower height by 2. Say height. What does Nova say?',
          correct_audio: 'Yes! Height went from 6 down to 4. Speed kept its 6, but Nova asked for height. Nova says 4!',
          try_again_audio: 'Good thinking, keep going! Nova beeps: the say line names one box. Follow that column.',
          shown_steps: progCards('hm2', ['set height to 6', 'set speed to height', 'lower height by 2', 'say height']),
          choices: [
            sayChoice('hm2-6', '6'),
            sayChoice('hm2-2', '2'),
            sayChoice('hm2-4', '4', true),
          ],
        },
        {
          round_audio: 'Round three, five lines! Set speed to 1. Set height to 5. Set speed to height. Lower speed by 2. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed started at 1, got swapped for a copy of 5, then lowered to 3. Logbook legend!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: a copy swaps out the old number in speed. Track speed after every line.',
          shown_steps: progCards('hm3', ['set speed to 1', 'set height to 5', 'set speed to height', 'lower speed by 2', 'say speed']),
          choices: [
            sayChoice('hm3-3', '3', true),
            sayChoice('hm3-1', '1'),
            sayChoice('hm3-5', '5'),
          ],
        },
      ],
    }),
    body({
      paragraphs: [
        'Now build a program from a logbook.',
        'Match the numbers, row by row.',
      ],
      audio:
        'Now turn it around! Nova shows you a logbook, but the program lines are missing. Build the program that makes this logbook, row by row.',
    }),
    pickSequence({
      title: 'Match the logbook',
      instructions: ['Look at each row of the logbook.', 'Put the lines in that order.'],
      prompt:
        'Builder time! Read the logbook. Row one: height is 5. Row two: speed is 5 too. Row three: height drops to 3. Row four: nothing changes. Put the four lines in the order that matches.',
      tryAgain:
        'Not yet, and that is okay! Nova beeps: would you like a hint? Look at which box changes on each row. Which card changes that box?',
      correct:
        'You built it! Fill height with 5, copy it into speed, lower height to 3, and Nova says speed. That is 5. Your program matches the logbook!',
      scene: art(twoTraceScene(['line 1', 'line 2', 'line 3', 'line 4'], ['height', 'speed'], ['5', '5', '3', '3'], ['', '5', '5', '5'], { label: 'A logbook: height 5, 5, 3, 3 and speed blank, 5, 5, 5' }), 'scene'),
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: BUILD_THU.map((l, i) => lineCard(`hb-${i + 1}`, l, i)),
    }),
    h2({
      text: 'Logbook check',
      image: charArt('nova-hint'),
      image_alt: charAlt('nova-hint'),
      audio:
        'Nova wrote a logbook for a new program, but Nova wants you to check it. Bug hunters check every row. Is each number right?',
    }),
    body({
      paragraphs: [
        'Nova wrote a logbook.',
        'Check every row. Is it right?',
      ],
      audio:
        'Nova wrote a logbook. Check every row, one at a time. Is each number right?',
    }),
    code({
      lines: PROGRAM_THU_CHECK,
      audio:
        'Here is the program. Line one: set height to 2. Line two: set speed to height. Line three: change height by 3. Line four: lower speed by 1. Line five: say speed. Track both boxes after every line.',
    }),
    // Challenge: check Nova's two-column logbook row by row.
    table({
      audio:
        'Logbook check! For each row, are BOTH numbers right? Tap T for true or F for false.',
      headers: ['after', 'height', 'speed', 'true?'],
      rows: [
        ['line 1', '2', 'blank', '____'],
        ['line 2', '2', '2', '____'],
        ['line 3', '5', '5', '____'],
        ['line 4', '5', '1', '____'],
      ],
      answers: [
        ['line 1', '2', 'blank', 'T'],
        ['line 2', '2', '2', 'T'],
        ['line 3', '5', '5', 'F'],
        ['line 4', '5', '1', 'T'],
      ],
      hint: 'A line only changes the box it names.',
    }),
    h1({
      text: 'Logbook champions!',
      accent: 'AMBER',
      audio:
        'Code Crew, you kept a two-column logbook, you built a program from a logbook, and you checked Nova’s logbook like a real bug hunter! Tomorrow you write your own two-box flights. Blast off!',
    }),
    body({
      paragraphs: [
        'A logbook tracks both boxes.',
        'One row for every line.',
        'Tomorrow: your own flights!',
      ],
      audio:
        'Remember: a logbook tracks both boxes, one row for every line. Tomorrow you build your own flights. See you then!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Friday: two free flight builds (free_sequence: 5 cards, 4 slots, never
// gradable) with different card sets.
// ---------------------------------------------------------------------------
const EXAMPLE_FLIGHT = ['set height to 4', 'set speed to height', 'lower height by 2', 'fly up height', 'say speed', 'land'];

const friday = day({
  week: 2,
  label: 'Friday',
  title: 'Build two-box flights',
  minutes: 15,
  blocks: [
    h1({
      text: 'Flight day, Code Crew!',
      accent: 'GREEN',
      image: charArt('rocket'),
      image_alt: charAlt('rocket'),
      audio:
        'Flight day, Code Crew! Rocket here, and today is building day! You get to write your own two-box auto-pilot programs, and Nova will fly them. Let’s build it!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'Rocket has a surprise for the crew.',
        'Today you write two auto-pilot programs!',
        'You pick the lines. Nova flies them.',
        'There is no wrong flight today.',
        'Every flight teaches us something new.',
      ],
      audio:
        'Rocket has a surprise for the crew. Today, you write two auto-pilot programs! You pick the lines, and Nova flies them. There is no wrong flight today. Every flight teaches us something new.',
    }),
    // Warm-up: review Thursday (two boxes, tracked line by line).
    pickNext({
      title: 'Warm-up: track two boxes',
      instructions: ['Track both boxes.', 'Tap the answer.'],
      prompt:
        'Warm-up time! Yesterday you tracked two boxes with a logbook. Two quick rounds!',
      rounds: [
        {
          round_audio: 'Warm-up round one. Set height to 4. Set speed to height. Lower speed by 1. Say speed. What does Nova say?',
          correct_audio: 'Yes! Speed copied 4, then lowered to 3. Warmed up!',
          try_again_audio: 'Mistakes help us learn! Nova beeps: follow the speed box, line by line.',
          shown_steps: progCards('fw1', ['set height to 4', 'set speed to height', 'lower speed by 1', 'say speed']),
          choices: [
            sayChoice('fw1-4', '4'),
            sayChoice('fw1-3', '3', true),
            sayChoice('fw1-5', '5'),
          ],
        },
        {
          round_audio: 'Warm-up round two. Set height to 3. Change height by 2. Fly up height. How high does Nova fly?',
          correct_audio: 'Yes! The box grew to 5, so Nova flies up 5 spaces. Warm-up complete!',
          try_again_audio: 'Good try! Nova beeps: work out the box first, then fly.',
          shown_steps: progCards('fw2', ['set height to 3', 'change height by 2', 'fly up height']),
          choices: [
            flyChoice('fw2-5', 5, true),
            flyChoice('fw2-3', 3),
            flyChoice('fw2-2', 2),
          ],
        },
      ],
    }),
    h2({
      text: 'Rocket shows an example',
      image: art(programScene(EXAMPLE_FLIGHT, { label: 'Rocket example flight: set height to 4, set speed to height, lower height by 2, fly up height, say speed, land' }), 'illustration'),
      image_alt: 'Rocket example flight program with six lines',
      audio:
        'Before you build, Rocket shows you his own two-box flight. Six lines! Read them with me, top to bottom.',
    }),
    code({
      lines: EXAMPLE_FLIGHT,
      audio:
        'Line one: set height to 4. Line two: set speed to height. Now both boxes hold 4. Line three: lower height by 2. Height holds 2, speed still holds 4. Line four: fly up height. Nova flies up 2. Line five: say speed. Nova says 4. Line six: land. Your flights can be totally different!',
    }),
    body({
      paragraphs: [
        'Nova flies up 2 spaces.',
        'Then Nova says 4.',
        'Speed kept its copy of 4!',
      ],
      audio:
        'Nova flies up 2 spaces, because height was lowered. Then Nova says 4, because speed kept its copy of 4. Two boxes, two different numbers!',
    }),
    h2({
      text: 'What do you notice?',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven asks: what do you notice about today’s cards? Some cards fill a box. Some copy a box. Some lower a box. And some cards use a box. The order you pick changes what Nova does!',
    }),
    body({
      paragraphs: [
        'Some cards fill, copy, or lower a box.',
        'Some cards use a box.',
        'The order changes the flight!',
      ],
      audio:
        'Some cards fill, copy, or lower a box. Some cards use a box. The order you pick changes the whole flight. Try it and see!',
    }),
    h2({
      text: 'Nova will fly it',
      image: charArt('nova'),
      image_alt: charAlt('nova'),
      audio:
        'When your four lines are ready, press play. Nova reads your program top to bottom and flies every line, exactly as written. If a box is empty, Nova has nothing to use. That is a clue, not a mistake!',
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
      title: 'Build a two-box flight',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Builder time! Drag any four cards into the four line slots, in any order you like. Then press play and Nova will fly your program.',
      playIntro: 'Nova reads your two-box auto-pilot program from the top. Here comes your flight!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f-set', label: 'set height to 5', say: 'Set height to 5! Nova puts 5 in the height box.', image: art(LINE('set height to 5'), 'card') },
        { id: 'f-copy', label: 'set speed to height', say: 'Set speed to height! Nova copies the height number into the speed box.', image: art(LINE('set speed to height'), 'card') },
        { id: 'f-lower', label: 'lower height by 2', say: 'Lower height by 2! Nova takes 2 away from the height box.', image: art(LINE('lower height by 2'), 'card') },
        { id: 'f-fly', label: 'fly up height', say: 'Fly up height! Nova peeks in the height box and flies up that many spaces.', image: art(LINE('fly up height'), 'card') },
        { id: 'f-say', label: 'say speed', say: 'Say speed! Nova peeks in the speed box and says the number out loud.', image: art(LINE('say speed'), 'card') },
      ],
    }),
    body({
      paragraphs: [
        'You wrote a two-box program!',
        'Did Nova fly the way you planned?',
        'If not, that is a clue. Try again!',
      ],
      audio:
        'You wrote a real two-box program! Did Nova fly the way you planned? If not, that is not a mistake to hide. That is a clue! Swap your cards and try again.',
    }),
    body({
      paragraphs: [
        'Flight number two!',
        'This ship has a fuel box.',
        'Copy fuel into count, then beep!',
      ],
      audio:
        'Here comes flight number two, with five new cards. This test ship has a fuel box that tells how much fuel is left. You can copy fuel into the count box, and Nova beeps count times!',
    }),
    freeSequence({
      title: 'Build flight number two',
      instructions: ['Drag four cards into the slots.', 'Press play to watch.'],
      prompt:
        'Flight two! Read your five new cards: set fuel to 4, lower fuel by 1, set count to fuel, beep count times, wiggle wings. Pick any four, put them in your order, and press play!',
      playIntro: 'Nova reads flight number two from the top. Here we go again!',
      slot_labels: ['line 1', 'line 2', 'line 3', 'line 4'],
      cards: [
        { id: 'f2-set', label: 'set fuel to 4', say: 'Set fuel to 4! Nova puts 4 in the fuel box.', image: art(LINE('set fuel to 4'), 'card') },
        { id: 'f2-lower', label: 'lower fuel by 1', say: 'Lower fuel by 1! Nova takes 1 away from the fuel box.', image: art(LINE('lower fuel by 1'), 'card') },
        { id: 'f2-copy', label: 'set count to fuel', say: 'Set count to fuel! Nova copies the fuel number into the count box.', image: art(LINE('set count to fuel'), 'card') },
        { id: 'f2-beep', label: 'beep count times', say: 'Beep count times! Nova peeks in the count box and beeps that many times.', image: art(LINE('beep count times'), 'card') },
        { id: 'f2-wiggle', label: 'wiggle wings', say: 'Wiggle wings! Nova wiggles both wings. So silly!', image: charArt('nova-hint') },
      ],
    }),
    h1({
      text: 'What a flight!',
      accent: 'AMBER',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'What a flight! Rocket is cheering, Raven is taking notes, and Nova is still doing loops. Remember what we found this week: the drop is made by a lower line. Next week we find out more about the auto-pilot. Tomorrow is Crew Quest day. Blast off!',
    }),
    body({
      paragraphs: [
        'You built two flight programs!',
        'Show someone your program.',
        'Tell them what each box holds.',
        'Tomorrow is Crew Quest day!',
      ],
      audio:
        'Coders build new things, and today you built two whole flight programs! Now go show someone your program. Read each line out loud, and tell them what each box holds. Tomorrow is Crew Quest day, no screen needed. See you then, Crew!',
    }),
  ],
});

// ---------------------------------------------------------------------------
// Saturday: Crew Quest (offline). Two paper memory boxes (two cups with name
// tags). The kid keeps both boxes while a grown-up acts out each line.
// ---------------------------------------------------------------------------
const PROGRAM_SAT = ['set height to 4', 'set speed to height', 'lower height by 2', 'clap height times', 'stomp speed times'];

const saturday = day({
  week: 2,
  label: 'Saturday',
  title: 'Crew Quest: two paper boxes',
  minutes: 15,
  blocks: [
    h1({
      text: 'Crew Quest time!',
      accent: 'GREEN',
      image: charArt('crew'),
      image_alt: charAlt('crew'),
      audio:
        'Crew Quest time! It is the weekend, Code Crew. This quest happens at home, with a grown-up. Today YOU keep two memory boxes, and your grown-up becomes the robot!',
    }),
    // STORY (narrated by ElevenLabs): plain sentences only.
    body({
      paragraphs: [
        'It is the weekend, Code Crew.',
        'Today you make two real memory boxes.',
        'You need two cups and some paper.',
        'You also need a grown-up helper.',
        'You keep the boxes. They act out the lines.',
      ],
      audio:
        'It is the weekend, Code Crew. Today you make two real memory boxes. You need two cups and some paper. You also need a grown-up helper. You keep the boxes, and they act out the lines.',
    }),
    h2({
      text: 'Make two memory boxes',
      image: art(twoBoxScene(['height', ''], ['speed', ''], { label: 'Two empty memory boxes named height and speed' }), 'illustration'),
      image_alt: 'Two empty memory boxes named height and speed',
      audio:
        'Here is how to make your memory boxes. Find two cups. Make a paper name tag that says height for one cup, and one that says speed for the other. Then write the numbers 1 to 5 on little papers. Make two of each number, so you can copy!',
    }),
    body({
      paragraphs: [
        'Find two cups.',
        'Tag one height. Tag one speed.',
        'Write 1 to 5 on little papers.',
        'Make two of each number.',
      ],
      audio:
        'Find two cups. Tag one height and one speed. Write 1 to 5 on little papers, and make two of each number, so you can copy a number into the other cup.',
    }),
    h2({
      text: 'The quest program',
      image: art(programScene(PROGRAM_SAT, { label: 'The quest program: set height to 4, set speed to height, lower height by 2, clap height times, stomp speed times' }), 'illustration'),
      image_alt: 'The quest program with five lines',
      audio:
        'Here is the quest program. Five lines. Read them with me first: set height to 4. Set speed to height. Lower height by 2. Clap height times. Stomp speed times.',
    }),
    code({
      lines: PROGRAM_SAT,
      audio:
        'Line one: set height to 4. Put a 4 paper in the height cup. Line two: set speed to height. Peek in height, and put another 4 paper in the speed cup. Line three: lower height by 2. Swap the height paper for a smaller number. Line four: your grown-up peeks in height and claps. Line five: your grown-up peeks in speed and stomps. How many claps? How many stomps?',
    }),
    body({
      paragraphs: [
        'Read each line out loud.',
        'You keep both cups up to date.',
        'Your grown-up peeks, then acts.',
      ],
      audio:
        'Read each line out loud. You keep both cups up to date. Your grown-up peeks in the cup the line names, and then acts it out.',
    }),
    h2({
      text: 'Raven says: look closely',
      image: charArt('raven'),
      image_alt: charAlt('raven'),
      audio:
        'Raven has a job for you. On line three, only the height cup changes. Take out the 4 and put in a 2. Leave the speed cup alone! Then watch closely. Your robot should clap 2 times, and stomp 4 times. Robots only do what is written!',
    }),
    body({
      paragraphs: [
        'Line three only changes height.',
        'Leave the speed cup alone.',
        'Count every clap and every stomp!',
      ],
      audio:
        'Line three only changes the height cup. Leave the speed cup alone. Then count every clap and every stomp out loud together!',
    }),
    h2({
      text: 'Level up: paper logbook',
      audio:
        'Want to level up your quest? Draw a logbook on paper with two columns: height and speed. After each line, write what each cup holds. Then swap two lines, like lines two and three, and run it again. Does the stomp count change? That is how bug hunters test an idea!',
    }),
    body({
      paragraphs: [
        'Draw a logbook with two columns.',
        'Then swap lines two and three.',
        'What changes? That is a clue!',
      ],
      audio:
        'Draw a logbook with two columns. Then swap lines two and three and run the program again. What changes? That is a clue, bug hunter!',
    }),
    partner({
      title: 'Crew Quest',
      body: [
        'Make two memory boxes with a grown-up.',
        'Read the program one line at a time.',
        'You keep both boxes up to date.',
        'See you Monday, Crew!',
      ],
      audio:
        'Quest started! Make two memory boxes, read the program one line at a time, and keep both boxes up to date while your grown-up claps and stomps. Have fun, and see you Monday, Crew!',
    }),
    h1({
      text: 'Quest started!',
      accent: 'AMBER',
      audio:
        'Quest started! Go find two cups, your papers, and your grown-up robot. Nova is cheering you on.',
    }),
    body({
      paragraphs: [
        'Keep both boxes. Read the lines.',
        'Count every clap and stomp.',
        'Have fun this weekend!',
      ],
      audio:
        'Keep both boxes and read the lines. Count every clap and stomp together. Have fun this weekend, Code Crew. On Monday, the auto-pilot hunt continues!',
    }),
  ],
});

export const week02 = week({
  num: 2,
  title: 'Two Boxes, One Ship',
  subtitle: 'Copy one box and lower another',
  concept:
    'A program can use two memory boxes, and a line only touches the box it names. A set line with a box name copies that number into another box, a lower line takes away from a box, and a two-column logbook tracks both boxes after every line.',
  // 1A-AP-09: model the way programs store and manipulate data with numbers
  // (two boxes, copying a box, lowering a box, the two-column logbook).
  // 1A-AP-10: develop programs with sequences (the builds and Friday flights).
  csta: ['1A-AP-09', '1A-AP-10'],
  // RF.2.4: read grade-level text with accuracy and fluency (every program
  // line and card is read by the kid). 2.OA.B.2: add and subtract within 20
  // mentally (change adds, lower takes away: 6 take away 2, 3 plus 2).
  ccss: ['CCSS.ELA-LITERACY.RF.2.4', 'CCSS.MATH.CONTENT.2.OA.B.2'],
  vocab: [
    { term: 'copy', def: 'Put the same number from one box into another box.' },
    { term: 'lower', def: 'Take away from the number already in the box.' },
    { term: 'logbook', def: 'A chart of what each box holds after every line.' },
  ],
  print_note:
    'Print this week so your coder can keep a two-column pencil logbook: one column for height and one for speed.',
  days: [monday, tuesday, wednesday, thursday, friday, saturday],
});
