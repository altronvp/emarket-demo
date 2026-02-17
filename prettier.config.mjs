/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */

const config = {
  jsxSingleQuote: false,
  semi: false,
  singleQuote: true,
  trailingComma: 'all',
  bracketSameLine: false,
  useTabs: false,
  arrowParens: 'avoid',
  bracketSpacing: true,
  endOfLine: 'lf',
  htmlWhitespaceSensitivity: 'ignore',
  insertPragma: false,
  printWidth: 110,
  proseWrap: 'always',
  quoteProps: 'as-needed',
  requirePragma: false,
  plugins: ['prettier-plugin-organize-attributes'],
  "attributeGroups": [
    "^(v-)?(is|:is)$", "^v-for$", "^v-(if|else-if|else|show|cloak)$", "^v-(once|pre)$", "$ID",
    "^(ref|key|:key)$", "^(v-)?slot$", "^v-model$", "^v-(?!on|html|text|bind)", "^(v-bind|:)",
    "$DEFAULT", "$CLASS", "$NAME", "$DATA", "$SRC", "$FOR", "$TYPE", "$HREF", "$VALUE", "$TITLE", "$ALT", "$ROLE", "$ARIA",
    "^v-on:|@", "^v-(text|html)$"
  ]
}

export default config
