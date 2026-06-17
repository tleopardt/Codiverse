import type { Course } from '@/services/types';

export const COURSES: Course[] = [
  {
    id: 'python-basics',
    language: 'python',
    title: 'Python Basics',
    theme: 'forest',
    icon: '🐍',
    steps: [
      {
        id: 'py-01',
        index: 0,
        title: 'Hello World',
        coinReward: 20,
        lesson: {
          type: 'fill-blank',
          prompt: 'Print "Hello, World!" to the screen.',
          language: 'python',
          expectedOutput: 'Hello, World!',
          solution: 'print("Hello, World!")',
          hint: 'Use the print() function with your text inside quotes.',
          blanks: ['print', 'Hello, World!'],
          learn: {
            how: 'print() sends text to the console. Python reads your code top-to-bottom and runs each line.',
            why: "Output is how you communicate results from your program — it's the first step to seeing your code actually do something.",
            usedFor:
              'Debugging values, showing users results, logging program status.',
          },
        },
      },
      {
        id: 'py-02',
        index: 1,
        title: 'Variables',
        coinReward: 20,
        lesson: {
          type: 'fill-blank',
          prompt:
            'Create a variable called `name` with the value "Python" and print it.',
          language: 'python',
          expectedOutput: 'Python',
          solution: 'name = "Python"\nprint(name)',
          hint: 'Assign a value with = and then print the variable name.',
          blanks: ['name', 'Python', 'print', 'name'],
          learn: {
            how: 'A variable is a named container. Create one with name = value. Python figures out the type automatically.',
            why: "Without variables you'd repeat every value everywhere. Variables make code flexible and reusable.",
            usedFor:
              'Storing user names, scores, settings — any value that might change or get reused.',
          },
        },
      },
      {
        id: 'py-03',
        index: 2,
        title: 'Numbers',
        coinReward: 20,
        lesson: {
          type: 'arrange',
          prompt: 'Arrange the code blocks to add 3 + 5 and print the result.',
          language: 'python',
          expectedOutput: '8',
          solution: 'result = 3 + 5\nprint(result)',
          hint: 'First calculate, then print.',
          blocks: ['print(result)', 'result = 3 + 5'],
          learn: {
            how: 'Python can do math directly: + add, - subtract, * multiply, / divide. Store the result in a variable.',
            why: 'Arithmetic is the core of most programs — prices, scores, coordinates, physics all rely on numbers.',
            usedFor:
              'Game scores, price calculations, data analysis, animation coordinates.',
          },
        },
      },
      {
        id: 'py-04',
        index: 3,
        title: 'Strings',
        coinReward: 25,
        lesson: {
          type: 'free-code',
          prompt:
            'Create two variables: `first = "Hello"` and `last = "World"`. Print them joined with a space.',
          language: 'python',
          expectedOutput: 'Hello World',
          solution:
            'first = "Hello"\nlast = "World"\nprint(first + " " + last)',
          hint: 'You can join strings with the + operator.',
          learn: {
            how: 'Text in Python is called a string, wrapped in quotes. Join strings with + — but add spaces explicitly.',
            why: 'Almost every app shows text — messages, labels, names. String manipulation is an everyday skill.',
            usedFor:
              'User greetings, display messages, building URLs, file names.',
          },
        },
      },
      {
        id: 'py-05',
        index: 4,
        title: 'If / Else',
        coinReward: 25,
        lesson: {
          type: 'free-code',
          prompt:
            'Write code: if 10 > 5 is true, print "Yes". Otherwise print "No".',
          language: 'python',
          expectedOutput: 'Yes',
          solution: 'if 10 > 5:\n    print("Yes")\nelse:\n    print("No")',
          hint: 'Use if/else with a colon and indent the body with 4 spaces.',
          learn: {
            how: "if checks a condition — if it's True the indented block runs. else handles the False case. Indentation is required.",
            why: 'Real programs react differently based on input or state. if/else is the building block of all decision-making logic.',
            usedFor:
              'Login checks, form validation, game rules, showing or hiding UI elements.',
          },
        },
      },
      {
        id: 'py-06',
        index: 5,
        title: 'Lists',
        coinReward: 25,
        lesson: {
          type: 'free-code',
          prompt:
            'Create a list `fruits = ["apple", "banana", "cherry"]` and print the second item.',
          language: 'python',
          expectedOutput: 'banana',
          solution: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits[1])',
          hint: 'Lists are zero-indexed, so the second item is at index 1.',
          learn: {
            how: 'A list holds multiple values in order: [item1, item2, item3]. Access items by index starting at 0.',
            why: 'Apps work with collections — product lists, user feeds, search results. Lists handle all of that.',
            usedFor:
              'Shopping carts, leaderboards, playlists, any group of related items.',
          },
        },
      },
      {
        id: 'py-07',
        index: 6,
        title: 'Loops',
        coinReward: 30,
        lesson: {
          type: 'free-code',
          prompt: 'Print the numbers 1 to 3 using a for loop.',
          language: 'python',
          expectedOutput: '1\n2\n3',
          solution: 'for i in range(1, 4):\n    print(i)',
          hint: 'range(1, 4) gives you 1, 2, 3.',
          learn: {
            how: 'for repeats code for each item in a sequence. range(1, 4) generates 1, 2, 3 — the upper bound is excluded.',
            why: "Automation is coding's superpower. Loops let you process hundreds of items with just a few lines.",
            usedFor:
              'Processing list items, sending bulk emails, drawing repeated shapes, animations.',
          },
        },
      },
      {
        id: 'py-08',
        index: 7,
        title: 'Functions',
        coinReward: 30,
        lesson: {
          type: 'free-code',
          prompt:
            'Define a function `greet(name)` that prints "Hi, {name}!" then call it with "Ada".',
          language: 'python',
          expectedOutput: 'Hi, Ada!',
          solution:
            'def greet(name):\n    print(f"Hi, {name}!")\n\ngreet("Ada")',
          hint: 'Use def to declare a function, then call it by its name.',
          learn: {
            how: 'def creates a named block of code. Give it parameters to accept input. Call it by name wherever you need it.',
            why: 'Functions prevent copy-pasting the same code. Write once, use everywhere — this is the DRY principle.',
            usedFor:
              'Reusable utilities, event handlers, breaking big problems into small named pieces.',
          },
        },
      },
    ],
  },
  {
    id: 'js-basics',
    language: 'javascript',
    title: 'JavaScript Basics',
    theme: 'desert',
    icon: '⚡',
    steps: [
      {
        id: 'js-01',
        index: 0,
        title: 'Hello World',
        coinReward: 20,
        lesson: {
          type: 'fill-blank',
          prompt: 'Print "Hello, World!" to the console.',
          language: 'javascript',
          expectedOutput: 'Hello, World!',
          solution: 'console.log("Hello, World!")',
          hint: 'Use console.log() with your text inside quotes.',
          blanks: ['console.log', 'Hello, World!'],
          learn: {
            how: 'console.log() prints to the browser console (F12) or Node.js terminal. JS runs each statement in order.',
            why: "The console is your main debugging tool. Every JS developer uses it constantly to see what's happening.",
            usedFor:
              'Debugging values, checking app flow, printing API responses during development.',
          },
        },
      },
      {
        id: 'js-02',
        index: 1,
        title: 'Variables',
        coinReward: 20,
        lesson: {
          type: 'free-code',
          prompt:
            'Declare a variable `name` with the value "JavaScript" using let, then log it.',
          language: 'javascript',
          expectedOutput: 'JavaScript',
          solution: 'let name = "JavaScript";\nconsole.log(name);',
          hint: 'Use let to declare a variable.',
          learn: {
            how: 'let declares a variable that can be reassigned. const is for values that never change. Both replace old var.',
            why: 'Variables are how you pass data around your program — from user input to calculations to the screen.',
            usedFor:
              'User input, counters, fetched data, any value your app needs to remember and reuse.',
          },
        },
      },
    ],
  },
];

export const STORE_ITEMS = [
  {
    id: 'hair-01',
    slot: 'hair' as const,
    name: 'Blue Cap',
    price: 80,
    asset: 'hair_blue_cap',
    preview: '🧢',
  },
  {
    id: 'hair-02',
    slot: 'hair' as const,
    name: 'Cool Beanie',
    price: 120,
    asset: 'hair_beanie',
    preview: '🎩',
  },
  {
    id: 'bag-01',
    slot: 'bag' as const,
    name: 'Yellow Backpack',
    price: 100,
    asset: 'bag_yellow',
    preview: '🎒',
  },
  {
    id: 'top-01',
    slot: 'top' as const,
    name: 'Hoodie Blue',
    price: 150,
    asset: 'top_hoodie_blue',
    preview: '👕',
  },
  {
    id: 'top-02',
    slot: 'top' as const,
    name: 'Striped Tee',
    price: 90,
    asset: 'top_striped',
    preview: '👚',
  },
  {
    id: 'shoes-01',
    slot: 'shoes' as const,
    name: 'Sneakers',
    price: 120,
    asset: 'shoes_sneakers',
    preview: '👟',
  },
];

export const MOCK_RANKING = [
  {
    rank: 1,
    userId: 'u1',
    name: 'AvaScript',
    xp: 4200,
    coins: 890,
    equippedItems: {},
  },
  {
    rank: 2,
    userId: 'u2',
    name: 'PyMaster',
    xp: 3800,
    coins: 720,
    equippedItems: {},
  },
  {
    rank: 3,
    userId: 'u3',
    name: 'TsWizard',
    xp: 3100,
    coins: 540,
    equippedItems: {},
  },
  {
    rank: 4,
    userId: 'u4',
    name: 'CodeNinja',
    xp: 2700,
    coins: 410,
    equippedItems: {},
  },
  {
    rank: 5,
    userId: 'u5',
    name: 'DartFire',
    xp: 2200,
    coins: 300,
    equippedItems: {},
  },
  {
    rank: 6,
    userId: 'u6',
    name: 'DevKid',
    xp: 1900,
    coins: 250,
    equippedItems: {},
  },
  {
    rank: 7,
    userId: 'u7',
    name: 'PHPLegend',
    xp: 1500,
    coins: 180,
    equippedItems: {},
  },
  {
    rank: 8,
    userId: 'u8',
    name: 'ByteMe',
    xp: 1200,
    coins: 140,
    equippedItems: {},
  },
  {
    rank: 9,
    userId: 'u9',
    name: 'LoopKing',
    xp: 900,
    coins: 90,
    equippedItems: {},
  },
  {
    rank: 10,
    userId: 'u10',
    name: 'NullPilot',
    xp: 600,
    coins: 50,
    equippedItems: {},
  },
];
