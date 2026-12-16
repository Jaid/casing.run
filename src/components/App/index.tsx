import clsx from 'clsx'
import {useState} from 'react'

import {casings, parseWords} from '#src/lib/casings.ts'

import css from './style.module.sass'

const placeholderText = 'Enter some text'
const example = parseWords(placeholderText)
const formats = casings.map(casing => ({
  ...casing,
  placeholder: casing.convert(example),
}))

export default function App() {
  const [text, setText] = useState('')
  const words = parseWords(text)
  const trimmed = text.trim()
  return <>
    <input className={css.input} aria-label='Text to convert' autoCapitalize='off' autoComplete='off' autoCorrect='off' autoFocus placeholder={placeholderText} spellCheck={false} value={text} onChange={event => setText(event.currentTarget.value)} />
    <div className={css.arrow} aria-hidden='true'>change casing ↓</div>
    {formats.map(({name, category, convert, placeholder}) => {
      const value = convert(words)
      return <label key={name} className={clsx(css.item, css[category], trimmed && value === trimmed && css.equal)}>
        <span className={css.name}>{name}</span>
        <input className={css.result} placeholder={placeholder} readOnly value={value} />
      </label>
    })}
  </>
}
