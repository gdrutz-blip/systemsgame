/*
 * Gear Up: the stops on the robot's track, in unit order.
 * Each stop belongs to one lesson of Unit 3: Systems in Action (Strand D).
 * A stop opens once the class has been taught up to that lesson.
 *
 * Lesson numbers follow the Systems in Action lesson files:
 *   Lessons 1 to 4: What Is a System? (Part 1)
 *   Lesson 5 is Check-In Quiz 1, and Lesson 14 is Check-In Quiz 2. Their stops are
 *   checkpoints that borrow questions from the lesson stops (nothing from the quizzes).
 *   Lessons 6 to 13 and 15: forces, work and machines (Part 2)
 *   Lessons 16 to 18: systems and society (Part 3)
 *   Lesson 19 is review stations. Lesson 20 is the unit test, and Lessons 21 to 26
 *   are the System Analysis Project, so they have no stop.
 *
 * Checkpoints (with a `from` list) borrow one question from each stop they name,
 * or `per` questions from each when the list is short.
 * detours: what happens to the robot when an answer knocks it off track.
 */
(function () {
  'use strict';
  var GU = window.GU = window.GU || {};

  GU.LAST_LESSON = 19;

  GU.STOPS = [
    {
      id: 'system', lesson: 1, icon: '🧩', name: 'System or Not?', topic: 'What a system is, and kinds of systems',
      lessonTitle: 'What Is a System?',
      intro: 'Your robot rolls onto the workshop floor. First question: what makes something a system?',
      detours: [
        'The robot tried to sort a rock as a system. One object with nothing working together isn’t a system.',
        'The robot took a bike apart and forgot the chain. The pedals spin, but nothing moves.'
      ]
    },
    {
      id: 'io', lesson: 2, icon: '🔁', name: 'In and Out', topic: 'Purpose, inputs and outputs',
      lessonTitle: 'Purpose, Inputs and Outputs',
      intro: 'Every system has a job. Something goes in, and something comes out, wanted or not.',
      detours: [
        'The robot listed the bread slot as a toaster input. A part isn’t an input: inputs go in and get used or changed.',
        'The robot got warm like a phone charger. That heat is an unintended output.'
      ]
    },
    {
      id: 'parts', lesson: 3, icon: '🔩', name: 'Parts and Steps', topic: 'Components, processes and safety',
      lessonTitle: 'Processes and Components',
      intro: 'Look inside a system: the parts (components) and the steps (processes), including the ones that keep people safe.',
      detours: [
        'The robot walked into a light curtain, and the robot arm stopped. That safety part did its job.',
        'The robot’s chain snapped. The pedals spin, but the wheel won’t turn.'
      ]
    },
    {
      id: 'productive', lesson: 4, icon: '🏭', name: 'The Assembly Line', topic: 'Productivity in industries',
      lessonTitle: 'Systems That Boost Productivity',
      intro: 'The robot joins an assembly line. How much can a system produce in a given time, and who wins or loses?',
      detours: [
        'One slow station backed up the whole assembly line.',
        'The robot steered the tractor by hand and left gaps all across the field.'
      ]
    },
    {
      id: 'checkpoint', lesson: 5, icon: '🛟', name: 'Quiz Checkpoint', topic: 'Mixed review of Lessons 1 to 4',
      lessonTitle: 'Check-In Quiz 1', boss: true, per: 2, from: ['system', 'io', 'parts', 'productive'],
      intro: 'Quiz coming up. The Checkpoint mixes two questions from each of the first four stops.',
      detours: [
        'The robot took a wrong turn on the factory floor.',
        'The robot needs a quick tune-up. Try again.'
      ]
    },
    {
      id: 'weight', lesson: 6, icon: '⚖️', name: 'Mass or Weight?', topic: 'Force, mass and weight',
      lessonTitle: 'Force, Mass and Weight',
      intro: 'Pushes and pulls, kilograms and newtons. Gravity pulls on every kilogram with 9.8 N.',
      detours: [
        'The robot gave its weight in kilograms. Weight is a force, so it’s measured in newtons.',
        'The robot hung too much on the spring scale. An over-stretched spring gives wrong readings.'
      ]
    },
    {
      id: 'work', lesson: 7, icon: '💪', name: 'Is It Really Work?', topic: 'Science words and W = F × d',
      lessonTitle: 'Is It Really Work?',
      intro: 'In science, work means a force moves something. Feeling tired doesn’t count.',
      detours: [
        'The robot pushed on a brick wall all day. The wall didn’t move, so no work was done.',
        'The robot wrote its answer in N/m. Work is measured in joules.'
      ]
    },
    {
      id: 'worklab', lesson: 8, icon: '🎒', name: 'The Work Lab', topic: 'Measuring work with a spring scale',
      lessonTitle: 'How Much Work Does It Take? Lab',
      intro: 'Spring scale in one hand, metre stick in the other. How much work do everyday tasks take?',
      detours: [
        'The robot read the spring scale at the first jerk, not while pulling at a steady speed.',
        'The robot forgot to change centimetres to metres.'
      ]
    },
    {
      id: 'problems', lesson: 9, icon: '🧮', name: 'Work Problems', topic: 'Solving work problems with GRASS',
      lessonTitle: 'Work Problems',
      intro: 'Given, Required, Analysis, Solution, Statement. Watch your units and the no-work traps.',
      detours: [
        'The robot used kilograms as if they were newtons. Find the weight first.',
        'The robot fell into a no-work trap: nothing moved.'
      ]
    },
    {
      id: 'machines', lesson: 10, icon: '⚙️', name: 'Six Simple Machines', topic: 'Simple machines and lever classes',
      lessonTitle: 'Six Simple Machines',
      intro: 'Lever, inclined plane, wedge, screw, pulley, wheel and axle. Every machine is built from these six.',
      detours: [
        'The robot looked for the fulcrum in the wrong place.',
        'The robot tried to split a log with a pulley. Wrong machine!'
      ]
    },
    {
      id: 'ma', lesson: 11, icon: '🏗️', name: 'Mechanical Advantage', topic: 'MA = output force ÷ input force',
      lessonTitle: 'Mechanical Advantage',
      intro: 'How many times does a machine multiply your force? Divide the output force by the input force.',
      detours: [
        'The robot divided the wrong way and got an MA smaller than 1 for a crowbar.',
        'The robot gave its MA in newtons. MA has no units.'
      ]
    },
    {
      id: 'lever', lesson: 12, icon: '📏', name: 'Lever Lab', topic: 'Effort arms and MA',
      lessonTitle: 'Lever Lab',
      intro: 'A metre stick, a pencil fulcrum and a spring scale. What happens to the MA as the effort arm gets longer?',
      detours: [
        'The robot moved the fulcrum in the middle of the lab. That isn’t a fair test.',
        'The robot pulled the scale sideways and got a strange reading.'
      ]
    },
    {
      id: 'ramp', lesson: 13, icon: '🚚', name: 'Ramp and Pulley Lab', topic: 'Ramps, pulleys and work in vs. work out',
      lessonTitle: 'Ramp and Pulley Lab',
      intro: 'Pull a cart up ramps of different lengths. Less force, but how much farther?',
      detours: [
        'The cart rolled back down the ramp. Keep a hand ready!',
        'The robot picked the short, steep ramp. That takes a lot more force.'
      ]
    },
    {
      id: 'checkpoint2', lesson: 14, icon: '🧰', name: 'Second Checkpoint', topic: 'Mixed review of Lessons 6 to 13',
      lessonTitle: 'Check-In Quiz 2', boss: true,
      from: ['weight', 'work', 'worklab', 'problems', 'machines', 'ma', 'lever', 'ramp'],
      intro: 'Quiz 2 is about forces, work and machines. This checkpoint mixes one question from each stop since Lesson 6.',
      detours: [
        'The robot’s battery is low. Recharge and try again.',
        'The robot dropped a bolt. Pick it up and keep going.'
      ]
    },
    {
      id: 'friction', lesson: 15, icon: '🔥', name: 'Friction Fix-It', topic: 'Friction, heat and efficiency',
      lessonTitle: 'Friction, Heat and Efficiency',
      intro: 'Rub your hands together. Friction turns some energy into heat, and that makes machines less efficient.',
      detours: [
        'The robot’s gears are squeaking and getting hot. Time for some oil.',
        'The robot is sliding instead of rolling. Friction is slowing it down.'
      ]
    },
    {
      id: 'change', lesson: 16, icon: '⏳', name: 'Then and Now', topic: 'How systems change over time',
      lessonTitle: 'How Systems Change Over Time',
      intro: 'The need stays the same, but the system that meets it changes. What pushes the change?',
      detours: [
        'The robot went back to 1990 and is reading a paper map.',
        'The robot put the timeline cards out of order.'
      ]
    },
    {
      id: 'auto', lesson: 17, icon: '🚕', name: 'Who’s Driving?', topic: 'Automation and its impacts',
      lessonTitle: 'Automation: Who Wins, Who Loses?',
      intro: 'Machines, computers and robots doing tasks with little or no human help. Who wins, and who loses?',
      detours: [
        'Snow covered the lane lines, and the robot’s sensors lost the road.',
        'A software bug made the robot repeat the same mistake again and again.'
      ]
    },
    {
      id: 'alt', lesson: 18, icon: '🚲', name: 'Another Way', topic: 'Alternatives and stakeholders',
      lessonTitle: 'Another Way to Meet the Need',
      intro: 'There is often more than one way to meet a need. It depends on who you ask.',
      detours: [
        'The robot listened to only one stakeholder.',
        'The robot forgot about the trade-off.'
      ]
    },
    {
      id: 'home', lesson: 19, icon: '🏁', name: 'Final Inspection', topic: 'Review stations and the whole unit',
      lessonTitle: 'Review Stations', boss: true, from: 'all',
      intro: 'The last stop. Read the lab data, try a review-station question, then a mix from the whole unit.',
      detours: [
        'The robot circled the inspection station once more. One more try.',
        'Final checks take time. Keep going: the finish line is close.'
      ]
    }
  ];

  GU.stopById = function (id) {
    for (var i = 0; i < GU.STOPS.length; i++) if (GU.STOPS[i].id === id) return GU.STOPS[i];
    return null;
  };
})();
