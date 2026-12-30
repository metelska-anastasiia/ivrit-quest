import type { UpcomingTopic } from './types.ts'

/** Places shown as "soon" on the map. A real topic with the same id replaces its entry. */
export const upcoming: UpcomingTopic[] = [
  { id: 'animals', title: 'Тварини', order: 2, icon: 'topicAnimals' },
  { id: 'family', title: 'Сім’я', order: 3, icon: 'topicFamily' },
  { id: 'home', title: 'Будинок', order: 4, icon: 'topicHome' },
  { id: 'food', title: 'Їжа', order: 5, icon: 'topicFood' },
  { id: 'clothes', title: 'Одяг', order: 6, icon: 'topicClothes' },
  { id: 'numbers', title: 'Числа', order: 7, icon: 'topicNumbers' },
  { id: 'school', title: 'Школа', order: 8, icon: 'topicSchool' },
  { id: 'body', title: 'Частини тіла', order: 9, icon: 'topicBody' },
  { id: 'verbs', title: 'Дієслова', order: 10, icon: 'topicVerbs' },
  { id: 'phrases', title: 'Щоденні фрази', order: 11, icon: 'topicPhrases' },
]
