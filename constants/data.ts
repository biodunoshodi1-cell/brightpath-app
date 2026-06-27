export interface RoutineTask {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  duration: number;
  time: string;
  category: "morning" | "afternoon" | "evening" | "school";
}

export interface PhonicsItem {
  letter: string;
  word: string;
  description: string;
  color: string;
  soundHint: string;
  examples: string[];
}

export interface PhonicsCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  items: PhonicsItem[];
}

export interface GameData {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  type: "movement" | "educational" | "reward";
  stages: number;
  route: string;
  tag: string;
}

export interface SubjectData {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  route: string;
}

export interface EmotionLevel {
  level: number;
  label: string;
  color: string;
  bgColor: string;
  face: string;
  description: string;
}

export interface CommunicationTopic {
  id: string;
  title: string;
  icon: string;
  color: string;
  shortDesc: string;
  fullExplanation: string;
  steps: string[];
  stepEmojis: string[];
  examplePhrases: string[];
  tip: string;
}

export const DEFAULT_ROUTINE: RoutineTask[] = [
  { id: "1", name: "Wake Up", icon: "sun", iconColor: "#FFD600", duration: 5, time: "07:00", category: "morning" },
  { id: "2", name: "Brush Teeth", icon: "smile", iconColor: "#00C896", duration: 5, time: "07:05", category: "morning" },
  { id: "3", name: "Get Dressed", icon: "star", iconColor: "#7C4DFF", duration: 10, time: "07:10", category: "morning" },
  { id: "4", name: "Eat Breakfast", icon: "coffee", iconColor: "#FF6B35", duration: 20, time: "07:20", category: "morning" },
  { id: "5", name: "School Time", icon: "book", iconColor: "#0091EA", duration: 180, time: "09:00", category: "school" },
  { id: "6", name: "Lunch", icon: "heart", iconColor: "#FF6B35", duration: 30, time: "12:00", category: "afternoon" },
  { id: "7", name: "Reading Time", icon: "book-open", iconColor: "#7C4DFF", duration: 30, time: "14:00", category: "afternoon" },
  { id: "8", name: "Outdoor Play", icon: "sun", iconColor: "#00C896", duration: 60, time: "15:30", category: "afternoon" },
  { id: "9", name: "Dinner", icon: "heart", iconColor: "#FF6B35", duration: 30, time: "18:00", category: "evening" },
  { id: "10", name: "Bath Time", icon: "droplet", iconColor: "#0091EA", duration: 20, time: "19:30", category: "evening" },
  { id: "11", name: "Story Time", icon: "book", iconColor: "#7C4DFF", duration: 20, time: "20:00", category: "evening" },
  { id: "12", name: "Bed Time", icon: "moon", iconColor: "#5C6BC0", duration: 0, time: "20:30", category: "evening" },
];

export const PHONICS_CATEGORIES: PhonicsCategory[] = [
  {
    id: "single",
    name: "Single Sounds",
    description: "Learn every alphabet sound A–Z",
    color: "#7C4DFF",
    icon: "type",
    items: [
      { letter: "A", word: "Apple", description: "Short a sound", color: "#FF4560", soundHint: "a, a, a", examples: ["Apple", "Ant", "Alligator", "Arrow", "Arm", "Axe", "Acorn", "Anchor", "Album", "Actor"] },
      { letter: "B", word: "Ball", description: "b sound", color: "#FF6B35", soundHint: "buh, buh, buh", examples: ["Ball", "Bear", "Boat", "Bee", "Book", "Banana", "Bell", "Bird", "Box", "Butterfly"] },
      { letter: "C", word: "Cat", description: "k sound", color: "#FFD600", soundHint: "k, k, k", examples: ["Cat", "Cup", "Cake", "Car", "Coat", "Candle", "Crab", "Carrot", "Cloud", "Corn"] },
      { letter: "D", word: "Dog", description: "d sound", color: "#00C896", soundHint: "duh, duh, duh", examples: ["Dog", "Duck", "Door", "Drum", "Dinosaur", "Diamond", "Doll", "Deer", "Dress", "Doughnut"] },
      { letter: "E", word: "Egg", description: "Short e sound", color: "#0091EA", soundHint: "e, e, e", examples: ["Egg", "Elephant", "Elf", "Elbow", "Engine", "Exit", "Envelope", "Edge", "Emerald", "Echo"] },
      { letter: "F", word: "Fish", description: "f sound", color: "#7C4DFF", soundHint: "f, f, f", examples: ["Fish", "Frog", "Flower", "Fox", "Fan", "Feather", "Flag", "Fire", "Fork", "Fruit"] },
      { letter: "G", word: "Goat", description: "g sound", color: "#E91E8C", soundHint: "guh, guh, guh", examples: ["Goat", "Gorilla", "Gate", "Gift", "Glue", "Grass", "Grapes", "Game", "Garden", "Gold"] },
      { letter: "H", word: "Hat", description: "h sound", color: "#FF4560", soundHint: "h, h, h", examples: ["Hat", "Horse", "House", "Hand", "Heart", "Honey", "Hill", "Horn", "Hug", "Hammer"] },
      { letter: "I", word: "Igloo", description: "Short i sound", color: "#FF6B35", soundHint: "ih, ih, ih", examples: ["Igloo", "Insect", "Ink", "Island", "Ill", "Inch", "Ivy", "Itch", "Into", "Iguana"] },
      { letter: "J", word: "Jam", description: "j sound", color: "#FFD600", soundHint: "juh, juh, juh", examples: ["Jam", "Jelly", "Jet", "Jump", "Jacket", "Juice", "Jar", "Jungle", "Jewel", "Jog"] },
      { letter: "K", word: "Kite", description: "k sound", color: "#00C896", soundHint: "k, k, k", examples: ["Kite", "King", "Koala", "Key", "Kitchen", "Kangaroo", "Kitten", "Kettle", "Kind", "Knee"] },
      { letter: "L", word: "Lion", description: "l sound", color: "#0091EA", soundHint: "l, l, l", examples: ["Lion", "Lamp", "Leaf", "Log", "Lemon", "Lizard", "Lock", "Ladder", "Lake", "Lunch"] },
      { letter: "M", word: "Moon", description: "m sound", color: "#7C4DFF", soundHint: "mmm, mmm", examples: ["Moon", "Monkey", "Map", "Milk", "Mouse", "Mango", "Mountain", "Magnet", "Medal", "Mud"] },
      { letter: "N", word: "Nest", description: "n sound", color: "#E91E8C", soundHint: "nnn, nnn", examples: ["Nest", "Net", "Nose", "Night", "Nail", "Nurse", "Needle", "Noodles", "Nut", "Number"] },
      { letter: "O", word: "Owl", description: "Short o sound", color: "#FF4560", soundHint: "o, o, o", examples: ["Owl", "Octopus", "Orange", "Otter", "Olive", "Opera", "Ox", "Oven", "Ogre", "Obstacle"] },
      { letter: "P", word: "Pig", description: "p sound", color: "#FF6B35", soundHint: "p, p, p", examples: ["Pig", "Parrot", "Pencil", "Pizza", "Panda", "Penguin", "Puddle", "Pot", "Pear", "Planet"] },
      { letter: "Q", word: "Queen", description: "kw sound", color: "#FFD600", soundHint: "kwuh, kwuh", examples: ["Queen", "Quilt", "Quiz", "Quick", "Quiet", "Quarter", "Quote", "Quest", "Queue", "Quack"] },
      { letter: "R", word: "Rain", description: "r sound", color: "#00C896", soundHint: "r, r, r", examples: ["Rain", "Rabbit", "Rainbow", "Robot", "River", "Ring", "Rose", "Rock", "Rocket", "Rope"] },
      { letter: "S", word: "Sun", description: "s sound", color: "#0091EA", soundHint: "sss, sss", examples: ["Sun", "Snake", "Star", "Sock", "Sheep", "Sandwich", "Ship", "Sand", "Seal", "Swing"] },
      { letter: "T", word: "Tree", description: "t sound", color: "#7C4DFF", soundHint: "t, t, t", examples: ["Tree", "Tiger", "Train", "Turtle", "Tap", "Tooth", "Table", "Tent", "Toast", "Towel"] },
      { letter: "U", word: "Umbrella", description: "Short u sound", color: "#E91E8C", soundHint: "uh, uh, uh", examples: ["Umbrella", "Under", "Uncle", "Ugly", "Upstairs", "Upset", "Untie", "Umpire", "Uniform", "Useful"] },
      { letter: "V", word: "Van", description: "v sound", color: "#FF4560", soundHint: "vvv, vvv", examples: ["Van", "Vest", "Violin", "Volcano", "Vase", "Vegetables", "Village", "Vine", "Voice", "Visit"] },
      { letter: "W", word: "Water", description: "w sound", color: "#0091EA", soundHint: "w, w, w", examples: ["Water", "Window", "Whale", "Wolf", "Worm", "Wagon", "Watch", "Witch", "Wings", "Walrus"] },
      { letter: "X", word: "X-ray", description: "ks sound", color: "#FF6B35", soundHint: "ks, ks, ks", examples: ["X-ray", "Fox", "Box", "Mix", "Six", "Ox", "Wax", "Fix", "Hex", "Taxi"] },
      { letter: "Y", word: "Yak", description: "y sound", color: "#FFD600", soundHint: "yuh, yuh, yuh", examples: ["Yak", "Yellow", "Yo-yo", "Yell", "Yarn", "Yard", "Year", "Yawn", "Yummy", "Yeast"] },
      { letter: "Z", word: "Zebra", description: "z sound", color: "#00C896", soundHint: "zzz, zzz", examples: ["Zebra", "Zoo", "Zero", "Zigzag", "Zipper", "Zone", "Zoom", "Zap", "Zinc", "Zucchini"] },
    ],
  },
  {
    id: "double",
    name: "Double Sounds",
    description: "Consonant blends — two sounds together",
    color: "#0091EA",
    icon: "layers",
    items: [
      { letter: "bl", word: "Blue", description: "bl blend", color: "#0091EA", soundHint: "blue, black, block, blow, blade", examples: ["Blue", "Black", "Block", "Blow", "Blade", "Blink", "Blaze", "Blank", "Blast", "Bloom"] },
      { letter: "br", word: "Brown", description: "br blend", color: "#795548", soundHint: "brown, bread, bright, broom, bridge", examples: ["Brown", "Bread", "Bright", "Broom", "Bridge", "Brick", "Brave", "Brush", "Breeze", "Branch"] },
      { letter: "cl", word: "Clock", description: "cl blend", color: "#7C4DFF", soundHint: "clock, cloud, clap, climb, clean", examples: ["Clock", "Cloud", "Clap", "Climb", "Cloth", "Class", "Claw", "Clay", "Clean", "Clever"] },
      { letter: "cr", word: "Crab", description: "cr blend", color: "#FF4560", soundHint: "crab, crown, crisp, cross, cream", examples: ["Crab", "Crown", "Crisp", "Cross", "Cream", "Cry", "Crawl", "Crack", "Crop", "Creek"] },
      { letter: "dr", word: "Drum", description: "dr blend", color: "#FF6B35", soundHint: "drum, dragon, draw, dream, drop", examples: ["Drum", "Dragon", "Draw", "Dream", "Drop", "Drive", "Dress", "Dry", "Drip", "Drown"] },
      { letter: "fl", word: "Flower", description: "fl blend", color: "#E91E8C", soundHint: "flower, flag, fly, flash, floor", examples: ["Flower", "Flag", "Fly", "Float", "Floor", "Flat", "Flash", "Flip", "Flock", "Fluffy"] },
      { letter: "fr", word: "Frog", description: "fr blend", color: "#00C896", soundHint: "frog, fruit, fresh, freeze, friend", examples: ["Frog", "Fruit", "Frame", "Fresh", "Frost", "Freeze", "Free", "Front", "Fry", "Friend"] },
      { letter: "gl", word: "Glasses", description: "gl blend", color: "#0091EA", soundHint: "glue, glow, glad, globe, glitter", examples: ["Glasses", "Glue", "Glow", "Glad", "Globe", "Glide", "Glitter", "Glove", "Glimpse", "Glen"] },
      { letter: "gr", word: "Grass", description: "gr blend", color: "#4CAF50", soundHint: "grass, grapes, grow, green, grin", examples: ["Grass", "Grapes", "Grow", "Green", "Ground", "Grin", "Grab", "Groan", "Great", "Grill"] },
      { letter: "pl", word: "Plane", description: "pl blend", color: "#7C4DFF", soundHint: "plane, play, plant, plum, plenty", examples: ["Plane", "Play", "Plant", "Plum", "Plus", "Plop", "Plead", "Plenty", "Plot", "Place"] },
      { letter: "pr", word: "Prince", description: "pr blend", color: "#FFD600", soundHint: "prince, prize, proud, pretty, press", examples: ["Prince", "Prize", "Pram", "Print", "Proud", "Pray", "Press", "Prep", "Prop", "Pretty"] },
      { letter: "sl", word: "Slide", description: "sl blend", color: "#FF6B35", soundHint: "slide, slim, sleep, slow, slimy", examples: ["Slide", "Slim", "Slap", "Sleep", "Slow", "Slimy", "Slip", "Slug", "Sled", "Sloth"] },
      { letter: "sm", word: "Smile", description: "sm blend", color: "#00C896", soundHint: "smile, small, smoke, smart, smooth", examples: ["Smile", "Small", "Smoke", "Smart", "Smooth", "Smell", "Smash", "Smear", "Smug", "Smock"] },
      { letter: "sn", word: "Snow", description: "sn blend", color: "#0091EA", soundHint: "snow, snake, snail, snap, sneeze", examples: ["Snow", "Snake", "Snail", "Snap", "Snore", "Snack", "Sneeze", "Sniff", "Snip", "Snug"] },
      { letter: "sp", word: "Spider", description: "sp blend", color: "#FF4560", soundHint: "spider, spin, spot, space, spoon", examples: ["Spider", "Spin", "Spot", "Space", "Spoon", "Splash", "Sport", "Spark", "Speed", "Spell"] },
      { letter: "st", word: "Star", description: "st blend", color: "#FFD600", soundHint: "star, stop, step, stone, stick", examples: ["Star", "Stop", "Step", "Stone", "Stick", "Storm", "Story", "Stamp", "Steel", "Straw"] },
      { letter: "sw", word: "Swan", description: "sw blend", color: "#E91E8C", soundHint: "swan, sweet, swim, swing, switch", examples: ["Swan", "Sweet", "Swim", "Swing", "Switch", "Swirl", "Sweep", "Swell", "Swamp", "Swift"] },
      { letter: "tr", word: "Train", description: "tr blend", color: "#FF6B35", soundHint: "train, tree, truck, trap, trip", examples: ["Train", "Tree", "Truck", "Trap", "Trip", "Try", "Track", "Tray", "Trim", "Trophy"] },
    ],
  },
  {
    id: "digraph",
    name: "Digraphs",
    description: "Two letters — one new sound",
    color: "#00C896",
    icon: "link",
    items: [
      { letter: "sh", word: "Shell", description: "sh sound", color: "#00C896", soundHint: "shell, ship, sheep, shark, shore", examples: ["Shell", "Ship", "Shoe", "Shop", "Shirt", "Sheep", "Shark", "Shed", "Shore", "Shadow"] },
      { letter: "ch", word: "Chair", description: "ch sound", color: "#FF6B35", soundHint: "chair, chip, cheese, cherry, chest", examples: ["Chair", "Chip", "Chess", "Chain", "Cheese", "Cherry", "Chest", "Church", "Chin", "Chop"] },
      { letter: "th", word: "Think", description: "th sound", color: "#7C4DFF", soundHint: "think, three, thank you, thumb, through", examples: ["Think", "Three", "Throw", "Thumb", "Thank", "Thunder", "Thick", "Thin", "Thread", "Through"] },
      { letter: "wh", word: "Wheel", description: "wh sound", color: "#0091EA", soundHint: "wheel, whale, white, where, whisper", examples: ["Wheel", "Whale", "White", "Whisper", "Where", "When", "While", "Whistle", "Wheat", "Whirl"] },
      { letter: "ph", word: "Phone", description: "ph says f", color: "#E91E8C", soundHint: "phone, photo, dolphin, elephant, trophy", examples: ["Phone", "Photo", "Phrase", "Phonics", "Dolphin", "Elephant", "Trophy", "Alphabet", "Graph", "Sphere"] },
      { letter: "ng", word: "Ring", description: "ng sound", color: "#FFD600", soundHint: "ring, song, king, sing, strong", examples: ["Ring", "Song", "King", "Sing", "Long", "Strong", "Thing", "Fling", "Spring", "Swing"] },
      { letter: "ck", word: "Duck", description: "ck says k", color: "#FF4560", soundHint: "duck, back, rock, sock, stack", examples: ["Duck", "Back", "Rock", "Sock", "Tick", "Kick", "Lick", "Pack", "Stack", "Truck"] },
      { letter: "qu", word: "Queen", description: "qu says kw", color: "#7C4DFF", soundHint: "queen, quick, quiet, quilt, quest", examples: ["Queen", "Quick", "Quilt", "Quiz", "Quiet", "Quarter", "Quest", "Quote", "Quack", "Queue"] },
    ],
  },
  {
    id: "vowel-digraph",
    name: "Vowel Sounds",
    description: "/ai/ /ee/ /oa/ /oo/ /oi/ /ou/ and more!",
    color: "#E91E8C",
    icon: "mic",
    items: [
      { letter: "ai", word: "Rain", description: "ay sound", color: "#E91E8C", soundHint: "rain, tail, snail, train, paint", examples: ["Rain", "Tail", "Snail", "Train", "Mail", "Sail", "Chain", "Brain", "Paint", "Grain"] },
      { letter: "ay", word: "Play", description: "ay sound", color: "#FF4560", soundHint: "play, stay, day, clay, stray", examples: ["Play", "Stay", "Day", "Say", "Way", "Clay", "Pray", "Gray", "Tray", "Stray"] },
      { letter: "ee", word: "Tree", description: "ee sound", color: "#00C896", soundHint: "tree, feet, seed, sleep, sweet", examples: ["Tree", "Feet", "Seed", "Sleep", "Green", "Feel", "Teeth", "Creek", "Sweet", "Cheek"] },
      { letter: "ea", word: "Eat", description: "ea says ee", color: "#4CAF50", soundHint: "eat, leaf, beach, teach, dream", examples: ["Eat", "Leaf", "Bead", "Meat", "Dream", "Beach", "Teach", "Reach", "Heat", "Cream"] },
      { letter: "oa", word: "Boat", description: "oh sound", color: "#FF6B35", soundHint: "boat, coat, toad, road, toast", examples: ["Boat", "Coat", "Toad", "Road", "Soap", "Goat", "Toast", "Float", "Groan", "Coach"] },
      { letter: "oo", word: "Moon", description: "long oo sound", color: "#7C4DFF", soundHint: "moon, food, pool, school, spoon", examples: ["Moon", "Food", "Pool", "Boot", "School", "Zoom", "Bloom", "Tooth", "Spoon", "Cool"] },
      { letter: "oo", word: "Book", description: "short oo sound", color: "#5C6BC0", soundHint: "book, cook, foot, good, wood", examples: ["Book", "Cook", "Foot", "Good", "Wood", "Took", "Hood", "Wool", "Brook", "Hook"] },
      { letter: "oi", word: "Coin", description: "oi sound", color: "#FF4560", soundHint: "coin, oil, soil, boil, voice", examples: ["Coin", "Oil", "Soil", "Boil", "Foil", "Join", "Point", "Voice", "Choice", "Moist"] },
      { letter: "oy", word: "Toy", description: "oi sound", color: "#FFD600", soundHint: "toy, boy, joy, royal, oyster", examples: ["Toy", "Boy", "Joy", "Enjoy", "Royal", "Annoy", "Oyster", "Loyal", "Ploy", "Coy"] },
      { letter: "ou", word: "Cloud", description: "ow sound", color: "#0091EA", soundHint: "cloud, found, shout, house, ground", examples: ["Cloud", "Found", "Round", "Shout", "Mouth", "House", "Mouse", "Sound", "Count", "Ground"] },
      { letter: "ow", word: "Cow", description: "ow sound", color: "#795548", soundHint: "cow, owl, town, down, crown", examples: ["Cow", "Owl", "Town", "Down", "Wow", "Growl", "Howl", "Crown", "Crowd", "Brown"] },
      { letter: "aw", word: "Paw", description: "aw sound", color: "#FF6B35", soundHint: "paw, saw, draw, claw, crawl", examples: ["Paw", "Saw", "Draw", "Claw", "Straw", "Crawl", "Yawn", "Hawk", "Jaw", "Raw"] },
      { letter: "ew", word: "New", description: "oo sound", color: "#00BCD4", soundHint: "new, flew, grew, brew, stew", examples: ["New", "Few", "Dew", "Flew", "Grew", "Brew", "Crew", "Drew", "Stew", "Threw"] },
      { letter: "ue", word: "Blue", description: "oo sound", color: "#3F51B5", soundHint: "blue, true, clue, glue, flute", examples: ["Blue", "True", "Clue", "Glue", "Flute", "Tube", "Rude", "Dune", "Cube", "Tune"] },
    ],
  },
  {
    id: "syllables",
    name: "Syllables",
    description: "Clap the beats in words",
    color: "#FF6B35",
    icon: "music",
    items: [
      { letter: "ap·ple", word: "Apple", description: "2 claps", color: "#FF4560", soundHint: "ap, ple. Apple.", examples: ["Table", "Happy", "Butter", "Castle", "Pencil", "Kitten", "Monkey", "Turtle", "Garden", "Candle"] },
      { letter: "but·ter·fly", word: "Butterfly", description: "3 claps", color: "#FF6B35", soundHint: "but, ter, fly. Butterfly.", examples: ["Elephant", "Banana", "Umbrella", "Kangaroo", "Caterpillar", "Strawberry", "Dinosaur", "Octopus", "Crocodile", "Pineapple"] },
      { letter: "el·e·phant", word: "Elephant", description: "3 claps", color: "#FFD600", soundHint: "el, e, phant. Elephant.", examples: ["Animals", "Wonderful", "Beautiful", "Ambulance", "Tomato", "Hamburger", "Computer", "Important", "Umbrella", "Adventure"] },
      { letter: "um·brel·la", word: "Umbrella", description: "3 claps", color: "#0091EA", soundHint: "um, brel, la. Umbrella.", examples: ["Volcano", "Family", "Strawberry", "Vegetable", "Animal", "Bicycle", "Hospital", "Library", "Saturday", "Yesterday"] },
      { letter: "ba·na·na", word: "Banana", description: "3 claps", color: "#FFD600", soundHint: "ba, na, na. Banana.", examples: ["Tomato", "Vanilla", "Pyjama", "Caterpillar", "Potato", "Umbrella", "Tomorrow", "Together", "Hamburger", "Spaghetti"] },
      { letter: "hap·py", word: "Happy", description: "2 claps", color: "#00C896", soundHint: "hap, py. Happy.", examples: ["Funny", "Sunny", "Silly", "Pretty", "Lucky", "Fluffy", "Muddy", "Daddy", "Mummy", "Bunny"] },
      { letter: "pen·cil", word: "Pencil", description: "2 claps", color: "#7C4DFF", soundHint: "pen, cil. Pencil.", examples: ["Magic", "Cabin", "Rabbit", "Picnic", "Basket", "Jacket", "Label", "Tiger", "Robot", "Seven"] },
      { letter: "gi·raffe", word: "Giraffe", description: "2 claps", color: "#FFD600", soundHint: "gi, raffe. Giraffe.", examples: ["Balloon", "Because", "Below", "Alone", "Inside", "Outside", "Afraid", "Today", "Tonight", "Awake"] },
      { letter: "choc·o·late", word: "Chocolate", description: "3 claps", color: "#795548", soundHint: "choc, o, late. Chocolate.", examples: ["Hospital", "Fantastic", "Excellent", "Imagine", "Important", "Understand", "Exciting", "Memories", "Favourite", "December"] },
      { letter: "com·pu·ter", word: "Computer", description: "3 claps", color: "#0091EA", soundHint: "com, pu, ter. Computer.", examples: ["October", "November", "December", "Remember", "September", "Deliver", "Together", "Adventure", "Discover", "However"] },
      { letter: "rain·bow", word: "Rainbow", description: "2 claps", color: "#E91E8C", soundHint: "rain, bow. Rainbow.", examples: ["Sunshine", "Starfish", "Bedtime", "Bedroom", "Cupcake", "Backpack", "Sandbox", "Lunchbox", "Notebook", "Snowflake"] },
      { letter: "sun·flow·er", word: "Sunflower", description: "3 claps", color: "#FFD600", soundHint: "sun, flow, er. Sunflower.", examples: ["Buttercup", "Blueberry", "Raspberry", "Strawberry", "Waterfall", "Butterfly", "Dragonfly", "Caterpillar", "Thunderstorm", "Peppermint"] },
    ],
  },
];

export const COMMUNICATION_TOPICS: CommunicationTopic[] = [
  {
    id: "i-want",
    title: "I Want...",
    icon: "gift",
    color: "#0091EA",
    shortDesc: "How to express what I need",
    fullExplanation: "When you want something, it is important to use words or signs to let people know. You can point, use pictures, or say the words. People will be happy to help when you communicate clearly!",
    steps: [
      "Think about what you want or need",
      "Look at the person you want to tell",
      "Say 'I want...' or 'Can I have...'",
      "Point to the thing if you can",
      "Wait for the person to respond",
      "Say thank you when you get help",
    ],
    stepEmojis: ["🤔", "👁️", "🗣️", "👉", "⏳", "🙏"],
    examplePhrases: ["I want water please", "Can I have a snack?", "I want to play outside", "I need help please", "Can I have a break?", "I would like more time"],
    tip: "It is always okay to ask for what you need. Asking is a superpower!",
  },
  {
    id: "i-feel",
    title: "I Feel...",
    icon: "heart",
    color: "#FF4560",
    shortDesc: "Talking about my feelings",
    fullExplanation: "Everyone has feelings — happy, sad, worried, angry, excited! Telling people how you feel helps them understand you and support you. All feelings are okay to have.",
    steps: [
      "Notice what is happening in your body",
      "Try to find the word for your feeling",
      "Say 'I feel...' to someone you trust",
      "Point to an emotion picture if words are hard",
      "Let the other person respond and help",
    ],
    stepEmojis: ["🧠", "🔍", "🗣️", "🖼️", "👂"],
    examplePhrases: ["I feel happy today", "I feel sad because...", "I feel worried about...", "I feel angry right now", "I feel excited!", "I feel overwhelmed"],
    tip: "Your feelings are always valid. Sharing them makes them easier to handle.",
  },
  {
    id: "please-thankyou",
    title: "Please and Thank You",
    icon: "thumbs-up",
    color: "#7C4DFF",
    shortDesc: "Being polite in conversation",
    fullExplanation: "Saying 'please' and 'thank you' shows people that you care about them. These magic words make other people feel good and they make you feel good too!",
    steps: [
      "Say 'please' when you ask for something",
      "Wait your turn patiently",
      "Say 'thank you' when you receive something",
      "Look at the person when you speak",
      "Smile if you can — it helps!",
    ],
    stepEmojis: ["🙏", "⏳", "🌟", "👁️", "😊"],
    examplePhrases: ["Can I have that please?", "Thank you very much!", "Please can you help me?", "Thank you for waiting", "Yes please!", "No thank you"],
    tip: "Please and thank you are two of the most important words. They show kindness.",
  },
  {
    id: "yes-no",
    title: "Yes and No",
    icon: "check-circle",
    color: "#00C896",
    shortDesc: "Agreeing and disagreeing clearly",
    fullExplanation: "Being able to say yes or no clearly is really important. It helps other people understand what you want and what you do not want. You always have the right to say no.",
    steps: [
      "Think about whether you want something or not",
      "Say 'yes' clearly when you agree or want it",
      "Say 'no' clearly when you do not want it",
      "You can also nod your head for yes",
      "You can shake your head for no",
      "If unsure, you can say 'maybe' or 'I need a moment'",
    ],
    stepEmojis: ["🤔", "✅", "❌", "👍", "👎", "💭"],
    examplePhrases: ["Yes, I would like that", "No thank you", "Yes please!", "No, I do not want that", "Maybe later", "I need to think about it"],
    tip: "Saying no is okay! You do not have to do things that make you uncomfortable.",
  },
  {
    id: "asking-questions",
    title: "Asking Questions",
    icon: "help-circle",
    color: "#FFD600",
    shortDesc: "How to find out what I need to know",
    fullExplanation: "Asking questions is how we learn and get help! There are special question words that help us ask different things. Questions start conversations and help us understand the world.",
    steps: [
      "Think about what you want to know",
      "Choose the right question word: Who, What, Where, When, Why, or How",
      "Make your sentence into a question",
      "Wait for the person to answer",
      "Say thank you for the answer",
      "Ask again if you did not understand",
    ],
    stepEmojis: ["🤔", "❓", "📝", "⏳", "🙏", "🔄"],
    examplePhrases: ["What is that?", "Where are we going?", "When will we get there?", "Why is that happening?", "How do I do this?", "Who is that person?"],
    tip: "There are no silly questions! Asking questions shows you are curious and smart.",
  },
  {
    id: "greeting",
    title: "Greeting People",
    icon: "smile",
    color: "#FF6B35",
    shortDesc: "Saying hello and goodbye",
    fullExplanation: "Greetings are how we start and end conversations. Different times of day have different greetings. Greetings make people feel seen and welcome.",
    steps: [
      "Look at the person you are greeting",
      "Use the right greeting for the time of day",
      "Say the person's name if you know it",
      "Wait for them to greet you back",
      "When leaving, say goodbye",
      "A wave or smile also works!",
    ],
    stepEmojis: ["👁️", "☀️", "📛", "⏳", "👋", "😊"],
    examplePhrases: ["Good morning!", "Hello! How are you?", "Hi there!", "Good afternoon!", "Good night!", "Goodbye, see you soon!"],
    tip: "A warm greeting can make someone's whole day better — including yours!",
  },
  {
    id: "taking-turns",
    title: "Taking Turns",
    icon: "repeat",
    color: "#E91E8C",
    shortDesc: "Talking and listening in turns",
    fullExplanation: "In a conversation, everyone takes turns talking and listening. When someone is talking, we listen carefully. Then it is our turn. Taking turns shows respect.",
    steps: [
      "Listen while the other person is speaking",
      "Wait until they finish before you speak",
      "Look at them to show you are listening",
      "When there is a pause, it might be your turn",
      "If you want to speak, you can raise your hand",
      "Try not to interrupt — wait for your turn",
    ],
    stepEmojis: ["👂", "⏳", "👁️", "⏸️", "✋", "🚫"],
    examplePhrases: ["Can I say something?", "I was listening — I think...", "That is interesting! And I also think...", "My turn? Okay!", "I heard you say...", "Thank you for listening"],
    tip: "Good conversations are like a ball game — you throw and catch, back and forth!",
  },
  {
    id: "listening",
    title: "Listening Skills",
    icon: "headphones",
    color: "#9C27B0",
    shortDesc: "How to be a great listener",
    fullExplanation: "Listening is one of the most important communication skills. When we really listen, people feel valued and understood. Good listening helps us learn and connect with others.",
    steps: [
      "Stop what you are doing and face the speaker",
      "Keep your eyes on the person if you can",
      "Let your body be still and calm",
      "Think about what they are saying",
      "Do not plan your answer while they talk — just listen",
      "Nod or say 'mmm' to show you are listening",
    ],
    stepEmojis: ["🛑", "👁️", "🧘", "🧠", "🤐", "😊"],
    examplePhrases: ["I am listening", "I understand", "Can you say that again please?", "I heard you say...", "That sounds important", "Tell me more"],
    tip: "You have two ears and one mouth — try to listen twice as much as you speak!",
  },
];

export const GAMES: GameData[] = [
  {
    id: "bubble",
    name: "Bubble Pop!",
    description: "Pop the correct letter bubble",
    icon: "circle",
    color: "#0091EA",
    type: "educational",
    stages: 3,
    route: "/game-bubble",
    tag: "Letters",
  },
  {
    id: "memory",
    name: "Memory Match",
    description: "Find the matching pairs",
    icon: "grid",
    color: "#7C4DFF",
    type: "educational",
    stages: 3,
    route: "/game-memory",
    tag: "Memory",
  },
  {
    id: "stars",
    name: "Star Catcher",
    description: "Catch the falling stars!",
    icon: "star",
    color: "#FFD600",
    type: "movement",
    stages: 3,
    route: "/game-stars",
    tag: "Movement",
  },
  {
    id: "word",
    name: "Word Builder",
    description: "Tap letters to build a word",
    icon: "edit-3",
    color: "#00C896",
    type: "educational",
    stages: 3,
    route: "/game-word",
    tag: "Words",
  },
];

export const SUBJECTS: SubjectData[] = [
  {
    id: "phonics",
    name: "Phonics",
    description: "Learn letters and sounds",
    icon: "volume-2",
    color: "#7C4DFF",
    route: "/phonics",
  },
  {
    id: "social",
    name: "Social Skills",
    description: "Making friends and talking",
    icon: "users",
    color: "#FF6B35",
    route: "/social",
  },
  {
    id: "life",
    name: "Life Skills",
    description: "Everyday living skills",
    icon: "home",
    color: "#00C896",
    route: "/life-skills",
  },
  {
    id: "communication",
    name: "Communication",
    description: "Express thoughts and feelings",
    icon: "message-circle",
    color: "#0091EA",
    route: "/communication",
  },
];

export const EMOTION_DATA: EmotionLevel[] = [
  { level: 1, label: "Very Upset", color: "#FF4560", bgColor: "#FFE8EC", face: "sad-cry", description: "I feel very upset" },
  { level: 2, label: "Sad", color: "#FF9F00", bgColor: "#FFF3CD", face: "frown", description: "I feel sad" },
  { level: 3, label: "Okay", color: "#FFD600", bgColor: "#FFFDE7", face: "meh", description: "I feel okay" },
  { level: 4, label: "Happy", color: "#7BCB6A", bgColor: "#E8F5E9", face: "smile", description: "I feel happy" },
  { level: 5, label: "Very Happy", color: "#00C896", bgColor: "#E0FBF3", face: "laugh", description: "I feel very happy" },
];

export const BUBBLE_GAME_STAGES = [
  {
    stage: 1,
    title: "Letters",
    letters: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P"],
    description: "Find the alphabet letter!",
  },
  {
    stage: 2,
    title: "Blends",
    letters: ["bl", "br", "cl", "cr", "dr", "fl", "fr", "gr", "pl", "sl", "sm", "sn", "sp", "st", "sw", "tr"],
    description: "Find the blend sound!",
  },
  {
    stage: 3,
    title: "Digraphs",
    letters: ["sh", "ch", "th", "wh", "ph", "ng", "ck", "qu"],
    description: "Find the digraph!",
  },
];

export const MEMORY_CARDS = [
  { id: "cat", icon: "feather", label: "Cat", color: "#FF6B35" },
  { id: "sun", icon: "sun", label: "Sun", color: "#FFD600" },
  { id: "star", icon: "star", label: "Star", color: "#7C4DFF" },
  { id: "heart", icon: "heart", label: "Heart", color: "#FF4560" },
  { id: "cloud", icon: "cloud", label: "Cloud", color: "#0091EA" },
  { id: "leaf", icon: "feather", label: "Leaf", color: "#00C896" },
  { id: "moon", icon: "moon", label: "Moon", color: "#5C6BC0" },
  { id: "home", icon: "home", label: "Home", color: "#FF6B35" },
];

export const WORD_BUILDER_STAGES = [
  { stage: 1, words: ["CAT", "DOG", "SUN", "HAT", "BIG", "RUN", "FUN", "HOT"] },
  { stage: 2, words: ["FROG", "STAR", "PLAY", "BLUE", "SHIP", "DRUM", "GLAD"] },
  { stage: 3, words: ["CHAIR", "SHARK", "PLANT", "SLEEP", "BRAVE", "CLOCK"] },
];
