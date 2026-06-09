/* ===== PHONICSWORLD GAME DATA ===== */
window.GameData = {

  /* ===== ALPHABET ===== */
  alphabet: [
    { letter:'A', sound:'ah',  word:'Apple',   emoji:'🍎' },
    { letter:'B', sound:'buh', word:'Ball',    emoji:'⚽' },
    { letter:'C', sound:'kuh', word:'Cat',     emoji:'🐱' },
    { letter:'D', sound:'duh', word:'Dog',     emoji:'🐶' },
    { letter:'E', sound:'eh',  word:'Egg',     emoji:'🥚' },
    { letter:'F', sound:'fuh', word:'Fish',    emoji:'🐟' },
    { letter:'G', sound:'guh', word:'Gift',    emoji:'🎁' },
    { letter:'H', sound:'huh', word:'Hat',     emoji:'🎩' },
    { letter:'I', sound:'ih',  word:'Igloo',   emoji:'🏔️' },
    { letter:'J', sound:'juh', word:'Jam',     emoji:'🍓' },
    { letter:'K', sound:'kuh', word:'Kite',    emoji:'🪁' },
    { letter:'L', sound:'luh', word:'Lion',    emoji:'🦁' },
    { letter:'M', sound:'muh', word:'Moon',    emoji:'🌙' },
    { letter:'N', sound:'nuh', word:'Nest',    emoji:'🪺' },
    { letter:'O', sound:'oh',  word:'Owl',     emoji:'🦉' },
    { letter:'P', sound:'puh', word:'Pig',     emoji:'🐷' },
    { letter:'Q', sound:'kwuh',word:'Queen',   emoji:'👑' },
    { letter:'R', sound:'ruh', word:'Rainbow', emoji:'🌈' },
    { letter:'S', sound:'suh', word:'Sun',     emoji:'☀️' },
    { letter:'T', sound:'tuh', word:'Tiger',   emoji:'🐯' },
    { letter:'U', sound:'uh',  word:'Umbrella',emoji:'☂️' },
    { letter:'V', sound:'vuh', word:'Violin',  emoji:'🎻' },
    { letter:'W', sound:'wuh', word:'Whale',   emoji:'🐳' },
    { letter:'X', sound:'ksuh',word:'X-ray',   emoji:'🔬' },
    { letter:'Y', sound:'yuh', word:'Yarn',    emoji:'🧶' },
    { letter:'Z', sound:'zuh', word:'Zebra',   emoji:'🦓' }
  ],

  /* ===== SOUND MATCH ===== */
  soundMatch: [
    { emoji:'🍎', word:'Apple',   answer:'A', choices:['A','B','C','D'] },
    { emoji:'⚽',  word:'Ball',    answer:'B', choices:['A','B','C','P'] },
    { emoji:'🐱', word:'Cat',     answer:'C', choices:['C','K','S','T'] },
    { emoji:'🐶', word:'Dog',     answer:'D', choices:['D','B','G','P'] },
    { emoji:'🥚', word:'Egg',     answer:'E', choices:['A','E','I','O'] },
    { emoji:'🐟', word:'Fish',    answer:'F', choices:['F','V','P','B'] },
    { emoji:'🦒', word:'Giraffe', answer:'G', choices:['G','J','C','K'] },
    { emoji:'🎩', word:'Hat',     answer:'H', choices:['H','A','N','W'] },
    { emoji:'🍦', word:'Ice cream',answer:'I',choices:['A','E','I','O'] },
    { emoji:'🕹️', word:'Joystick',answer:'J', choices:['J','G','Y','Z'] },
    { emoji:'🪁', word:'Kite',    answer:'K', choices:['C','K','Q','X'] },
    { emoji:'🦁', word:'Lion',    answer:'L', choices:['L','R','N','M'] },
    { emoji:'🐭', word:'Mouse',   answer:'M', choices:['M','N','W','B'] },
    { emoji:'🎵', word:'Note',    answer:'N', choices:['M','N','H','K'] },
    { emoji:'🦉', word:'Owl',     answer:'O', choices:['A','E','O','U'] },
    { emoji:'🐷', word:'Pig',     answer:'P', choices:['P','B','D','Q'] },
    { emoji:'👑', word:'Queen',   answer:'Q', choices:['C','K','Q','W'] },
    { emoji:'🌈', word:'Rainbow', answer:'R', choices:['R','L','W','N'] },
    { emoji:'⭐', word:'Star',    answer:'S', choices:['C','S','Z','X'] },
    { emoji:'🐯', word:'Tiger',   answer:'T', choices:['D','P','T','F'] },
    { emoji:'☂️', word:'Umbrella',answer:'U', choices:['A','E','I','U'] },
    { emoji:'🎻', word:'Violin',  answer:'V', choices:['B','F','V','W'] },
    { emoji:'🐳', word:'Whale',   answer:'W', choices:['M','N','V','W'] },
    { emoji:'🦺', word:'Xray',    answer:'X', choices:['K','S','X','Z'] },
    { emoji:'🧶', word:'Yarn',    answer:'Y', choices:['G','J','W','Y'] },
    { emoji:'🦓', word:'Zebra',   answer:'Z', choices:['S','X','Y','Z'] }
  ],

  /* ===== CVC WORDS ===== */
  cvcWords: [
    { word:'cat', tiles:['c','a','t'], emoji:'🐱' },
    { word:'dog', tiles:['d','o','g'], emoji:'🐶' },
    { word:'bat', tiles:['b','a','t'], emoji:'🦇' },
    { word:'hat', tiles:['h','a','t'], emoji:'🎩' },
    { word:'bug', tiles:['b','u','g'], emoji:'🐛' },
    { word:'cup', tiles:['c','u','p'], emoji:'🥤' },
    { word:'hen', tiles:['h','e','n'], emoji:'🐔' },
    { word:'jet', tiles:['j','e','t'], emoji:'✈️' },
    { word:'kit', tiles:['k','i','t'], emoji:'🧰' },
    { word:'lip', tiles:['l','i','p'], emoji:'💋' },
    { word:'mop', tiles:['m','o','p'], emoji:'🧹' },
    { word:'nap', tiles:['n','a','p'], emoji:'😴' },
    { word:'peg', tiles:['p','e','g'], emoji:'🪝' },
    { word:'rat', tiles:['r','a','t'], emoji:'🐭' },
    { word:'sit', tiles:['s','i','t'], emoji:'🧘' },
    { word:'tub', tiles:['t','u','b'], emoji:'🛁' },
    { word:'van', tiles:['v','a','n'], emoji:'🚐' },
    { word:'web', tiles:['w','e','b'], emoji:'🕸️' },
    { word:'yak', tiles:['y','a','k'], emoji:'🦬' },
    { word:'zip', tiles:['z','i','p'], emoji:'🤐' }
  ],

  /* ===== SIGHT WORDS (Dolch Pre-Primer + Primer) ===== */
  sightWords: {
    preprimer: ['a','and','away','big','blue','can','come','down','find','for',
                'funny','go','help','here','I','in','is','it','jump','little',
                'look','make','me','my','not','one','play','red','run','said',
                'see','the','three','to','two','up','we','where','yellow','you'],
    primer:    ['all','am','are','at','ate','be','black','brown','but','came',
                'did','do','eat','four','get','good','have','he','into','like',
                'must','new','no','now','on','our','out','please','pretty','ran',
                'ride','saw','say','she','so','soon','that','there','they','this',
                'too','under','want','was','well','went','what','white','who','will',
                'with','yes'],
    grade1:    ['after','again','an','any','as','ask','by','could','every','fly',
                'from','give','going','had','has','her','him','his','how','just',
                'know','let','live','may','of','old','once','open','over','put',
                'round','some','stop','take','thank','them','think','walk','were','when'],
    grade2:    ['always','around','because','been','before','best','both','buy',
                'call','cold','does','don\'t','fast','first','five','found','gave',
                'goes','green','its','made','many','off','or','pull','read','right',
                'sing','sit','sleep','tell','their','these','those','upon','us',
                'use','very','wash','which','why','wish','work','would','write','your']
  },

  /* ===== PHONICS DRILL QUESTIONS ===== */
  phonicsDrill: [
    { type:'letter-sound', q:'Which letter says /b/?',   answer:'B', choices:['B','D','P','Q'] },
    { type:'letter-sound', q:'Which letter says /s/?',   answer:'S', choices:['C','S','Z','X'] },
    { type:'letter-sound', q:'Which letter says /m/?',   answer:'M', choices:['M','N','W','V'] },
    { type:'letter-sound', q:'Which letter says /t/?',   answer:'T', choices:['D','F','P','T'] },
    { type:'letter-sound', q:'Which letter says /f/?',   answer:'F', choices:['F','P','V','W'] },
    { type:'letter-sound', q:'Which letter says /g/?',   answer:'G', choices:['C','G','J','K'] },
    { type:'letter-sound', q:'Which letter says /h/?',   answer:'H', choices:['H','M','N','W'] },
    { type:'letter-sound', q:'Which letter says /r/?',   answer:'R', choices:['L','N','R','W'] },
    { type:'letter-sound', q:'Which letter says /k/?',   answer:'C', choices:['C','G','K','Q'] },
    { type:'letter-sound', q:'Which letter says /j/?',   answer:'J', choices:['G','J','Y','Z'] },
    { type:'vowel',        q:'What vowel sound is in "cat"?', answer:'a', choices:['a','e','i','o'] },
    { type:'vowel',        q:'What vowel sound is in "dog"?', answer:'o', choices:['a','e','o','u'] },
    { type:'vowel',        q:'What vowel sound is in "sit"?', answer:'i', choices:['a','i','o','u'] },
    { type:'vowel',        q:'What vowel sound is in "bed"?', answer:'e', choices:['a','e','i','u'] },
    { type:'vowel',        q:'What vowel sound is in "bug"?', answer:'u', choices:['a','e','i','u'] },
    { type:'blend',        q:'What blend do you hear at the start of "flag"?', answer:'fl', choices:['fl','fr','sl','pl'] },
    { type:'blend',        q:'What blend do you hear at the start of "trip"?', answer:'tr', choices:['dr','fr','pr','tr'] },
    { type:'blend',        q:'What blend do you hear at the start of "clap"?', answer:'cl', choices:['bl','cl','fl','pl'] },
    { type:'blend',        q:'What blend do you hear at the start of "grin"?', answer:'gr', choices:['br','cr','gr','pr'] },
    { type:'blend',        q:'What blend do you hear at the start of "snow"?', answer:'sn', choices:['sl','sm','sn','sp'] },
    { type:'digraph',      q:'What TWO letters make the /sh/ sound?',  answer:'sh', choices:['ch','ph','sh','th'] },
    { type:'digraph',      q:'What TWO letters make the /ch/ sound?',  answer:'ch', choices:['ch','ph','sh','wh'] },
    { type:'digraph',      q:'What TWO letters make the /th/ sound?',  answer:'th', choices:['ch','sh','th','wh'] },
    { type:'digraph',      q:'"Phone" starts with what sound?',        answer:'f',  choices:['f','p','ph','v'] },
    { type:'word',         q:'Which word ends with the /at/ family?',  answer:'hat',choices:['hat','hip','hop','hug'] },
    { type:'word',         q:'Which word ends with the /og/ family?',  answer:'log',choices:['lag','leg','lig','log'] },
    { type:'word',         q:'Which word rhymes with "cat"?',          answer:'bat',choices:['bad','ban','bat','bay'] },
    { type:'word',         q:'Which word rhymes with "pin"?',          answer:'win',choices:['wan','was','win','won'] },
    { type:'long-vowel',   q:'Which word has a long A sound?',         answer:'cake',choices:['cab','cake','camp','cap'] },
    { type:'long-vowel',   q:'Which word has a long I sound?',         answer:'bike',choices:['big','bike','bill','bit'] },
    { type:'long-vowel',   q:'Which word has a long O sound?',         answer:'home',choices:['hop','hot','home','hog'] },
    { type:'prefix',       q:'"Un-" means:',                          answer:'not / opposite', choices:['again','before','not / opposite','too much'] },
    { type:'prefix',       q:'"Re-" means:',                          answer:'again', choices:['again','before','not','under'] },
    { type:'suffix',       q:'Adding "-ing" to "run" makes:',         answer:'running', choices:['runed','running','runs','runned'] },
    { type:'suffix',       q:'Adding "-er" to "teach" makes:',        answer:'teacher', choices:['teachful','teachly','teacher','teachings'] }
  ],

  /* ===== WORD FAMILIES ===== */
  wordFamilies: [
    { pattern:'-at', rime:'at', words:['cat','bat','hat','mat','pat','rat','sat','fat','flat','that'] },
    { pattern:'-an', rime:'an', words:['can','ban','fan','man','pan','ran','tan','van','plan','than'] },
    { pattern:'-in', rime:'in', words:['bin','fin','pin','sin','tin','win','chin','thin','spin','grin'] },
    { pattern:'-og', rime:'og', words:['bog','cog','dog','fog','hog','log','frog','blog'] },
    { pattern:'-en', rime:'en', words:['den','hen','men','pen','ten','then','when','wren'] },
    { pattern:'-ig', rime:'ig', words:['big','dig','fig','jig','pig','wig','twig','brig'] },
    { pattern:'-ot', rime:'ot', words:['cot','dot','got','hot','lot','not','pot','rot','shot','spot'] },
    { pattern:'-up', rime:'up', words:['cup','pup','sup','pup','hiccup'] },
    { pattern:'-it', rime:'it', words:['bit','fit','hit','kit','lit','pit','sit','wit','spit','grit'] },
    { pattern:'-ake', rime:'ake', words:['bake','cake','fake','lake','make','rake','sake','take','wake','flake'] },
    { pattern:'-ike', rime:'ike', words:['bike','hike','like','mike','spike','strike'] },
    { pattern:'-one', rime:'one', words:['bone','cone','hone','lone','tone','zone','stone','phone'] }
  ],

  /* ===== STORIES ===== */
  stories: [
    {
      id: 'sam-the-cat',
      title: 'Sam and the Big Cat',
      level: 'seedlings',
      illustration: '🐱',
      pages: [
        { text: 'Sam has a cat. The cat is big.', illustration: '👦🐱' },
        { text: 'The big cat can sit. The big cat can nap.', illustration: '😴🐱' },
        { text: 'Sam can pat the cat. The cat is glad.', illustration: '👦❤️🐱' },
        { text: 'The cat has a red hat. Sam likes the hat.', illustration: '🐱🎩' },
        { text: 'Sam and the cat run and jump. What fun!', illustration: '🏃🐱🌟' }
      ],
      questions: [
        { q:'What does Sam have?', choices:['A dog','A cat','A hat','A bat'], answer:'A cat' },
        { q:'What color is the hat?', choices:['Blue','Green','Red','Yellow'], answer:'Red' },
        { q:'How does the cat feel when Sam pats it?', choices:['Sad','Mad','Glad','Bad'], answer:'Glad' },
        { q:'What do Sam and the cat do at the end?', choices:['Nap','Eat','Run and jump','Swim'], answer:'Run and jump' }
      ]
    },
    {
      id: 'shell-beach',
      title: 'The Shell on the Beach',
      level: 'readers',
      illustration: '🐚',
      pages: [
        { text: 'A pink shell sat on the soft, white beach. The waves splashed near it.', illustration: '🐚🌊' },
        { text: 'Chip ran along the shore. He loved to find things the ocean left behind.', illustration: '🏃🌊' },
        { text: '"Look at this shell!" Chip held it up. It shone pink and white in the sun.', illustration: '👦🐚☀️' },
        { text: 'He pressed it to his ear. He heard a sound like the rushing sea.', illustration: '👦👂🌊' },
        { text: '"I will keep this shell," said Chip. He put it in his pocket with a smile.', illustration: '👦😊🐚' },
        { text: 'That night, Chip held the shell tight. It made him dream of the ocean.', illustration: '😴🐚🌙' }
      ],
      questions: [
        { q:'Where did Chip find the shell?', choices:['In a tree','On the beach','In a pond','At school'], answer:'On the beach' },
        { q:'What colors was the shell?', choices:['Blue and gold','Green and white','Pink and white','Red and black'], answer:'Pink and white' },
        { q:'What did Chip hear when he held the shell to his ear?', choices:['Music','The rushing sea','A bird','Nothing'], answer:'The rushing sea' },
        { q:'What did the shell help Chip dream about?', choices:['School','A forest','The ocean','Flying'], answer:'The ocean' }
      ]
    },
    {
      id: 'dragon-library',
      title: 'The Dragon Who Loved Books',
      level: 'champions',
      illustration: '🐉',
      pages: [
        { text: 'Unlike most dragons, Ember did not breathe fire to scare people. She breathed smoke rings that held tiny, glowing letters.', illustration: '🐉✨📚' },
        { text: 'Ember\'s cave was not filled with gold or treasure. Instead, thousands of books lined every wall from floor to ceiling.', illustration: '🐉📚🏔️' },
        { text: 'The villagers were frightened of her — until the day young Petra got lost in the Whispering Woods.', illustration: '👧🌲😨' },
        { text: '"Help!" called Petra. Ember heard her cries and flew swiftly through the misty trees.', illustration: '🐉💨👧' },
        { text: '"The path home is east," said Ember gently. "Follow the moss — it always grows on the north side of trees."', illustration: '🐉🌿🧭' },
        { text: 'Petra returned safely. She told everyone: "The dragon is not our enemy. She is our neighbor — and the greatest reader in the land."', illustration: '👧🐉❤️📖' },
        { text: 'From that day on, the villagers visited Ember\'s cave. She read aloud every Sunday, and her smoke-ring letters danced through the air for all to see.', illustration: '👨‍👩‍👧🐉📚✨' }
      ],
      questions: [
        { q:'What was unusual about Ember\'s fire?', choices:['She had no fire','It was blue','It made smoke rings with letters','It was cold'], answer:'It made smoke rings with letters' },
        { q:'What filled Ember\'s cave instead of treasure?', choices:['Gold coins','Weapons','Food','Books'], answer:'Books' },
        { q:'Why did the villagers change their minds about Ember?', choices:['She gave them gold','She rescued Petra','She cooked for them','She moved away'], answer:'She rescued Petra' },
        { q:'What did Ember teach Petra about finding her way?', choices:['Follow the stars','Follow the river','Follow the moss on trees','Follow the birds'], answer:'Follow the moss on trees' },
        { q:'What word best describes Ember?', choices:['Dangerous','Wise and kind','Selfish','Shy'], answer:'Wise and kind' }
      ]
    }
  ],

  /* ===== NURSERY RHYMES ===== */
  nurseryRhymes: [
    {
      id: 'jack-jill',
      title: 'Jack and Jill',
      emoji: '🏔️',
      level: 'sprouts',
      lines: [
        'Jack and Jill went up the hill',
        'To fetch a pail of water.',
        'Jack fell down and broke his crown,',
        'And Jill came tumbling after.'
      ]
    },
    {
      id: 'little-boy-blue',
      title: 'Little Boy Blue',
      emoji: '🎺',
      level: 'sprouts',
      lines: [
        'Little Boy Blue, come blow your horn,',
        'The sheep\'s in the meadow, the cow\'s in the corn.',
        'Where is the boy who looks after the sheep?',
        'He\'s under a haystack, fast asleep!'
      ]
    },
    {
      id: 'humpty-dumpty',
      title: 'Humpty Dumpty',
      emoji: '🥚',
      level: 'sprouts',
      lines: [
        'Humpty Dumpty sat on a wall,',
        'Humpty Dumpty had a great fall.',
        'All the king\'s horses and all the king\'s men,',
        'Couldn\'t put Humpty together again.'
      ]
    },
    {
      id: 'baa-baa',
      title: 'Baa Baa Black Sheep',
      emoji: '🐑',
      level: 'sprouts',
      lines: [
        'Baa, baa, black sheep, have you any wool?',
        'Yes sir, yes sir, three bags full!',
        'One for my master, one for my dame,',
        'And one for the little boy who lives down the lane.'
      ]
    },
    {
      id: 'twinkle',
      title: 'Twinkle Twinkle Little Star',
      emoji: '⭐',
      level: 'sprouts',
      lines: [
        'Twinkle, twinkle, little star,',
        'How I wonder what you are!',
        'Up above the world so high,',
        'Like a diamond in the sky.'
      ]
    },
    {
      id: 'mary-lamb',
      title: 'Mary Had a Little Lamb',
      emoji: '🐏',
      level: 'seedlings',
      lines: [
        'Mary had a little lamb,',
        'Its fleece was white as snow.',
        'And everywhere that Mary went,',
        'The lamb was sure to go.'
      ]
    },
    {
      id: 'miss-muffet',
      title: 'Little Miss Muffet',
      emoji: '🕷️',
      level: 'seedlings',
      lines: [
        'Little Miss Muffet sat on a tuffet,',
        'Eating her curds and whey.',
        'Along came a spider who sat down beside her,',
        'And frightened Miss Muffet away!'
      ]
    },
    {
      id: 'itsy-bitsy',
      title: 'The Itsy Bitsy Spider',
      emoji: '🕸️',
      level: 'seedlings',
      lines: [
        'The itsy bitsy spider climbed up the water spout.',
        'Down came the rain and washed the spider out.',
        'Out came the sun and dried up all the rain,',
        'And the itsy bitsy spider climbed up the spout again.'
      ]
    },
    {
      id: 'row-row',
      title: 'Row Row Row Your Boat',
      emoji: '🚣',
      level: 'seedlings',
      lines: [
        'Row, row, row your boat,',
        'Gently down the stream.',
        'Merrily, merrily, merrily, merrily,',
        'Life is but a dream.'
      ]
    },
    {
      id: 'old-macdonald',
      title: 'Old MacDonald Had a Farm',
      emoji: '🚜',
      level: 'seedlings',
      lines: [
        'Old MacDonald had a farm, E-I-E-I-O!',
        'And on his farm he had a cow, E-I-E-I-O!',
        'With a moo moo here and a moo moo there,',
        'Here a moo, there a moo, everywhere a moo moo!',
        'Old MacDonald had a farm, E-I-E-I-O!'
      ]
    },
    {
      id: 'london-bridge',
      title: 'London Bridge',
      emoji: '🌉',
      level: 'readers',
      lines: [
        'London Bridge is falling down,',
        'Falling down, falling down.',
        'London Bridge is falling down,',
        'My fair lady!'
      ]
    },
    {
      id: 'hickory-dickory',
      title: 'Hickory Dickory Dock',
      emoji: '🕐',
      level: 'readers',
      lines: [
        'Hickory, dickory, dock,',
        'The mouse ran up the clock.',
        'The clock struck one,',
        'The mouse ran down,',
        'Hickory, dickory, dock!'
      ]
    },
    {
      id: 'simple-simon',
      title: 'Simple Simon',
      emoji: '🥧',
      level: 'readers',
      lines: [
        'Simple Simon met a pieman going to the fair.',
        'Said Simple Simon to the pieman,',
        '"Let me taste your ware!"',
        'Said the pieman to Simple Simon,',
        '"Show me first your penny."',
        'Said Simple Simon to the pieman,',
        '"Indeed, I have not any!"'
      ]
    },
    {
      id: 'hey-diddle',
      title: 'Hey Diddle Diddle',
      emoji: '🐄',
      level: 'seedlings',
      lines: [
        'Hey diddle diddle, the cat and the fiddle,',
        'The cow jumped over the moon.',
        'The little dog laughed to see such sport,',
        'And the dish ran away with the spoon!'
      ]
    },
    {
      id: 'little-bo-peep',
      title: 'Little Bo Peep',
      emoji: '🐑',
      level: 'readers',
      lines: [
        'Little Bo Peep has lost her sheep,',
        'And doesn\'t know where to find them.',
        'Leave them alone, and they\'ll come home,',
        'Wagging their tails behind them.'
      ]
    }
  ],

  /* ===== MORE STORIES (Fairy Tales + Leveled Readers) ===== */
  moreFairyTales: [
    {
      id: 'goldilocks',
      title: 'Goldilocks and the Three Bears',
      level: 'seedlings',
      illustration: '🐻',
      pages: [
        { text: 'Once upon a time, three bears lived in the woods. Papa Bear, Mama Bear, and Baby Bear all had bowls of porridge.', illustration: '🐻🐻🐻🥣' },
        { text: 'The porridge was too hot! So the bears went for a walk in the woods while it cooled down.', illustration: '🌲🐻🚶' },
        { text: 'A little girl named Goldilocks skipped through the woods. She saw the bears\' house and knocked on the door. No one answered, so she went inside!', illustration: '👧🏠🚪' },
        { text: 'Goldilocks tried the first bowl. "Too hot!" She tried the second bowl. "Too cold!" She tried the third bowl. "Just right!" And she ate it all up.', illustration: '👧🥣😋' },
        { text: 'She tried the big chair. Too hard! She tried the middle chair. Too soft! She tried the little chair. Just right! But it broke!', illustration: '👧🪑💥' },
        { text: 'Goldilocks felt tired. She tried the big bed. Too hard! She tried the middle bed. Too soft! She tried the little bed. Just right! She fell fast asleep.', illustration: '👧🛏️😴' },
        { text: 'The three bears came home. "Someone\'s been eating my porridge!" roared Papa Bear. "Someone\'s been sitting in my chair!" cried Baby Bear. "And someone is sleeping in my bed — RIGHT NOW!"', illustration: '🐻😱🛏️' },
        { text: 'Goldilocks woke up and saw three bears! She jumped up, ran out the door, and ran all the way home — and never went into anyone\'s house without asking again.', illustration: '👧🏃💨🏠' }
      ],
      questions: [
        { q:'Why did the bears go for a walk?', choices:['They were bored','Their porridge was too hot','They heard a noise','They wanted exercise'], answer:'Their porridge was too hot' },
        { q:'Which porridge did Goldilocks eat?', choices:['Papa Bear\'s','Mama Bear\'s','Baby Bear\'s','All three'], answer:'Baby Bear\'s' },
        { q:'What happened to the little chair?', choices:['She fixed it','She moved it','It broke','It was perfect'], answer:'It broke' },
        { q:'What did Goldilocks learn at the end?', choices:['Bears are friendly','Never go into someone\'s house without asking','Porridge is delicious','Bears love visitors'], answer:'Never go into someone\'s house without asking' }
      ]
    },
    {
      id: 'three-pigs',
      title: 'The Three Little Pigs',
      level: 'readers',
      illustration: '🐷',
      pages: [
        { text: 'Once there were three little pigs who left home to build their own houses. Their mother told them, "Work hard and watch out for the Big Bad Wolf!"', illustration: '🐷🐷🐷🏠' },
        { text: 'The first little pig was lazy. He built a house of straw — quick and easy! But when the wolf came, he huffed and puffed and blew the straw house down!', illustration: '🐺💨🌾🏚️' },
        { text: 'The first pig ran to his brother\'s house made of sticks. But the wolf huffed and puffed and blew that one down too! Both pigs ran to their brother\'s brick house.', illustration: '🐺💨🪵🏠💨' },
        { text: 'The third pig had worked very hard building a strong house of bricks. The wolf huffed and puffed and puffed and huffed — but he could NOT blow it down!', illustration: '🐺😤🧱🏠💪' },
        { text: 'The wolf tried to sneak in through the chimney. But the three pigs put a pot of hot water under it. When the wolf slid down — SPLASH! He ran away and never came back!', illustration: '🐺🪣🔥🏃💨' },
        { text: 'The three little pigs were safe at last. They danced and sang. And they all lived happily in the strong brick house — ever after!', illustration: '🐷🐷🐷🎉🏠' }
      ],
      questions: [
        { q:'What did the first pig build his house from?', choices:['Bricks','Wood','Straw','Mud'], answer:'Straw' },
        { q:'Which house could the wolf NOT blow down?', choices:['Straw house','Stick house','Brick house','Mud house'], answer:'Brick house' },
        { q:'How did the pigs stop the wolf at the end?', choices:['They called the police','They put hot water under the chimney','They ran away','They tricked him outside'], answer:'They put hot water under the chimney' },
        { q:'What is the lesson of this story?', choices:['Wolves are scary','Hard work and planning pay off','Pigs are clever','Houses are important'], answer:'Hard work and planning pay off' }
      ]
    },
    {
      id: 'gingerbread-man',
      title: 'The Gingerbread Man',
      level: 'seedlings',
      illustration: '🍪',
      pages: [
        { text: 'An old woman baked a gingerbread man. When she opened the oven, he jumped out and ran away!', illustration: '👵🍪💨' },
        { text: '"Run, run, as fast as you can! You can\'t catch me, I\'m the Gingerbread Man!" he shouted.', illustration: '🍪🏃💨' },
        { text: 'The old woman ran after him. The old man ran after him. A cow ran after him. A horse ran after him. But no one could catch the Gingerbread Man!', illustration: '👵👴🐄🐴🏃' },
        { text: 'Soon the Gingerbread Man came to a river. A sly fox sat by the bank. "Jump on my tail," said the fox, "and I\'ll carry you across!"', illustration: '🍪🦊🌊' },
        { text: 'The Gingerbread Man jumped on the fox\'s tail. "Move to my back," said the fox. Then, "Move to my nose!" SNAP! The fox ate the Gingerbread Man.', illustration: '🦊😋🍪' },
        { text: 'And that was the end of the Gingerbread Man! Always be careful when a sly stranger offers to help!', illustration: '⚠️🦊🍪' }
      ],
      questions: [
        { q:'Who baked the gingerbread man?', choices:['An old man','An old woman','A little girl','A farmer'], answer:'An old woman' },
        { q:'What did the Gingerbread Man keep saying?', choices:['Help me!','You can\'t catch me, I\'m the Gingerbread Man!','I\'m hungry!','I want to go home!'], answer:'You can\'t catch me, I\'m the Gingerbread Man!' },
        { q:'What stopped the Gingerbread Man?', choices:['A wall','A river','A mountain','A forest'], answer:'A river' },
        { q:'Who tricked the Gingerbread Man?', choices:['The cow','The horse','The fox','The old woman'], answer:'The fox' }
      ]
    },
    {
      id: 'tortoise-hare',
      title: 'The Tortoise and the Hare',
      level: 'readers',
      illustration: '🐢',
      pages: [
        { text: 'A hare and a tortoise lived in the same forest. The hare was very fast and always bragged about it. "No one is faster than me!" he boasted.', illustration: '🐇😤🐢' },
        { text: '"I challenge you to a race!" said the tortoise calmly. All the animals laughed — but the tortoise meant it. The race was set for Saturday.', illustration: '🐢🐇🏁' },
        { text: 'On race day, ZOOM! The hare shot off at lightning speed. The tortoise walked slowly — one plodding step at a time.', illustration: '🐇💨🐢🐾' },
        { text: 'The hare ran so far ahead that he decided to nap under a shady tree. "I have plenty of time," he yawned. "That slow tortoise will never catch up!"', illustration: '🐇😴🌳' },
        { text: 'The tortoise kept walking. Slowly, steadily, he passed the sleeping hare. Step by step, he kept going — never stopping, never giving up.', illustration: '🐢🚶💪' },
        { text: 'The hare woke up and sprinted to the finish — but the tortoise was already crossing the line! The crowd cheered wildly!', illustration: '🐢🏅🎉🐇😱' },
        { text: '"Slow and steady wins the race," smiled the tortoise. The hare learned an important lesson that day: never give up, and never underestimate others!', illustration: '🐢🏆🤝🐇' }
      ],
      questions: [
        { q:'Why did the hare stop during the race?', choices:['He was tired','He wanted to eat','He took a nap','He lost the path'], answer:'He took a nap' },
        { q:'How did the tortoise win?', choices:['He ran very fast','He cheated','He kept going slowly and steadily','He took a shortcut'], answer:'He kept going slowly and steadily' },
        { q:'What lesson does this story teach?', choices:['Fast is always best','Being funny wins','Slow and steady wins the race','Hares are lazy'], answer:'Slow and steady wins the race' },
        { q:'What was the hare\'s mistake?', choices:['He started too fast','He was overconfident and stopped','He chose the wrong path','He forgot to train'], answer:'He was overconfident and stopped' }
      ]
    },
    {
      id: 'fox-in-box',
      title: 'The Fox in the Box',
      level: 'seedlings',
      illustration: '🦊',
      pages: [
        { text: 'A fox found a big red box. "What is in this box?" said the fox. "Is there a hat? Is there a cat? Let me see what\'s in that!"', illustration: '🦊📦🤔' },
        { text: 'The fox lifted the lid. Pop! Out jumped a frog! "A frog in the box!" said the fox. "This frog is on a log, in a fog, with a dog!"', illustration: '🦊📦🐸' },
        { text: 'The frog hopped to a log. The dog ran in the fog. The fox sat on the box. "Oh my!" said the fox. "What a lot is in this spot!"', illustration: '🐸🪵🐕🌫️🦊📦' },
        { text: '"I can hop," said the frog. "I can jog," said the dog. "I can knock-knock-knock," said the fox — and rapped on the box with his socks!', illustration: '🐸🐕🦊🧦📦' },
        { text: '"Let\'s all play!" cried the frog. "Hip hip hooray!" barked the dog. And the fox put on a hat and said, "I like that — I like this! I like ALL of this!"', illustration: '🐸🐕🦊🎩🎉' }
      ],
      questions: [
        { q:'What did the fox find?', choices:['A hat','A cat','A big red box','A frog'], answer:'A big red box' },
        { q:'What jumped out of the box?', choices:['A cat','A frog','A dog','A fox'], answer:'A frog' },
        { q:'What did the fox knock on the box with?', choices:['His paws','His tail','His socks','A stick'], answer:'His socks' },
        { q:'How did the story end?', choices:['The fox ran away','Everyone played together happily','The frog went home','The dog ate the box'], answer:'Everyone played together happily' }
      ]
    }
  ],

  /* ===== RHYME FINDER QUESTIONS ===== */
  rhymeFinder: [
    { word:'cat',  choices:['bat','bus','cup','dog'],  answer:'bat',  hint:'🐱' },
    { word:'hat',  choices:['hop','mat','mud','run'],  answer:'mat',  hint:'🎩' },
    { word:'dog',  choices:['box','log','man','sun'],  answer:'log',  hint:'🐶' },
    { word:'sun',  choices:['bat','cap','fun','top'],  answer:'fun',  hint:'☀️' },
    { word:'big',  choices:['dig','dug','fog','hug'],  answer:'dig',  hint:'🔵' },
    { word:'run',  choices:['bat','bin','bun','tip'],  answer:'bun',  hint:'🏃' },
    { word:'fish', choices:['dish','frog','mop','tip'],answer:'dish', hint:'🐟' },
    { word:'star', choices:['bar','box','dog','fun'],  answer:'bar',  hint:'⭐' },
    { word:'jump', choices:['bump','cap','dig','hop'],  answer:'bump', hint:'🦘' },
    { word:'cake', choices:['cup','fox','lake','sit'],  answer:'lake', hint:'🎂' },
    { word:'blue', choices:['clue','dog','hat','map'],  answer:'clue', hint:'💙' },
    { word:'rain', choices:['bat','gain','log','mop'],  answer:'gain', hint:'🌧️' },
    { word:'tree', choices:['bee','cup','dog','hop'],   answer:'bee',  hint:'🌳' },
    { word:'sleep',choices:['bat','deep','fox','map'],  answer:'deep', hint:'😴' },
    { word:'moon', choices:['cup','dog','log','soon'],  answer:'soon', hint:'🌙' },
    { word:'fox',  choices:['box','cat','dog','hen'],   answer:'box',  hint:'🦊' },
    { word:'hop',  choices:['bat','cup','mop','top'],   answer:'mop',  hint:'🐇' },
    { word:'hen',  choices:['den','dog','fox','map'],   answer:'den',  hint:'🐔' },
    { word:'pig',  choices:['big','cup','dog','hop'],   answer:'big',  hint:'🐷' },
    { word:'frog', choices:['bog','cup','dog','log'],   answer:'log',  hint:'🐸' }
  ],

  /* ===== MISSING LETTER ===== */
  missingLetter: [
    { word:'cat',  blank:'c_t', missing:'a', choices:['a','e','i','o'], emoji:'🐱', vowel:true },
    { word:'dog',  blank:'d_g', missing:'o', choices:['a','e','o','u'], emoji:'🐶', vowel:true },
    { word:'hat',  blank:'h_t', missing:'a', choices:['a','e','i','u'], emoji:'🎩', vowel:true },
    { word:'sun',  blank:'s_n', missing:'u', choices:['a','e','i','u'], emoji:'☀️', vowel:true },
    { word:'pig',  blank:'p_g', missing:'i', choices:['a','e','i','o'], emoji:'🐷', vowel:true },
    { word:'bed',  blank:'b_d', missing:'e', choices:['a','e','i','u'], emoji:'🛏️', vowel:true },
    { word:'bug',  blank:'b_g', missing:'u', choices:['a','e','o','u'], emoji:'🐛', vowel:true },
    { word:'hop',  blank:'h_p', missing:'o', choices:['a','e','i','o'], emoji:'🐇', vowel:true },
    { word:'bat',  blank:'_at', missing:'b', choices:['b','c','f','h'], emoji:'🦇', vowel:false },
    { word:'fish', blank:'_ish',missing:'f', choices:['d','f','s','w'], emoji:'🐟', vowel:false },
    { word:'run',  blank:'_un', missing:'r', choices:['b','f','g','r'], emoji:'🏃', vowel:false },
    { word:'map',  blank:'_ap', missing:'m', choices:['c','l','m','t'], emoji:'🗺️', vowel:false },
    { word:'hen',  blank:'h_n', missing:'e', choices:['a','e','i','u'], emoji:'🐔', vowel:true },
    { word:'lip',  blank:'l_p', missing:'i', choices:['a','e','i','o'], emoji:'💋', vowel:true },
    { word:'cup',  blank:'c_p', missing:'u', choices:['a','i','o','u'], emoji:'🥤', vowel:true },
    { word:'fan',  blank:'f_n', missing:'a', choices:['a','e','i','o'], emoji:'🌀', vowel:true },
    { word:'web',  blank:'_eb', missing:'w', choices:['b','f','r','w'], emoji:'🕸️', vowel:false },
    { word:'jet',  blank:'j_t', missing:'e', choices:['a','e','i','u'], emoji:'✈️', vowel:true },
    { word:'log',  blank:'l_g', missing:'o', choices:['a','e','o','u'], emoji:'🪵', vowel:true },
    { word:'vet',  blank:'v_t', missing:'e', choices:['a','e','i','u'], emoji:'👩‍⚕️', vowel:true }
  ],

  /* ===== MEMORY MATCH PAIRS ===== */
  memoryPairs: [
    { word:'cat',  emoji:'🐱' }, { word:'dog',  emoji:'🐶' },
    { word:'hat',  emoji:'🎩' }, { word:'sun',  emoji:'☀️' },
    { word:'cup',  emoji:'🥤' }, { word:'bug',  emoji:'🐛' },
    { word:'hen',  emoji:'🐔' }, { word:'pig',  emoji:'🐷' },
    { word:'fan',  emoji:'🌀' }, { word:'jet',  emoji:'✈️' },
    { word:'mop',  emoji:'🧹' }, { word:'web',  emoji:'🕸️' },
    { word:'bee',  emoji:'🐝' }, { word:'fox',  emoji:'🦊' },
    { word:'owl',  emoji:'🦉' }, { word:'cow',  emoji:'🐄' },
    { word:'frog', emoji:'🐸' }, { word:'duck', emoji:'🦆' },
    { word:'fish', emoji:'🐟' }, { word:'bird', emoji:'🐦' }
  ],

  /* ===== SENTENCE BUILDER ===== */
  sentences: [
    { words:['The','cat','sat','on','the','mat','.'], answer:'The cat sat on the mat.', emoji:'🐱🪑', level:'seedlings' },
    { words:['I','can','run','very','fast','.'],       answer:'I can run very fast.',       emoji:'🏃💨', level:'seedlings' },
    { words:['The','dog','has','a','big','bone','.'],  answer:'The dog has a big bone.',   emoji:'🐶🦴', level:'seedlings' },
    { words:['She','went','to','the','park','.'],      answer:'She went to the park.',      emoji:'👧🌳', level:'seedlings' },
    { words:['The','sun','is','hot','and','bright','.'],answer:'The sun is hot and bright.',emoji:'☀️🌟',level:'seedlings' },
    { words:['He','has','a','red','hat','.'],           answer:'He has a red hat.',          emoji:'👦🎩', level:'sprouts' },
    { words:['The','frog','can','jump','high','.'],     answer:'The frog can jump high.',    emoji:'🐸⬆️', level:'seedlings' },
    { words:['We','like','to','play','in','the','rain','.'],answer:'We like to play in the rain.',emoji:'🌧️🤸',level:'readers'},
    { words:['The','big','brown','bear','sleeps','all','winter','.'],answer:'The big brown bear sleeps all winter.',emoji:'🐻❄️',level:'readers'},
    { words:['Stars','shine','brightly','in','the','dark','sky','.'],answer:'Stars shine brightly in the dark sky.',emoji:'⭐🌙',level:'readers'},
    { words:['She','read','a','wonderful','story','before','bed','.'],answer:'She read a wonderful story before bed.',emoji:'📖😴',level:'champions'},
    { words:['The','dragon','soared','through','the','misty','clouds','.'],answer:'The dragon soared through the misty clouds.',emoji:'🐉☁️',level:'champions'}
  ]
};
