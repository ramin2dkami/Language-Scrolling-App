import { Post, Scene } from '../types';

const S = {
  gold: '#FFD45C',
  coral: '#F8786B',
  teal: '#7FD6B2',
  sky: '#9CC7FF',
  lilac: '#CBB8FF',
  peach: '#FFC9A3',
};
const BOY = '🧑🏽‍🦱';
const GIRL = '👩🏽';
const talk = (bg: string, bubbles: string[], prop?: string): Scene => ({ bg, chars: [BOY, GIRL], bubbles, prop });

export const SEED_POSTS: Post[] = [
  // ---------- A1: fundamentals as scrollable lessons ----------
  {
    id: 'lesson-greetings', type: 'lesson', level: 'A1', topic: 'basics',
    concepts: ['hola', 'buenos-dias', 'buenas-tardes', 'buenas-noches', 'adios'],
    title: 'Greetings 101', intro: 'Tap a phrase to hear it. Save the ones you want to practice.',
    scene: { bg: S.gold, chars: [BOY, '👋', GIRL] },
    items: [
      { es: 'Hola', en: 'Hello' }, { es: 'Buenos días', en: 'Good morning' },
      { es: 'Buenas tardes', en: 'Good afternoon' }, { es: 'Buenas noches', en: 'Good evening / good night' },
      { es: 'Adiós', en: 'Goodbye' },
    ],
  },
  {
    id: 'lesson-polite', type: 'lesson', level: 'A1', topic: 'basics',
    concepts: ['gracias', 'por-favor', 'de-nada', 'perdon'],
    title: 'Be polite', intro: 'Four tiny words that open every door.',
    scene: { bg: S.teal, chars: [GIRL, '🙏'] },
    items: [
      { es: 'Por favor', en: 'Please' }, { es: 'Gracias', en: 'Thank you' },
      { es: 'De nada', en: "You're welcome" }, { es: 'Perdón', en: 'Sorry / excuse me' },
    ],
  },
  {
    id: 'lesson-intro', type: 'lesson', level: 'A1', topic: 'basics',
    concepts: ['me-llamo', 'mucho-gusto', 'como-estas'],
    title: 'Introduce yourself', intro: 'Meeting someone? Start here.',
    scene: talk(S.sky, ['Me llamo Ana.', 'Mucho gusto.']),
    items: [
      { es: 'Me llamo Ana', en: 'My name is Ana' }, { es: 'Mucho gusto', en: 'Nice to meet you' },
      { es: '¿Cómo estás?', en: 'How are you?' },
    ],
  },
  {
    id: 'lesson-numbers', type: 'lesson', level: 'A1', topic: 'basics',
    concepts: ['uno', 'dos', 'tres', 'cuatro', 'cinco'],
    title: 'Numbers 1–5', intro: 'Count along with the audio.',
    scene: { bg: S.lilac, chars: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'] },
    items: [
      { es: 'Uno', en: 'One' }, { es: 'Dos', en: 'Two' }, { es: 'Tres', en: 'Three' },
      { es: 'Cuatro', en: 'Four' }, { es: 'Cinco', en: 'Five' },
    ],
  },
  {
    id: 'lesson-food', type: 'lesson', level: 'A1', topic: 'food',
    concepts: ['el-agua', 'el-taco', 'tengo-hambre', 'la-cuenta', 'quiero'],
    title: 'At the restaurant', intro: 'Order like a local.',
    scene: { bg: S.peach, chars: ['🌮', '💧', '🧾'] },
    items: [
      { es: 'Tengo hambre', en: "I'm hungry" }, { es: 'Quiero un taco', en: 'I want a taco' },
      { es: 'El agua, por favor', en: 'Water, please' }, { es: 'La cuenta, por favor', en: 'The check, please' },
    ],
  },
  {
    id: 'match-greetings', type: 'match', level: 'A1', topic: 'basics',
    concepts: ['hola', 'gracias', 'adios', 'por-favor'], title: 'Match the greetings',
    pairs: [
      { es: 'Hola', en: 'Hello' }, { es: 'Gracias', en: 'Thank you' },
      { es: 'Adiós', en: 'Goodbye' }, { es: 'Por favor', en: 'Please' },
    ],
  },
  {
    id: 'match-food', type: 'match', level: 'A1', topic: 'food',
    concepts: ['el-agua', 'el-taco', 'la-cuenta', 'tengo-hambre'], title: 'Food match-up',
    pairs: [
      { es: 'El agua', en: 'The water' }, { es: 'El taco', en: 'The taco' },
      { es: 'La cuenta', en: 'The check' }, { es: 'Tengo hambre', en: "I'm hungry" },
    ],
  },
  {
    id: 'order-name', type: 'order', level: 'A1', topic: 'basics', concepts: ['me-llamo'],
    prompt: 'My name is Ana.', words: ['Me', 'llamo', 'Ana'], extra: ['soy'],
    scene: { bg: S.sky, chars: [GIRL] },
  },
  {
    id: 'order-hungry', type: 'order', level: 'A1', topic: 'food', concepts: ['tengo-hambre'],
    prompt: "I'm hungry.", words: ['Tengo', 'mucha', 'hambre'], extra: ['tienes'],
    scene: { bg: S.peach, chars: ['🤤'] },
  },
  {
    id: 'cloze-hambre', type: 'cloze', level: 'A1', topic: 'food', concepts: ['tengo-hambre'],
    sentence: 'Yo ___ hambre.', scene: { bg: S.peach, chars: [BOY, '🌮'] },
    question: 'Complete the sentence: "I\'m hungry."', options: ['tengo', 'tiene', 'tener'], answer: 0,
    explanation: 'With "yo" (I) you use "tengo". Spanish says "I have hunger" instead of "I am hungry".',
    phrase: { es: 'Tengo hambre', en: "I'm hungry" },
  },
  {
    id: 'conv-tacos', type: 'conversation', level: 'A1', topic: 'food', concepts: ['el-taco', 'el-agua', 'tres'],
    scene: { bg: S.peach, chars: ['🧑🏽‍🍳', GIRL], bubbles: ['¿Qué desea?', 'Tres tacos y un agua, por favor.'], prop: '🌮' },
    audio: '¿Qué desea? Tres tacos y un agua, por favor.',
    question: 'What does she order?', options: ['Three tacos and a water', 'Two tacos and a juice', 'One taco and a water'], answer: 0,
    explanation: '"Tres" is three, "un agua" is a water. "Por favor" keeps it polite.',
    phrase: { es: 'Tres tacos y un agua, por favor', en: 'Three tacos and a water, please' },
  },
  {
    id: 'conv-bano', type: 'conversation', level: 'A1', topic: 'travel', concepts: ['donde-esta', 'el-bano', 'perdon'],
    scene: talk(S.sky, ['Perdón, ¿dónde está el baño?', 'A la derecha.']),
    audio: 'Perdón, ¿dónde está el baño? A la derecha.',
    question: 'Where is the bathroom?', options: ['To the left', 'To the right', 'Upstairs'], answer: 1,
    explanation: '"A la derecha" means "to the right". "¿Dónde está…?" is how you ask where something is.',
    phrase: { es: '¿Dónde está el baño?', en: 'Where is the bathroom?' },
  },

  // ---------- A2 ----------
  {
    id: 'conv-ocho', type: 'conversation', level: 'A2', topic: 'everyday', concepts: ['ocho-y-media'],
    scene: talk(S.gold, ['¿A las ocho?', 'Mejor a las ocho y media.'], '🕣'),
    audio: '¿A las ocho? Mejor a las ocho y media.',
    question: 'What time are they meeting?', options: ['8:00', '8:30', '9:30'], answer: 1,
    explanation: '"Ocho y media" means eight thirty. "Media" is "half".',
    phrase: { es: 'Ocho y media', en: 'Half past eight' },
  },
  {
    id: 'meme-yavoy', type: 'meme', level: 'A2', topic: 'everyday', concepts: ['ya-voy', 'en-pijama'],
    panels: [
      { scene: { bg: S.coral, chars: [BOY, '📱'] }, caption: 'Ya voy.' },
      { scene: { bg: S.coral, chars: ['🛋️', '😴', '🐱'] }, caption: 'Yo, todavía en pijama.' },
    ],
    audio: 'Ya voy. Yo, todavía en pijama.',
    question: "What's the joke?",
    options: ["He says he's on his way but is still in pajamas", 'He is tired of his phone', 'He is late for the cinema'], answer: 0,
    explanation: '"Ya voy" literally means "I\'m going now", but people say it when they have not even left yet. "Todavía en pijama" means "still in pajamas".',
    phrase: { es: 'Ya voy', en: "I'm coming" },
  },
  {
    id: 'conv-cine-mx', speaker: { name: 'Sofía', region: 'mexico' }, type: 'conversation', level: 'A2', topic: 'everyday', variety: 'mexico', concepts: ['te-late', 'ocho-y-media'],
    scene: talk(S.teal, ['¿Vamos al cine?', '¿Te late? La película empieza a las ocho y media.'], '🎬'),
    audio: '¿Vamos al cine? ¿Te late? La película empieza a las ocho y media.',
    question: 'What does "¿Te late?" mean here?', options: ['Are you late?', 'Are you up for it?', 'Do you like movies?'], answer: 1,
    explanation: 'In Mexico "¿Te late?" is a casual way to ask "Does that sound good to you?". It has nothing to do with being late.',
    phrase: { es: '¿Te late?', en: 'Are you up for it?' },
  },
  {
    id: 'conv-cine-es', speaker: { name: 'Lucía', region: 'spain' }, type: 'conversation', level: 'A2', topic: 'everyday', variety: 'spain', concepts: ['te-apetece', 'ocho-y-media'],
    scene: talk(S.teal, ['¿Vamos al cine?', '¿Te apetece? La película empieza a las ocho y media.'], '🎬'),
    audio: '¿Vamos al cine? ¿Te apetece? La película empieza a las ocho y media.',
    question: 'What does "¿Te apetece?" mean here?', options: ['Are you hungry?', 'Do you fancy it?', 'Are you ready?'], answer: 1,
    explanation: 'In Spain "¿Te apetece?" asks if you feel like doing something.',
    phrase: { es: '¿Te apetece?', en: 'Do you fancy it?' },
  },
  {
    id: 'conv-boleto', speaker: { name: 'Valeria', region: 'mexico' }, type: 'conversation', level: 'A2', topic: 'travel', variety: 'mexico', concepts: ['el-boleto', 'a-la-izquierda'],
    scene: { bg: S.sky, chars: ['🧑🏽‍✈️', GIRL], bubbles: ['Su boleto, por favor.', 'Aquí tiene. ¿El andén está a la izquierda?'], prop: '🎫' },
    audio: 'Su boleto, por favor. Aquí tiene. ¿El andén está a la izquierda?',
    question: 'What does she ask about?', options: ['The platform being on the left', 'The price of the ticket', 'The train time'], answer: 0,
    explanation: '"El andén" is the platform and "a la izquierda" means "on the left".',
    phrase: { es: 'A la izquierda', en: 'To the left' },
  },
  {
    id: 'cloze-cancion', type: 'cloze', level: 'A2', topic: 'music', concepts: ['me-gusta-cantar', 'la-cancion'],
    sentence: 'Me gusta ___ esta canción.', scene: { bg: S.lilac, chars: [GIRL, '🎤'] },
    question: 'Which verb completes "I like to sing this song"?', options: ['cantar', 'canto', 'cantas'], answer: 0,
    explanation: 'After "me gusta" you use the infinitive: "cantar".',
    phrase: { es: 'Me gusta cantar', en: 'I like to sing' },
  },
  {
    id: 'order-movie', type: 'order', level: 'A2', topic: 'everyday', concepts: ['ocho-y-media'],
    prompt: 'The movie starts at eight thirty.', words: ['La', 'película', 'empieza', 'a', 'las', 'ocho', 'y', 'media'], extra: ['tarde'],
    scene: { bg: S.teal, chars: ['🎬'] },
  },
  {
    id: 'match-everyday', type: 'match', level: 'A2', topic: 'everyday', concepts: ['ya-voy', 'tarde', 'en-pijama', 'ocho-y-media'],
    title: 'Everyday phrases',
    pairs: [
      { es: 'Ya voy', en: "I'm coming" }, { es: 'Tarde', en: 'Late' },
      { es: 'En pijama', en: 'In pajamas' }, { es: 'Ocho y media', en: 'Half past eight' },
    ],
  },
  {
    id: 'match-travel', type: 'match', level: 'A2', topic: 'travel', concepts: ['el-boleto', 'a-la-derecha', 'a-la-izquierda', 'el-bano'],
    title: 'Travel words',
    pairs: [
      { es: 'El boleto', en: 'The ticket' }, { es: 'A la derecha', en: 'To the right' },
      { es: 'A la izquierda', en: 'To the left' }, { es: 'El baño', en: 'The bathroom' },
    ],
  },
  {
    id: 'video-sample-music', type: 'video', level: 'A2', topic: 'music', concepts: ['la-cancion', 'me-gusta-cantar'], sample: true,
    source: { platform: 'youtube', url: 'https://www.youtube.com/shorts/SAMPLE_ID', creator: 'Sample creator', title: 'Sample Short (placeholder)' },
    transcript: 'Me encanta esta canción. La canto todos los días.',
    scene: { bg: S.lilac, chars: ['📱', '🎶'] },
    question: 'How often does the speaker sing this song?', options: ['Every day', 'Once a week', 'Never'], answer: 0,
    explanation: '"Todos los días" means "every day". "La canto" = "I sing it".',
    phrase: { es: 'Todos los días', en: 'Every day' },
  },

  // ---------- B1 ----------
  {
    id: 'conv-estacion', type: 'conversation', level: 'B1', topic: 'travel', concepts: ['donde-esta', 'a-la-izquierda', 'perdon'],
    scene: talk(S.sky, ['Perdón, ¿dónde está la estación?', 'Siga derecho y gire a la izquierda.']),
    audio: 'Perdón, ¿dónde está la estación? Siga derecho y gire a la izquierda.',
    question: 'What are the directions?', options: ['Go straight, then turn left', 'Turn right, then go straight', 'Turn left, then turn right'], answer: 0,
    explanation: '"Siga derecho" is "keep going straight" and "gire a la izquierda" is "turn left".',
    phrase: { es: 'Siga derecho', en: 'Keep going straight' },
  },
  {
    id: 'conv-concierto', speaker: { name: 'Diego', gender: 'm', region: 'mexico' }, type: 'conversation', level: 'B1', topic: 'music', concepts: ['el-concierto', 'a-poco'],
    scene: talk(S.lilac, ['Conseguí boletos para el concierto del sábado.', '¿A poco? ¡Qué padre!'], '🎸'),
    audio: 'Conseguí boletos para el concierto del sábado. ¿A poco? ¡Qué padre!',
    variety: 'mexico',
    question: 'How does she react?', options: ['Surprised and happy', 'Annoyed', 'She does not care'], answer: 0,
    explanation: '"¿A poco?" is a Mexican way to say "Really?!" and "¡Qué padre!" means "How cool!".',
    phrase: { es: '¿A poco?', en: 'Really?' },
  },
  {
    id: 'conv-vale', speaker: { name: 'Carmen', region: 'spain' }, type: 'conversation', level: 'B1', topic: 'everyday', variety: 'spain', concepts: ['vale', 'no-pasa-nada'],
    scene: talk(S.gold, ['Perdona, llego tarde.', 'No pasa nada. Vale, empecemos.']),
    audio: 'Perdona, llego tarde. No pasa nada. Vale, empecemos.',
    question: 'What does "No pasa nada" mean?', options: ["It's no problem", 'Nothing is happening', "Don't go"], answer: 0,
    explanation: '"No pasa nada" is a relaxed "no worries". "Vale" is the very Spanish way to say OK.',
    phrase: { es: 'No pasa nada', en: 'No worries' },
  },
  {
    id: 'meme-cola', type: 'meme', level: 'B1', topic: 'travel', concepts: ['hacer-cola'],
    panels: [
      { scene: { bg: S.sky, chars: ['🧍', '🧍', '🧍', '🧍'] }, caption: 'Hacer cola tres horas.' },
      { scene: { bg: S.sky, chars: ['🥹', '🎢'] }, caption: 'Para un paseo de dos minutos.' },
    ],
    audio: 'Hacer cola tres horas. Para un paseo de dos minutos.',
    question: "What's the joke?", options: ['The wait is far longer than the ride', 'The ride is dangerous', 'He lost his ticket'], answer: 0,
    explanation: '"Hacer cola" is "to stand in line". Three hours of waiting for a two-minute ride.',
    phrase: { es: 'Hacer cola', en: 'To stand in line' },
  },
  {
    id: 'video-sample-daily', type: 'video', level: 'B1', topic: 'everyday', concepts: ['no-pasa-nada'], sample: true,
    source: { platform: 'youtube', url: 'https://www.youtube.com/shorts/SAMPLE_ID', creator: 'Sample creator', title: 'Sample Short (placeholder)' },
    transcript: 'Se me olvidó el paraguas, pero no pasa nada.',
    scene: { bg: S.peach, chars: ['📱', '☔'] },
    question: 'What did the speaker forget?', options: ['The umbrella', 'The keys', 'The phone'], answer: 0,
    explanation: '"El paraguas" is the umbrella. "Se me olvidó" literally means "it was forgotten by me".',
    phrase: { es: 'Se me olvidó', en: 'I forgot' },
  },

  // ---------- B2 ----------
  {
    id: 'conv-ojala', type: 'conversation', level: 'B2', topic: 'everyday', concepts: ['ojala'],
    scene: talk(S.sky, ['¿Vamos a la playa mañana?', 'Ojalá que no llueva.'], '🌧️'),
    audio: '¿Vamos a la playa mañana? Ojalá que no llueva.',
    question: 'What does she want?', options: ['No rain tomorrow', 'To stay home', 'To go in the rain'], answer: 0,
    explanation: '"Ojalá" means "I hope", and it triggers the subjunctive: "no llueva".',
    phrase: { es: 'Ojalá que no llueva', en: 'I hope it does not rain' },
  },
  {
    id: 'cloze-olvido', type: 'cloze', level: 'B2', topic: 'everyday', concepts: ['se-me-olvido'],
    sentence: 'Perdón, se me ___ tu cumpleaños.', scene: { bg: S.coral, chars: [BOY, '🤦'] },
    question: 'Pick the right form: "I forgot your birthday."', options: ['olvidó', 'olvidé', 'olvidaron'], answer: 0,
    explanation: 'With "se me" the thing forgotten is the subject: "tu cumpleaños" is singular, so "olvidó".',
    phrase: { es: 'Se me olvidó', en: 'I forgot (it slipped my mind)' },
  },
  {
    id: 'order-ojala', type: 'order', level: 'B2', topic: 'everyday', concepts: ['ojala'],
    prompt: 'I hope you get better soon.', words: ['Ojalá', 'que', 'te', 'mejores', 'pronto'], extra: ['mejoras'],
    scene: { bg: S.teal, chars: ['🤞'] },
  },
  {
    id: 'conv-carro', type: 'conversation', level: 'A2', topic: 'travel', variety: 'mexico', concepts: ['el-carro'],
    scene: talk(S.sky, ['¿Cómo llegaste?', 'En mi carro. Lo estacioné afuera.'], '🚗'),
    audio: '¿Cómo llegaste? En mi carro. Lo estacioné afuera.',
    question: 'How did he get there?', options: ['By car', 'By bus', 'On foot'], answer: 0,
    explanation: 'In Mexico "el carro" (or "el auto") is the everyday word for a car.',
    phrase: { es: 'En mi carro', en: 'In my car' },
  },
  {
    id: 'conv-ordenador', type: 'conversation', level: 'B1', topic: 'everyday', variety: 'spain', concepts: ['el-ordenador'],
    scene: talk(S.lilac, ['¿Me prestas tu ordenador?', 'Claro, está en mi mochila.'], '💻'),
    audio: '¿Me prestas tu ordenador? Claro, está en mi mochila.',
    question: 'What does she ask to borrow?', options: ['A computer', 'A phone', 'A backpack'], answer: 0,
    explanation: 'In Spain a computer is "un ordenador" (from French "ordinateur").',
    phrase: { es: 'Mi ordenador', en: 'My computer' },
  },
  {
    id: 'conv-billete', speaker: { name: 'Javier', gender: 'm', region: 'spain' }, type: 'conversation', level: 'A2', topic: 'travel', variety: 'spain', concepts: ['el-billete', 'a-la-izquierda'],
    scene: { bg: S.sky, chars: ['🧑🏽‍✈️', GIRL], bubbles: ['Su billete, por favor.', 'Aquí tiene. ¿El andén está a la izquierda?'], prop: '🎫' },
    audio: 'Su billete, por favor. Aquí tiene. ¿El andén está a la izquierda?',
    question: 'What does she ask about?', options: ['The platform being on the left', 'The price of the ticket', 'The train time'], answer: 0,
    explanation: 'In Spain a transport ticket is "un billete". "El andén" is the platform and "a la izquierda" means "on the left".',
    phrase: { es: 'A la izquierda', en: 'To the left' },
  },
  {
    id: 'conv-orale', speaker: { name: 'Diego', gender: 'm', region: 'mexico' }, type: 'conversation', level: 'B1', topic: 'everyday', variety: 'mexico', concepts: ['sale', 'no-pasa-nada'],
    scene: talk(S.gold, ['Perdona, llego tarde.', 'No pasa nada. ¡Órale, empecemos!']),
    audio: 'Perdona, llego tarde. No pasa nada. ¡Órale, empecemos!',
    question: 'What does "No pasa nada" mean?', options: ["It's no problem", 'Nothing is happening', "Don't go"], answer: 0,
    explanation: '"No pasa nada" is a relaxed "no worries". "Órale" (or "sale") is the lively Mexican way to say OK or let\'s go.',
    phrase: { es: 'No pasa nada', en: 'No worries' },
  },
  {
    id: 'conv-coche', speaker: { name: 'Lucía', region: 'spain' }, type: 'conversation', level: 'A2', topic: 'travel', variety: 'spain', concepts: ['el-coche'],
    scene: talk(S.sky, ['¿Cómo llegaste?', 'En mi coche. Lo aparqué fuera.'], '🚗'),
    audio: '¿Cómo llegaste? En mi coche. Lo aparqué fuera.',
    question: 'How did he get there?', options: ['By car', 'By bus', 'On foot'], answer: 0,
    explanation: 'In Spain "el coche" is the everyday word for a car.',
    phrase: { es: 'En mi coche', en: 'In my car' },
  },
  {
    id: 'conv-computadora', speaker: { name: 'Sofía', region: 'mexico' }, type: 'conversation', level: 'B1', topic: 'everyday', variety: 'mexico', concepts: ['la-computadora'],
    scene: talk(S.lilac, ['¿Me prestas tu computadora?', 'Claro, está en mi mochila.'], '💻'),
    audio: '¿Me prestas tu computadora? Claro, está en mi mochila.',
    question: 'What does she ask to borrow?', options: ['A computer', 'A phone', 'A backpack'], answer: 0,
    explanation: 'In Mexico a computer is "una computadora" (or "una compu" casually).',
    phrase: { es: 'Mi computadora', en: 'My computer' },
  },
];
