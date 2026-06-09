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
    },
    {
      id: 'pat-a-cake',
      title: 'Pat-a-Cake',
      emoji: '🎂',
      level: 'sprouts',
      lines: [
        'Pat-a-cake, pat-a-cake, baker\'s man,',
        'Bake me a cake as fast as you can!',
        'Pat it and prick it and mark it with "B",',
        'And put it in the oven for Baby and me!'
      ]
    },
    {
      id: 'one-two-three',
      title: 'One Two Three Four Five',
      emoji: '🐟',
      level: 'sprouts',
      lines: [
        'One, two, three, four, five,',
        'Once I caught a fish alive!',
        'Six, seven, eight, nine, ten,',
        'Then I let it go again.',
        'Why did you let it go?',
        'Because it bit my finger so!'
      ]
    },
    {
      id: 'jack-horner',
      title: 'Little Jack Horner',
      emoji: '🥧',
      level: 'seedlings',
      lines: [
        'Little Jack Horner sat in the corner,',
        'Eating his Christmas pie.',
        'He put in his thumb and pulled out a plum,',
        'And said "What a good boy am I!"'
      ]
    },
    {
      id: 'georgie-porgie',
      title: 'Georgie Porgie',
      emoji: '💋',
      level: 'seedlings',
      lines: [
        'Georgie Porgie, pudding and pie,',
        'Kissed the girls and made them cry.',
        'When the boys came out to play,',
        'Georgie Porgie ran away!'
      ]
    },
    {
      id: 'star-light',
      title: 'Star Light, Star Bright',
      emoji: '🌟',
      level: 'sprouts',
      lines: [
        'Star light, star bright,',
        'The first star I see tonight.',
        'Wish I may, wish I might,',
        'Have this wish I wish tonight.'
      ]
    },
    {
      id: 'three-blind-mice',
      title: 'Three Blind Mice',
      emoji: '🐭',
      level: 'seedlings',
      lines: [
        'Three blind mice, three blind mice,',
        'See how they run! See how they run!',
        'They all ran after the farmer\'s wife,',
        'Who cut off their tails with a carving knife.',
        'Did you ever see such a thing in your life,',
        'As three blind mice?'
      ]
    },
    {
      id: 'to-market',
      title: 'To Market, To Market',
      emoji: '🐷',
      level: 'seedlings',
      lines: [
        'To market, to market, to buy a fat pig,',
        'Home again, home again, jiggety-jig!',
        'To market, to market, to buy a fat hog,',
        'Home again, home again, jiggety-jog!'
      ]
    },
    {
      id: 'wee-willie',
      title: 'Wee Willie Winkie',
      emoji: '🌙',
      level: 'readers',
      lines: [
        'Wee Willie Winkie runs through the town,',
        'Upstairs and downstairs in his nightgown.',
        'Rapping at the window, crying through the lock,',
        '"Are the children in their beds? It\'s past eight o\'clock!"'
      ]
    },
    {
      id: 'pussy-cat',
      title: 'Pussy Cat, Pussy Cat',
      emoji: '🐱',
      level: 'seedlings',
      lines: [
        'Pussy cat, pussy cat, where have you been?',
        '"I\'ve been to London to visit the Queen!"',
        'Pussy cat, pussy cat, what did you there?',
        '"I frightened a little mouse under her chair!"'
      ]
    },
    {
      id: 'incy-wincy',
      title: 'Incy Wincy Spider',
      emoji: '🕷️',
      level: 'sprouts',
      lines: [
        'Incy wincy spider climbed up the water spout.',
        'Down came the rain and washed poor Incy out.',
        'Out came the sunshine and dried up all the rain,',
        'So incy wincy spider climbed up the spout again!'
      ]
    },
    {
      id: 'five-little-ducks',
      title: 'Five Little Ducks',
      emoji: '🦆',
      level: 'seedlings',
      lines: [
        'Five little ducks went swimming one day,',
        'Over the hill and far away.',
        'Mother duck said, "Quack quack quack quack!"',
        'But only four little ducks came back.',
        '... One little duck went swimming one day,',
        'Over the hill and far away.',
        'Mother duck said, "Quack quack quack quack!"',
        'And all the five little ducks came back!'
      ]
    },
    {
      id: 'round-mulberry',
      title: 'Here We Go Round the Mulberry Bush',
      emoji: '🌳',
      level: 'sprouts',
      lines: [
        'Here we go round the mulberry bush,',
        'The mulberry bush, the mulberry bush.',
        'Here we go round the mulberry bush,',
        'On a cold and frosty morning!'
      ]
    },
    {
      id: 'ring-roses',
      title: 'Ring Around the Rosie',
      emoji: '🌹',
      level: 'sprouts',
      lines: [
        'Ring around the rosie,',
        'A pocket full of posies.',
        'Ashes, ashes,',
        'We all fall down!'
      ]
    }
  ],

  /* ===== MORE CLASSIC STORIES (Leveled Readers) ===== */
  classicStories: [
    {
      id: 'red-riding-hood',
      title: 'Little Red Riding Hood',
      level: 'readers',
      illustration: '🐺',
      pages: [
        { text: 'Once upon a time, a little girl always wore a red hood. Everyone called her Little Red Riding Hood. One day, her mother said, "Take this basket of food to your grandmother — but stay on the path!"', illustration: '👧🧺🌲' },
        { text: '"I will, Mama!" said Little Red Riding Hood. She skipped into the forest. The trees were tall and the path wound deep into the woods.', illustration: '👧🌲🌳' },
        { text: 'A sly wolf stepped out from behind a tree. "Where are you going, little girl?" he asked sweetly. "To my grandmother\'s house," she said without thinking.', illustration: '🐺👧😊' },
        { text: 'The wolf ran ahead through a shortcut. He reached grandmother\'s house first, gobbled her up, and put on her clothes and cap, and lay in her bed.', illustration: '🐺🏠😈' },
        { text: 'Little Red Riding Hood arrived and knocked. "Come in!" said the wolf in a squeaky voice. She stepped inside and looked at grandmother in bed.', illustration: '👧🚪🏠' },
        { text: '"Grandmother, what big ears you have!" "All the better to hear you with!" "What big eyes you have!" "All the better to see you with!" "What big teeth you have!" "ALL THE BETTER TO EAT YOU WITH!"', illustration: '🐺😱👧' },
        { text: 'Little Red Riding Hood screamed! A huntsman heard her and rushed in. He chased the wolf away. Grandmother stepped out safely from a closet. "Always stay on the path," said grandmother. "Yes, I will — forever!" promised Little Red Riding Hood.', illustration: '👨‍🌾🐺👧👵❤️' }
      ],
      questions: [
        { q: 'What did Little Red Riding Hood\'s mother warn her?', choices: ['Run very fast','Stay on the path','Don\'t talk to grandmother','Eat all the food'], answer: 'Stay on the path' },
        { q: 'Why did the wolf arrive at grandmother\'s house first?', choices: ['He could fly','He took a shortcut','He ran faster','He had a horse'], answer: 'He took a shortcut' },
        { q: 'Who saved Little Red Riding Hood?', choices: ['Her mother','A fairy','A huntsman','Her father'], answer: 'A huntsman' },
        { q: 'What lesson did this story teach?', choices: ['Wolves are dangerous','Grandmothers are kind','Always stay on the path and don\'t talk to strangers','Red hoods are magical'], answer: 'Always stay on the path and don\'t talk to strangers' }
      ]
    },
    {
      id: 'ugly-duckling',
      title: 'The Ugly Duckling',
      level: 'readers',
      illustration: '🦢',
      pages: [
        { text: 'In a nest by the pond, a mother duck watched her eggs hatch. One by one, yellow ducklings popped out — but the last egg was much larger. When it hatched, out came a big, gray, clumsy bird.', illustration: '🐣🐥🦆' },
        { text: '"What an ugly duckling!" said everyone. The other animals teased him. Even his brothers and sisters would not play with him. The gray duckling felt very sad and very alone.', illustration: '🐥😢🦆' },
        { text: 'He ran away from the pond. He wandered through swamps and fields, hiding from hunters, fighting the cold. All winter long he was lonely.', illustration: '❄️🌾😔' },
        { text: 'Spring came. The duckling, now much larger, saw some beautiful white birds gliding on the pond. He had never seen anything so graceful. "I will fly to them, even though they will surely reject me," he thought.', illustration: '🌸🦢✨' },
        { text: 'He flew to the pond and bowed his head sadly — and saw his own reflection. He was no longer gray and clumsy! He had grown into a beautiful white swan!', illustration: '🦢💫🌊' },
        { text: '"You are the most beautiful of all!" cried the other swans, and they welcomed him into their flock. Children ran to the pond to watch. "Look at the new swan — he is the most beautiful!"', illustration: '🦢🦢🦢👧👦😊' },
        { text: 'The swan remembered how sad he had once been, and he never looked down on anyone. He had learned that everyone can blossom — if only they are given time.', illustration: '🦢❤️🌸✨' }
      ],
      questions: [
        { q: 'Why was the ugly duckling different?', choices: ['He was smaller than the others','He was a large gray bird, not a yellow duckling','He couldn\'t swim','He had no feathers'], answer: 'He was a large gray bird, not a yellow duckling' },
        { q: 'How did the duckling feel during the winter?', choices: ['Happy and warm','Excited','Lonely and sad','Busy and content'], answer: 'Lonely and sad' },
        { q: 'What did the duckling discover about himself in spring?', choices: ['He was a goose','He had beautiful wings','He had grown into a swan','He could talk'], answer: 'He had grown into a swan' },
        { q: 'What lesson does this story teach?', choices: ['Ducks are better than swans','Everyone can blossom if given time','Ponds are dangerous','Spring is the best season'], answer: 'Everyone can blossom if given time' }
      ]
    },
    {
      id: 'town-mouse',
      title: 'The Town Mouse and the Country Mouse',
      level: 'champions',
      illustration: '🐭',
      pages: [
        { text: 'Country Mouse lived in a cozy hole beneath an old oak tree. He ate simple food — grain, seeds, and berries — and was perfectly happy. One day, his cousin Town Mouse came to visit.', illustration: '🐭🌳🍂' },
        { text: '"This is all you eat?" laughed Town Mouse. "In the city, we feast on cheese, cake, and everything wonderful! Come with me — I\'ll show you how to really live!"', illustration: '🐭🧀🎂😮' },
        { text: 'Country Mouse agreed. They traveled to the city, to a grand house with a magnificent dining table covered in food. "This is amazing!" gasped Country Mouse.', illustration: '🐭🏙️🍽️✨' },
        { text: 'But just as they were eating, a great CAT leapt onto the table! They barely escaped. Then two DOGS rushed in barking. The mice dove into a crack in the wall, trembling.', illustration: '🐱😱🐭💨🐕' },
        { text: '"Is it always like this?" whispered Country Mouse. "Oh yes," said Town Mouse, "but the food is so good! You get used to it."', illustration: '🐭😨🧀' },
        { text: '"I do not think I could ever get used to it," said Country Mouse. "I am going home. I would rather have plain food in peace than a feast in fear!"', illustration: '🐭🌳❤️😊' },
        { text: 'Country Mouse returned to his simple hole under the oak tree. He ate his grain and berries in perfect peace, and never wished for more than what he had.', illustration: '🐭🍂🌰😊' }
      ],
      questions: [
        { q: 'Where did Country Mouse live?', choices: ['In a city mansion','In a hole under an oak tree','In a barn','In a field'], answer: 'In a hole under an oak tree' },
        { q: 'Why did Town Mouse invite Country Mouse to the city?', choices: ['He was lonely','He wanted to show off the fine food','He needed help','He wanted to race'], answer: 'He wanted to show off the fine food' },
        { q: 'What dangers did they face at the dining table?', choices: ['A flood','A fire','A cat and two dogs','A large spider'], answer: 'A cat and two dogs' },
        { q: 'What did Country Mouse decide at the end?', choices: ['To stay in the city','To build a bigger home','To return to his simple peaceful life','To invite more mice to the city'], answer: 'To return to his simple peaceful life' },
        { q: 'What is the moral of this story?', choices: ['Cities are dangerous','It is better to live simply in peace than richly in fear','Town mice are unkind','Country mice are boring'], answer: 'It is better to live simply in peace than richly in fear' }
      ]
    },
    {
      id: 'hop-flop-pop',
      title: 'Hop, Flop, Pop!',
      level: 'seedlings',
      illustration: '🐸',
      pages: [
        { text: 'A frog sat on a log. "I can hop!" said the frog. Hop! Hop! Hop! The frog went hop, hop, hop — all the way to the top of the hill.', illustration: '🐸🪵⬆️' },
        { text: 'A dog saw the frog. "I can hop too!" said the dog. Flop! The dog went FLOP! He did not hop. He just flopped with a plop on the grass.', illustration: '🐕😂💚' },
        { text: '"Let me try!" said a mop. "Mops can\'t hop," said the frog. But the mop went pop! And out from the mop came a small yellow top.', illustration: '🧹🔔🟡' },
        { text: '"The top can spin!" said the frog. "Spin, top, spin!" The top went round and round. Then it went — POP! — and landed right on the dog\'s nose.', illustration: '🟡😵🐕' },
        { text: '"Hop!" said the frog. "Flop!" said the dog. "Pop!" said the top. And they all laughed until the sun went down and the stars came out to hop and flop and pop in the night sky!', illustration: '🐸🐕🌟💫😄' }
      ],
      questions: [
        { q: 'What could the frog do?', choices: ['Flop','Pop','Hop','Spin'], answer: 'Hop' },
        { q: 'What happened when the dog tried to hop?', choices: ['He hopped very high','He flopped on the grass','He ran away','He fell in the water'], answer: 'He flopped on the grass' },
        { q: 'What came out of the mop?', choices: ['A frog','A dog','A small yellow top','A coin'], answer: 'A small yellow top' },
        { q: 'Where did the top land?', choices: ['In the water','On the frog\'s head','On the dog\'s nose','Under the mop'], answer: 'On the dog\'s nose' }
      ]
    },
    {
      id: 'bug-on-rug',
      title: 'The Bug on the Rug',
      level: 'seedlings',
      illustration: '🐛',
      pages: [
        { text: 'There is a bug on a rug. The bug is snug on the rug. "I like this rug," said the bug. "It is warm and snug."', illustration: '🐛🟥😊' },
        { text: 'A pug saw the bug on the rug. "What is that bug doing on my rug?" said the pug. The pug tugged at the rug. The bug held on tight!', illustration: '🐶🐛🟥💪' },
        { text: '"This rug is BIG!" said the bug. "There is room for a bug AND a pug! Come, sit! Be snug with me on this rug!"', illustration: '🐛🐶🟥😄' },
        { text: 'The pug sat on the rug with the bug. Then a jug fell off a shelf — THUG! It rolled onto the rug too. Now there was a bug, a pug, AND a jug on the rug!', illustration: '🐛🐶🫙🟥' },
        { text: '"This rug," said the bug, "is a very good rug." "It is snug," agreed the pug. "It IS a good rug," said the jug. (Jugs do not usually talk — but this one did!)', illustration: '🐛🐶🫙😄✨' }
      ],
      questions: [
        { q: 'Who was on the rug first?', choices: ['The pug','The jug','The bug','Nobody'], answer: 'The bug' },
        { q: 'What did the pug do when it saw the bug?', choices: ['It ran away','It tugged at the rug','It sat down nicely','It ate the bug'], answer: 'It tugged at the rug' },
        { q: 'What fell off the shelf?', choices: ['A mug','A jug','A plug','A tug'], answer: 'A jug' },
        { q: 'What rhyming pattern does this story use?', choices: ['-ig words','-ug words','-an words','-at words'], answer: '-ug words' }
      ]
    },
    {
      id: 'green-frog-log',
      title: 'Green Frog on a Log',
      level: 'seedlings',
      illustration: '🐸',
      pages: [
        { text: 'There was a green frog on a log by a bog. The frog sat in the fog by the bog on the log. "This is my log," said the frog. "In the fog, by the bog, this is my log."', illustration: '🐸🪵🌫️' },
        { text: 'A dog came jogging through the fog. "Can I sit on your log?" asked the dog. "It is a big log," said the frog. "Yes, you may sit on my log."', illustration: '🐶🐸🪵' },
        { text: 'Then a hog came through the bog. Slop, slop, slop! "Can I sit on your log?" said the hog. "It is a VERY big log," said the frog. "Yes, you may sit too."', illustration: '🐷🐸🐶🪵' },
        { text: 'Then a cog — a big metal cog from an old machine — rolled out of the fog and bonked into the log! The frog, the dog, and the hog all went plop into the bog!', illustration: '⚙️💥🐸🐶🐷💦' },
        { text: 'SPLASH! The frog, the dog, and the hog were all in the bog. "Well," said the frog, "I suppose this is better than sitting on a log in the fog by the bog."', illustration: '🐸🐶🐷💦😆' }
      ],
      questions: [
        { q: 'Where was the frog sitting?', choices: ['In the water','On a log by a bog','In a tree','On a rock'], answer: 'On a log by a bog' },
        { q: 'Who asked to sit on the log second?', choices: ['The dog','The frog','The hog','The cog'], answer: 'The hog' },
        { q: 'What knocked them all into the bog?', choices: ['The wind','A wave','A big metal cog','The dog jumped'], answer: 'A big metal cog' },
        { q: 'What rhyming family does this story use a LOT?', choices: ['-at','-og','-in','-un'], answer: '-og' }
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
