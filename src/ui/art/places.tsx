import type { Drawing } from './index.tsx'

/** Drawings for the topic map. */
export const places: Record<string, Drawing> = {
  topicColors: () => (
    <>
      <path d="M50 12c-26 0-42 17-42 37 0 21 17 36 38 36 8 0 9-6 6-11-3-6 1-12 9-12h14c11 0 17-7 17-16 0-20-19-34-42-34z" fill="#E9BE7F" stroke="#B9853F" strokeWidth="3" />
      <circle cx="29" cy="41" r="8" fill="#E5352F" /><circle cx="48" cy="29" r="8" fill="#FFD230" /><circle cx="70" cy="36" r="8" fill="#33A648" /><circle cx="28" cy="62" r="8" fill="#2468DB" />
    </>
  ),
  topicAnimals: () => (
    <>
      <path d="M50 6l9 8 11-4 4 11 12 3-1 12 10 7-6 10 6 10-10 7 1 12-12 3-4 11-11-3-9 7-9-7-11 3-4-11-12-3 1-12-10-7 6-10-6-10 10-7-1-12 12-3 4-11 11 4z" fill="#C8702B" />
      <circle cx="50" cy="52" r="28" fill="#FFC45E" /><circle cx="40" cy="47" r="4" fill="#2B2320" /><circle cx="60" cy="47" r="4" fill="#2B2320" />
      <path d="M44 57h12l-6 7z" fill="#7A3F1D" /><path d="M50 64c-3 6-9 5-11 1M50 64c3 6 9 5 11 1" fill="none" stroke="#7A3F1D" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  topicFamily: () => (
    <>
      <path d="M8 88c0-24 8-34 22-34s20 10 20 34z" fill="#2468DB" /><path d="M50 88c0-24 8-34 21-34s21 10 21 34z" fill="#E5352F" />
      <circle cx="30" cy="36" r="17" fill="#F6C9A0" /><path d="M13 34c0-24 34-24 34 0-10 0-14-6-17-6s-9 6-17 6z" fill="#5B3A22" />
      <circle cx="71" cy="36" r="17" fill="#F6C9A0" /><path d="M54 48c-6-38 40-38 34 0-4-4-3-14-6-18-8 3-16 3-22 0-3 5-2 14-6 18z" fill="#A65424" />
      <path d="M32 92c0-18 7-25 18-25s18 7 18 25z" fill="#FFD230" /><circle cx="50" cy="60" r="13" fill="#F6C9A0" /><path d="M37 58c1-18 25-18 26 0-8 0-9-5-13-5s-6 5-13 5z" fill="#5B3A22" />
    </>
  ),
  topicHome: () => (
    <>
      <path d="M18 46h64v44H18z" fill="#FFF3D6" /><path d="M6 50L50 12l44 38z" fill="#E5352F" stroke="#B7211F" strokeWidth="3" strokeLinejoin="round" />
      <path d="M42 90V66h17v24z" fill="#8A5A33" /><path d="M24 58h13v13H24zM65 58h12v13H65z" fill="#7CC8EA" />
    </>
  ),
  topicFood: () => (
    <>
      <path d="M8 48h84c0 26-17 42-42 42S8 74 8 48z" fill="#2468DB" /><path d="M14 48c2-14 16-18 23-12 4-14 24-14 27 0 10-6 21 2 22 12z" fill="#33A648" />
      <circle cx="33" cy="40" r="9" fill="#E5352F" /><circle cx="66" cy="41" r="9" fill="#E5352F" /><circle cx="50" cy="35" r="8" fill="#FFD230" />
    </>
  ),
  topicClothes: () => (
    <>
      <path d="M34 14c4 10 28 10 32 0l28 17-12 20-12-6v43H30V45l-12 6L6 31z" fill="#12A594" stroke="#0B7568" strokeWidth="3" strokeLinejoin="round" />
      <path d="M50 44l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#FFD230" />
    </>
  ),
  topicNumbers: () => (
    <g fontFamily="'Shantell Sans Variable'" fontWeight="800" fontSize="52" textAnchor="middle">
      <text x="27" y="50" fill="#E5352F">1</text><text x="70" y="58" fill="#2468DB">2</text><text x="42" y="94" fill="#33A648">3</text>
    </g>
  ),
  topicSchool: () => (
    <>
      <path d="M34 20c0-14 32-14 32 0" fill="none" stroke="#8C2F20" strokeWidth="6" /><path d="M18 42c0-16 12-24 32-24s32 8 32 24v48H18z" fill="#E5352F" />
      <path d="M26 58h48v26H26z" fill="#FF8A1C" /><path d="M26 66h48" stroke="#B85A06" strokeWidth="4" /><path d="M46 62h8v11h-8z" fill="#FFD230" /><path d="M33 36h34" stroke="#FFD230" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  topicBody: () => (
    <path d="M36 92c-8-10-25-27-28-36-2-7 7-11 12-4l8 10-4-38c-1-9 10-10 12-1l5 24 1-32c0-9 12-9 12 0l1 32 7-27c2-9 13-6 12 2l-5 33 6-9c5-7 13-2 11 5-5 17-8 30-17 41z" fill="#F6C9A0" stroke="#D59A68" strokeWidth="3" strokeLinejoin="round" />
  ),
  topicVerbs: () => (
    <>
      <circle cx="62" cy="17" r="11" fill="#F6C9A0" />
      <g fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"><path d="M55 36L44 60" stroke="#33A648" /><path d="M54 38L34 36 24 50M56 38l14 14 14-6" stroke="#F6C9A0" strokeWidth="8" /><path d="M44 60l18 11-3 20M43 62L32 78 12 76" stroke="#2468DB" /></g>
    </>
  ),
  topicPhrases: () => (
    <>
      <path d="M8 14h62c4 0 6 2 6 6v28c0 4-2 6-6 6H34L20 68V54H8c-4 0-6-2-6-6V20c0-4 2-6 6-6z" fill="#FFD230" />
      <path d="M44 44h48c4 0 6 2 6 6v24c0 4-2 6-6 6H82v14L68 80H44c-4 0-6-2-6-6V50c0-4 2-6 6-6z" fill="#12A594" />
      <g fill="#fff"><circle cx="54" cy="62" r="4.500" /><circle cx="68" cy="62" r="4.500" /><circle cx="82" cy="62" r="4.500" /></g>
    </>
  ),
}
