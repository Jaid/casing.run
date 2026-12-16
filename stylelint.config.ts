import type {Config} from 'stylelint'

const config: Config = {
  extends: 'stylelint-config-recommended',
  customSyntax: 'postcss-sass',
  plugins: ['stylelint-scss'],
  languageOptions: {
    syntax: {
      types: {
        'length-percentage': '| toNarrow( <length-percentage>#{1,2} ) | toSquat( <length-percentage>#{1,2} )',
      },
    },
  },
  rules: {
    'alpha-value-notation': 'percentage',
    'at-rule-no-unknown': null,
    'at-rule-prelude-no-invalid': true,
    'block-no-redundant-nested-style-rules': true,
    'color-function-alias-notation': 'without-alpha',
    'color-function-notation': 'modern',
    'color-no-invalid-hex': true,
    'declaration-block-no-duplicate-properties': true,
    'declaration-block-no-redundant-longhand-properties': true,
    'font-family-name-quotes': 'always-where-required',
    'function-no-unknown': [true, {ignoreFunctions: ['toNarrow', 'toSquat']}],
    'hue-degree-notation': 'number',
    'length-zero-no-unit': true,
    'lightness-notation': 'percentage',
    'media-feature-range-notation': 'context',
    'no-unknown-animations': true,
    'no-unknown-custom-media': true,
    'no-unknown-custom-properties': true,
    'relative-selector-nesting-notation': 'implicit',
    'scss/at-rule-no-unknown': true,
    'selector-class-pattern': '^[a-z][a-zA-Z0-9]*$',
    'selector-type-no-unknown': true,
    'shorthand-property-no-redundant-values': true,
    'string-no-newline': true,
    'syntax-string-no-invalid': true,
    'unit-no-unknown': true,
  },
}

export default config
