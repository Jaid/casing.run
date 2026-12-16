// Checking for a capital before each lookbehind keeps long runs of combining marks linear.
const wordBoundary = /[\s!,\-.:;?_]+|(?=[\p{Lt}\p{Lu}])(?<=\p{Ll}\p{M}*)|(?=[\p{Lt}\p{Lu}]\p{M}*\p{Ll})(?<=[\p{Lt}\p{Lu}]\p{M}*)/u
const wordForms = (word: string) => {
  const lower = word.toLowerCase()
  return {
    lower,
    upper: word.toUpperCase(),
    title: lower.replace(/^./u, first => first.toUpperCase()),
  }
}
type Word = ReturnType<typeof wordForms>
export const parseWords = (text: string) => text.split(wordBoundary).filter(Boolean).map(wordForms)

const separators = {
  touching: '',
  underscore: '_',
  dash: '-',
  space: ' ',
}
const casing = (name: string, category: keyof typeof separators, form: keyof Word, first = form) => ({
  name,
  category,
  convert: (words: ReadonlyArray<Word>) => words.map((word, index) => word[index === 0 ? first : form]).join(separators[category]),
})

export const casings = [
  casing('camelCase', 'touching', 'title', 'lower'),
  casing('PascalCase', 'touching', 'title'),
  casing('snake_case', 'underscore', 'lower'),
  casing('CONSTANT_CASE', 'underscore', 'upper'),
  casing('kebab-case', 'dash', 'lower'),
  casing('Train-Case', 'dash', 'title'),
  casing('COBOL-CASE', 'dash', 'upper'),
  casing('lower case', 'space', 'lower'),
  casing('Sentence case', 'space', 'lower', 'title'),
  casing('Title Case', 'space', 'title'),
  casing('UPPER CASE', 'space', 'upper'),
]
