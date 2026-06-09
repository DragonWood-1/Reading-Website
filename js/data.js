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
  ]
};
