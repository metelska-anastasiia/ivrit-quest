import type { HebrewText, Level, Sentence, Topic, Word } from '../../types.ts'

/** Hebrew agreement: masculine / feminine, singular / plural. */
type Form = 'm' | 'f' | 'mp' | 'fp'
type Forms = Record<Form, HebrewText>

const h = (he: string, nikud: string, tr: string): HebrewText => ({ he, nikud, tr })

interface Color {
  uk: string
  /** Ukrainian adjective by gender of the Ukrainian noun; "p" is plural. */
  ukForms: { m: string; f: string; n: string; p: string }
  he: Forms
}

const colors = {
  red: {
    uk: 'червоний', ukForms: { m: 'червоний', f: 'червона', n: 'червоне', p: 'червоні' },
    he: { m: h('אדום', 'אָדוֹם', 'адо́м'), f: h('אדומה', 'אֲדוּמָּה', 'адума́'), mp: h('אדומים', 'אֲדוּמִּים', 'адумі́м'), fp: h('אדומות', 'אֲדוּמּוֹת', 'адумо́т') },
  },
  blue: {
    uk: 'синій', ukForms: { m: 'синій', f: 'синя', n: 'синє', p: 'сині' },
    he: { m: h('כחול', 'כָּחוֹל', 'кахо́ль'), f: h('כחולה', 'כְּחוּלָּה', 'кхула́'), mp: h('כחולים', 'כְּחוּלִּים', 'кхулі́м'), fp: h('כחולות', 'כְּחוּלּוֹת', 'кхуло́т') },
  },
  green: {
    uk: 'зелений', ukForms: { m: 'зелений', f: 'зелена', n: 'зелене', p: 'зелені' },
    he: { m: h('ירוק', 'יָרוֹק', 'яро́к'), f: h('ירוקה', 'יְרוּקָּה', 'єрука́'), mp: h('ירוקים', 'יְרוּקִּים', 'єрукі́м'), fp: h('ירוקות', 'יְרוּקּוֹת', 'єруко́т') },
  },
  yellow: {
    uk: 'жовтий', ukForms: { m: 'жовтий', f: 'жовта', n: 'жовте', p: 'жовті' },
    he: { m: h('צהוב', 'צָהוֹב', 'цаго́в'), f: h('צהובה', 'צְהוּבָּה', 'цегуба́'), mp: h('צהובים', 'צְהוּבִּים', 'цегубі́м'), fp: h('צהובות', 'צְהוּבּוֹת', 'цегубо́т') },
  },
  orange: {
    uk: 'помаранчевий', ukForms: { m: 'помаранчевий', f: 'помаранчева', n: 'помаранчеве', p: 'помаранчеві' },
    he: { m: h('כתום', 'כָּתוֹם', 'като́м'), f: h('כתומה', 'כְּתוּמָּה', 'ктума́'), mp: h('כתומים', 'כְּתוּמִּים', 'ктумі́м'), fp: h('כתומות', 'כְּתוּמּוֹת', 'ктумо́т') },
  },
  purple: {
    uk: 'фіолетовий', ukForms: { m: 'фіолетовий', f: 'фіолетова', n: 'фіолетове', p: 'фіолетові' },
    he: { m: h('סגול', 'סָגוֹל', 'саго́ль'), f: h('סגולה', 'סְגוּלָּה', 'сгула́'), mp: h('סגולים', 'סְגוּלִּים', 'сгулі́м'), fp: h('סגולות', 'סְגוּלּוֹת', 'сгуло́т') },
  },
  white: {
    uk: 'білий', ukForms: { m: 'білий', f: 'біла', n: 'біле', p: 'білі' },
    he: { m: h('לבן', 'לָבָן', 'лава́н'), f: h('לבנה', 'לְבָנָה', 'левана́'), mp: h('לבנים', 'לְבָנִים', 'левані́м'), fp: h('לבנות', 'לְבָנוֹת', 'левано́т') },
  },
  black: {
    uk: 'чорний', ukForms: { m: 'чорний', f: 'чорна', n: 'чорне', p: 'чорні' },
    he: { m: h('שחור', 'שָׁחוֹר', 'шахо́р'), f: h('שחורה', 'שְׁחוֹרָה', 'шхора́'), mp: h('שחורים', 'שְׁחוֹרִים', 'шхорі́м'), fp: h('שחורות', 'שְׁחוֹרוֹת', 'шхоро́т') },
  },
} satisfies Record<string, Color>

type ColorId = keyof typeof colors
const colorIds = Object.keys(colors) as ColorId[]

const demonstrative: Forms = {
  m: h('הזה', 'הַזֶּה', 'га-зе́'),
  f: h('הזאת', 'הַזֹּאת', 'га-зо́т'),
  mp: h('האלה', 'הָאֵלֶּה', 'га-е́ле'),
  fp: h('האלה', 'הָאֵלֶּה', 'га-е́ле'),
}
const ukThis = { m: 'цей', f: 'ця', n: 'це', p: 'ці' }

interface Noun {
  id: string
  form: Form
  word: HebrewText
  /** The noun with the definite article; its vowel depends on the noun, so it is spelled out. */
  the: HebrewText
  uk: string
  ukGender: keyof typeof ukThis
  color: ColorId
}

const nouns: Noun[] = [
  { id: 'apple', form: 'm', word: h('תפוח', 'תַּפּוּחַ', 'тапу́ах'), the: h('התפוח', 'הַתַּפּוּחַ', 'га-тапу́ах'), uk: 'яблуко', ukGender: 'n', color: 'red' },
  { id: 'orangeFruit', form: 'm', word: h('תפוז', 'תַּפּוּז', 'тапу́з'), the: h('התפוז', 'הַתַּפּוּז', 'га-тапу́з'), uk: 'апельсин', ukGender: 'm', color: 'orange' },
  { id: 'ball', form: 'm', word: h('כדור', 'כַּדּוּר', 'каду́р'), the: h('הכדור', 'הַכַּדּוּר', 'га-каду́р'), uk: 'м’яч', ukGender: 'm', color: 'blue' },
  { id: 'banana', form: 'f', word: h('בננה', 'בָּנָנָה', 'бана́на'), the: h('הבננה', 'הַבָּנָנָה', 'га-бана́на'), uk: 'банан', ukGender: 'm', color: 'yellow' },
  { id: 'cat', form: 'm', word: h('חתול', 'חָתוּל', 'хату́ль'), the: h('החתול', 'הֶחָתוּל', 'ге-хату́ль'), uk: 'кіт', ukGender: 'm', color: 'black' },
  { id: 'sheep', form: 'f', word: h('כבשה', 'כִּבְשָׂה', 'ківса́'), the: h('הכבשה', 'הַכִּבְשָׂה', 'га-ківса́'), uk: 'вівця', ukGender: 'f', color: 'white' },
  { id: 'flower', form: 'm', word: h('פרח', 'פֶּרַח', 'пе́рах'), the: h('הפרח', 'הַפֶּרַח', 'га-пе́рах'), uk: 'квітка', ukGender: 'f', color: 'purple' },
  { id: 'apples', form: 'mp', word: h('תפוחים', 'תַּפּוּחִים', 'тапухі́м'), the: h('התפוחים', 'הַתַּפּוּחִים', 'га-тапухі́м'), uk: 'яблука', ukGender: 'p', color: 'green' },
  { id: 'bananas', form: 'fp', word: h('בננות', 'בָּנָנוֹת', 'бана́нот'), the: h('הבננות', 'הַבָּנָנוֹת', 'га-бана́нот'), uk: 'банани', ukGender: 'p', color: 'yellow' },
]

const uid = (id: string) => `colors.${id}`
const sentenceId = (noun: Noun) => uid(`this-${noun.id}`)

const colorWords: Word[] = colorIds.map((id) => ({
  id: uid(id), ...colors[id].he.m, uk: colors[id].uk, group: 'color', art: { kind: 'paint', tint: id },
}))

const nounWords: Word[] = nouns.map((n) => ({
  id: uid(n.id), ...n.word, uk: n.uk, group: 'thing', art: { kind: n.id, tint: n.color }, exampleId: sentenceId(n),
}))

/** "This <noun> is <colour>" with the demonstrative and the colour agreeing with the noun. */
const sentences: Sentence[] = nouns.map((n) => {
  const others = colorIds.filter((c) => c !== n.color)
  return {
    id: sentenceId(n),
    tokens: [n.the, demonstrative[n.form], colors[n.color].he[n.form]],
    gap: { index: 2, distractors: others.map((c) => colors[c].he[n.form]) },
    uk: [ukThis[n.ukGender], n.uk, colors[n.color].ukForms[n.ukGender]],
    ukDistractors: [
      ...others.map((c) => colors[c].ukForms[n.ukGender]),
      ...nouns.filter((x) => x.ukGender === n.ukGender && x.uk !== n.uk).map((x) => x.uk),
    ],
    wordIds: [uid(n.id), uid(n.color)],
    art: { kind: n.id, tint: n.color },
    altArt: others.map((c) => ({ kind: n.id, tint: c })),
  }
})

const ids = (...list: string[]) => list.map(uid)

const levels: Level[] = [
  {
    id: '1', title: 'Перші фарби',
    stages: [
      { introduce: ids('red', 'blue'), rounds: 3 },
      { introduce: ids('green', 'yellow'), rounds: 7 },
    ],
    formats: ['heToArt', 'listen', 'artToHe', 'pop', 'pairs'],
  },
  {
    id: '2', title: 'Пам’ятаєш?',
    stages: [{ rounds: 10 }],
    formats: ['heToUk', 'ukToHe', 'listen', 'pop'],
  },
  {
    id: '3', title: 'Ще дві фарби',
    stages: [{ introduce: ids('orange', 'purple'), rounds: 11 }],
    formats: ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs'],
  },
  {
    id: '4', title: 'Біле й чорне',
    stages: [{ introduce: ids('white', 'black'), rounds: 12 }],
    formats: ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs'],
  },
  {
    id: '5', title: 'Кольорові речі',
    stages: [
      { introduce: ids('apple', 'orangeFruit', 'ball'), rounds: 4 },
      { introduce: ids('banana', 'cat', 'sheep'), rounds: 4 },
      { introduce: ids('flower', 'apples', 'bananas'), rounds: 6 },
    ],
    formats: ['gap', 'sentenceToArt', 'listenSentence', 'build', 'translate'],
  },
  {
    id: '6', title: 'Велика гра',
    stages: [{ rounds: 15 }],
    formats: ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs', 'gap', 'sentenceToArt', 'listenSentence', 'build', 'translate'],
  },
]

const topic: Topic = {
  id: 'colors', title: 'Кольори', order: 1, icon: 'topicColors',
  words: [...colorWords, ...nounWords], sentences, levels,
}
export default topic
