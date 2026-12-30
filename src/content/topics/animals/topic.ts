import type { HebrewText, Level, Sentence, Topic, Word } from '../../types.ts'

/** Every animal is "he" or "she" in Hebrew, and the colour has to agree. */
type Gender = 'm' | 'f'

const h = (he: string, nikud: string, tr: string): HebrewText => ({ he, nikud, tr })
const uid = (id: string) => `animals.${id}`

const thisIs: Record<Gender, HebrewText> = { m: h('זה', 'זֶה', 'зе'), f: h('זאת', 'זֹאת', 'зот') }
const theseAre = h('אלה', 'אֵלֶּה', 'е́ле')
const other = (g: Gender): Gender => (g === 'm' ? 'f' : 'm')

interface Animal {
  gender: Gender
  word: HebrewText
  uk: string
  /** Gender of the Ukrainian noun; it is not always the same as in Hebrew. */
  ukGender: Gender
  /** Coat when no colour is named. */
  coat: string
  /** The same animal of the other sex. */
  partner?: string
}

const animals: Record<string, Animal> = {
  cat: { gender: 'm', word: h('חתול', 'חָתוּל', 'хату́ль'), uk: 'кіт', ukGender: 'm', coat: 'tabby', partner: 'catShe' },
  catShe: { gender: 'f', word: h('חתולה', 'חֲתוּלָה', 'хатула́'), uk: 'кішка', ukGender: 'f', coat: 'tabby', partner: 'cat' },
  dog: { gender: 'm', word: h('כלב', 'כֶּלֶב', 'ке́лев'), uk: 'пес', ukGender: 'm', coat: 'brown', partner: 'dogShe' },
  dogShe: { gender: 'f', word: h('כלבה', 'כַּלְבָּה', 'кальба́'), uk: 'собака', ukGender: 'f', coat: 'brown', partner: 'dog' },
  horse: { gender: 'm', word: h('סוס', 'סוּס', 'сус'), uk: 'кінь', ukGender: 'm', coat: 'brown', partner: 'horseShe' },
  horseShe: { gender: 'f', word: h('סוסה', 'סוּסָה', 'суса́'), uk: 'кобила', ukGender: 'f', coat: 'brown', partner: 'horse' },
  bull: { gender: 'm', word: h('שור', 'שׁוֹר', 'шор'), uk: 'бик', ukGender: 'm', coat: 'dark', partner: 'cow' },
  cow: { gender: 'f', word: h('פרה', 'פָּרָה', 'пара́'), uk: 'корова', ukGender: 'f', coat: 'spotted', partner: 'bull' },
  mouse: { gender: 'm', word: h('עכבר', 'עַכְבָּר', 'ахба́р'), uk: 'мишка', ukGender: 'f', coat: 'grey' },
  parrot: { gender: 'm', word: h('תוכי', 'תּוּכִּי', 'ту́кі'), uk: 'папуга', ukGender: 'm', coat: 'bright' },
}

const colors: Record<string, { he: Record<Gender, HebrewText>; uk: Record<Gender, string> }> = {
  red: { he: { m: h('אדום', 'אָדוֹם', 'адо́м'), f: h('אדומה', 'אֲדוּמָּה', 'адума́') }, uk: { m: 'червоний', f: 'червона' } },
  blue: { he: { m: h('כחול', 'כָּחוֹל', 'кахо́ль'), f: h('כחולה', 'כְּחוּלָּה', 'кхула́') }, uk: { m: 'синій', f: 'синя' } },
  green: { he: { m: h('ירוק', 'יָרוֹק', 'яро́к'), f: h('ירוקה', 'יְרוּקָּה', 'єрука́') }, uk: { m: 'зелений', f: 'зелена' } },
  yellow: { he: { m: h('צהוב', 'צָהוֹב', 'цаго́в'), f: h('צהובה', 'צְהוּבָּה', 'цегуба́') }, uk: { m: 'жовтий', f: 'жовта' } },
  // Ukrainian has its own word for an orange coat.
  orange: { he: { m: h('כתום', 'כָּתוֹם', 'като́м'), f: h('כתומה', 'כְּתוּמָּה', 'ктума́') }, uk: { m: 'рудий', f: 'руда' } },
  purple: { he: { m: h('סגול', 'סָגוֹל', 'саго́ль'), f: h('סגולה', 'סְגוּלָּה', 'сгула́') }, uk: { m: 'фіолетовий', f: 'фіолетова' } },
  white: { he: { m: h('לבן', 'לָבָן', 'лава́н'), f: h('לבנה', 'לְבָנָה', 'левана́') }, uk: { m: 'білий', f: 'біла' } },
  black: { he: { m: h('שחור', 'שָׁחוֹר', 'шахо́р'), f: h('שחורה', 'שְׁחוֹרָה', 'шхора́') }, uk: { m: 'чорний', f: 'чорна' } },
}

/** Coloured animals to learn, as [animal, colour]. */
const friends: [string, string][] = [
  ['dogShe', 'white'], ['cat', 'orange'], ['parrot', 'green'], ['dog', 'black'], ['catShe', 'black'],
  ['horse', 'white'], ['cow', 'purple'], ['mouse', 'blue'],
]

const friendId = (animal: string, color: string) => `${animal}-${color}`
const together = (a: HebrewText, b: HebrewText) => h(`${a.he} ${b.he}`, `${a.nikud} ${b.nikud}`, `${a.tr} ${b.tr}`)
const ukNames = (g: Gender, not: string) => Object.values(animals).filter((a) => a.ukGender === g && a.uk !== not).map((a) => a.uk)

const animalWords: Word[] = Object.entries(animals).map(([id, a]) => ({
  id: uid(id), ...a.word, uk: a.uk, group: 'animal', art: { kind: id, tint: a.coat }, exampleId: uid(`is-${id}`),
}))

const friendWords: Word[] = friends.map(([id, c]) => ({
  id: uid(friendId(id, c)), ...together(animals[id].word, colors[c].he[animals[id].gender]),
  uk: `${colors[c].uk[animals[id].ukGender]} ${animals[id].uk}`,
  group: 'friend', art: { kind: id, tint: c }, exampleId: uid(`is-${friendId(id, c)}`),
}))

/** "This is a dog": the child chooses between "he" זה and "she" זאת. */
const who: Sentence[] = Object.entries(animals).map(([id, a]) => ({
  id: uid(`is-${id}`),
  tokens: [thisIs[a.gender], a.word],
  gap: { index: 0, distractors: [thisIs[other(a.gender)], theseAre] },
  uk: ['це', a.uk],
  ukDistractors: Object.values(animals).filter((x) => x.uk !== a.uk).map((x) => x.uk),
  wordIds: [uid(id)],
  art: { kind: id, tint: a.coat },
  altArt: a.partner ? [{ kind: a.partner, tint: animals[a.partner].coat }] : undefined,
}))

/** The colour hides; one of the wrong answers may be the same colour in the other gender. */
const coloured = friends.map(([id, c]) => {
  const a = animals[id]
  const others = Object.keys(colors).filter((x) => x !== c)
  return {
    a, color: colors[c].he[a.gender], ukColor: colors[c].uk[a.ukGender], key: friendId(id, c),
    distractors: [colors[c].he[other(a.gender)], ...others.map((x) => colors[x].he[a.gender])],
    ukDistractors: [...others.map((x) => colors[x].uk[a.ukGender]), ...ukNames(a.ukGender, a.uk)],
    wordIds: [uid(id), uid(friendId(id, c))],
    art: { kind: id, tint: c },
    altArt: [...others.map((x) => ({ kind: id, tint: x })), ...(a.partner ? Array(3).fill({ kind: a.partner, tint: c }) : [])],
  }
})

const phrases: Sentence[] = coloured.map(({ a, color, ukColor, key, distractors, ...rest }) => ({
  ...rest, id: uid(`the-${key}`), tokens: [a.word, color], gap: { index: 1, distractors }, uk: [ukColor, a.uk],
}))

const stories: Sentence[] = coloured.map(({ a, color, ukColor, key, distractors, ...rest }) => ({
  ...rest, id: uid(`is-${key}`), tokens: [thisIs[a.gender], a.word, color], gap: { index: 2, distractors }, uk: ['це', ukColor, a.uk],
}))

const ids = (...list: string[]) => list.map(uid)
const idsOf = (list: Sentence[]) => list.map((s) => s.id)

const levels: Level[] = [
  {
    id: '1', title: 'Кіт і пес',
    stages: [{ introduce: ids('cat', 'catShe'), rounds: 3 }, { introduce: ids('dog', 'dogShe'), rounds: 7 }],
    formats: ['heToArt', 'listen', 'artToHe', 'pop', 'pairs'], sentences: [],
  },
  {
    id: '2', title: 'Він чи вона?',
    stages: [{ rounds: 11 }],
    formats: ['gap', 'heToUk', 'ukToHe', 'listen', 'build', 'pairs'], sentences: idsOf(who),
  },
  {
    id: '3', title: 'На фермі',
    stages: [{ introduce: ids('horse', 'horseShe'), rounds: 4 }, { introduce: ids('bull', 'cow'), rounds: 8 }],
    formats: ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs', 'gap'], sentences: idsOf(who),
  },
  {
    id: '4', title: 'Малі друзі',
    stages: [{ introduce: ids('mouse', 'parrot'), rounds: 12 }],
    formats: ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs', 'gap', 'translate'], sentences: idsOf(who),
  },
  {
    id: '5', title: 'Кольорові друзі',
    stages: [
      { introduce: ids('dogShe-white', 'cat-orange', 'parrot-green'), rounds: 4 },
      { introduce: ids('dog-black', 'catShe-black'), rounds: 8 },
    ],
    formats: ['sentenceToArt', 'heToArt', 'listenSentence', 'gap', 'pairs', 'heToUk'], sentences: idsOf(phrases),
  },
  {
    id: '6', title: 'Дивні тваринки',
    stages: [{ introduce: ids('horse-white', 'cow-purple', 'mouse-blue'), rounds: 12 }],
    formats: ['sentenceToArt', 'artToHe', 'listenSentence', 'gap', 'build', 'pairs', 'ukToHe'], sentences: idsOf(phrases),
  },
  {
    id: '7', title: 'Розкажи, хто це',
    stages: [{ rounds: 12 }],
    formats: ['gap', 'sentenceToArt', 'listenSentence', 'build', 'translate'], sentences: idsOf(stories),
  },
  {
    id: '8', title: 'Велике свято',
    stages: [{ rounds: 15 }],
    formats: ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs', 'gap', 'sentenceToArt', 'listenSentence', 'build', 'translate'],
    sentences: [...idsOf(who), ...idsOf(stories)],
  },
]

const topic: Topic = {
  id: 'animals', title: 'Тваринки', order: 2, icon: 'topicAnimals',
  words: [...animalWords, ...friendWords], sentences: [...who, ...phrases, ...stories], levels,
}
export default topic
