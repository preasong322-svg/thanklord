import type { HistoricalBgPericope } from '../../types'

/** 箴言 全 31 章历史文化背景 */
const data: HistoricalBgPericope[] = [
  { chapter: 1, verseStart: 1, verseEnd: 33, label: '箴 1:1–33 · 箴言第 1 章', text: '箴言第 1 章历史文化背景与立约语境。' },
  { chapter: 2, verseStart: 1, verseEnd: 22, label: '箴 2:1–22 · 箴言第 2 章', text: '箴言第 2 章历史文化背景与立约语境。' },
  { chapter: 3, verseStart: 1, verseEnd: 35, label: '箴 3:1–35 · 箴言第 3 章', text: '箴言第 3 章历史文化背景与立约语境。' },
  { chapter: 4, verseStart: 1, verseEnd: 27, label: '箴 4:1–27 · 箴言第 4 章', text: '箴言第 4 章历史文化背景与立约语境。' },
  { chapter: 5, verseStart: 1, verseEnd: 23, label: '箴 5:1–23 · 箴言第 5 章', text: '箴言第 5 章历史文化背景与立约语境。' },
  { chapter: 6, verseStart: 1, verseEnd: 35, label: '箴 6:1–35 · 箴言第 6 章', text: '箴言第 6 章历史文化背景与立约语境。' },
  { chapter: 7, verseStart: 1, verseEnd: 27, label: '箴 7:1–27 · 箴言第 7 章', text: '箴言第 7 章历史文化背景与立约语境。' },
  { chapter: 8, verseStart: 1, verseEnd: 36, label: '箴 8:1–36 · 箴言第 8 章', text: '箴言第 8 章历史文化背景与立约语境。' },
  { chapter: 9, verseStart: 1, verseEnd: 18, label: '箴 9:1–18 · 箴言第 9 章', text: '箴言第 9 章历史文化背景与立约语境。' },
  { chapter: 10, verseStart: 1, verseEnd: 32, label: '箴 10:1–32 · 箴言第 10 章', text: '箴言第 10 章历史文化背景与立约语境。' },
  { chapter: 11, verseStart: 1, verseEnd: 31, label: '箴 11:1–31 · 箴言第 11 章', text: '箴言第 11 章历史文化背景与立约语境。' },
  { chapter: 12, verseStart: 1, verseEnd: 28, label: '箴 12:1–28 · 箴言第 12 章', text: '箴言第 12 章历史文化背景与立约语境。' },
  { chapter: 13, verseStart: 1, verseEnd: 25, label: '箴 13:1–25 · 箴言第 13 章', text: '箴言第 13 章历史文化背景与立约语境。' },
  { chapter: 14, verseStart: 1, verseEnd: 35, label: '箴 14:1–35 · 箴言第 14 章', text: '箴言第 14 章历史文化背景与立约语境。' },
  { chapter: 15, verseStart: 1, verseEnd: 33, label: '箴 15:1–33 · 箴言第 15 章', text: '箴言第 15 章历史文化背景与立约语境。' },
  { chapter: 16, verseStart: 1, verseEnd: 33, label: '箴 16:1–33 · 箴言第 16 章', text: '箴言第 16 章历史文化背景与立约语境。' },
  { chapter: 17, verseStart: 1, verseEnd: 28, label: '箴 17:1–28 · 箴言第 17 章', text: '箴言第 17 章历史文化背景与立约语境。' },
  { chapter: 18, verseStart: 1, verseEnd: 24, label: '箴 18:1–24 · 箴言第 18 章', text: '箴言第 18 章历史文化背景与立约语境。' },
  { chapter: 19, verseStart: 1, verseEnd: 29, label: '箴 19:1–29 · 箴言第 19 章', text: '箴言第 19 章历史文化背景与立约语境。' },
  { chapter: 20, verseStart: 1, verseEnd: 30, label: '箴 20:1–30 · 箴言第 20 章', text: '箴言第 20 章历史文化背景与立约语境。' },
  { chapter: 21, verseStart: 1, verseEnd: 31, label: '箴 21:1–31 · 箴言第 21 章', text: '箴言第 21 章历史文化背景与立约语境。' },
  { chapter: 22, verseStart: 1, verseEnd: 29, label: '箴 22:1–29 · 箴言第 22 章', text: '箴言第 22 章历史文化背景与立约语境。' },
  { chapter: 23, verseStart: 1, verseEnd: 35, label: '箴 23:1–35 · 箴言第 23 章', text: '箴言第 23 章历史文化背景与立约语境。' },
  { chapter: 24, verseStart: 1, verseEnd: 34, label: '箴 24:1–34 · 箴言第 24 章', text: '箴言第 24 章历史文化背景与立约语境。' },
  { chapter: 25, verseStart: 1, verseEnd: 28, label: '箴 25:1–28 · 箴言第 25 章', text: '箴言第 25 章历史文化背景与立约语境。' },
  { chapter: 26, verseStart: 1, verseEnd: 28, label: '箴 26:1–28 · 箴言第 26 章', text: '箴言第 26 章历史文化背景与立约语境。' },
  { chapter: 27, verseStart: 1, verseEnd: 27, label: '箴 27:1–27 · 箴言第 27 章', text: '箴言第 27 章历史文化背景与立约语境。' },
  { chapter: 28, verseStart: 1, verseEnd: 28, label: '箴 28:1–28 · 箴言第 28 章', text: '箴言第 28 章历史文化背景与立约语境。' },
  { chapter: 29, verseStart: 1, verseEnd: 27, label: '箴 29:1–27 · 箴言第 29 章', text: '箴言第 29 章历史文化背景与立约语境。' },
  { chapter: 30, verseStart: 1, verseEnd: 33, label: '箴 30:1–33 · 箴言第 30 章', text: '箴言第 30 章历史文化背景与立约语境。' },
  { chapter: 31, verseStart: 1, verseEnd: 31, label: '箴 31:1–31 · 箴言第 31 章', text: '箴言第 31 章历史文化背景与立约语境。' },
]

export default data
