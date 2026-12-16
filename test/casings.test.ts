import {expect, test} from 'bun:test'

import {casings, parseWords} from '#src/lib/casings.ts'

const convertText = (text: string) => {
  const words = parseWords(text)
  return Object.fromEntries(casings.map(({name, convert}) => [name, convert(words)]))
}
test('formats the same mixed-case words in every supported casing', () => {
  expect(convertText('READ_HTTPStatus')).toEqual({
    camelCase: 'readHttpStatus',
    PascalCase: 'ReadHttpStatus',
    snake_case: 'read_http_status',
    CONSTANT_CASE: 'READ_HTTP_STATUS',
    'kebab-case': 'read-http-status',
    'Train-Case': 'Read-Http-Status',
    'COBOL-CASE': 'READ-HTTP-STATUS',
    'lower case': 'read http status',
    'Sentence case': 'Read http status',
    'Title Case': 'Read Http Status',
    'UPPER CASE': 'READ HTTP STATUS',
  })
})
test('collapses mixed separators and preserves digits in identifiers', () => {
  expect(convertText('\tÉtéÜber--v2,42.foo:Bar;Baz!? ').snake_case).toBe('été_über_v2_42_foo_bar_baz')
})
test('keeps combining marks with their letter at camelCase and acronym boundaries', () => {
  expect(convertText('cafe\u{301}HTTPE\u{301}tat')['Train-Case']).toBe('Cafe\u{301}-Http-E\u{301}tat')
})
test('capitalizes whole code points and preserves expanding case mappings', () => {
  expect(convertText('𐐨foo_straße')).toMatchObject({
    PascalCase: '𐐀fooStraße',
    CONSTANT_CASE: '𐐀FOO_STRASSE',
  })
})
test('separators alone produce no words', () => {
  expect(parseWords('  --_!\t')).toEqual([])
})
