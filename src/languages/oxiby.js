/*
Language: Oxiby
*/

export default function (hljs) {
  const BUILT_INS = ["Err", "None", "Ok", "Some", "print_line"];

  const KEYWORDS = [
    "break",
    "continue",
    "else",
    "enum",
    "fn",
    "for",
    "if",
    "impl",
    "in",
    "let",
    "loop",
    "match",
    "pub",
    "return",
    "self",
    "Self",
    "struct",
    "trait",
    "type",
    "use",
    "where",
    "while",
  ];

  const LITERALS = ["false", "true"];

  const TYPES = [
    "Boolean",
    "Float",
    "HashMap",
    "Integer",
    "List",
    "Option",
    "Result",
    "String",
  ];

  let EXPR_IDENT_RE = /[a-z_][a-z_\d]*/;
  let TYPE_IDENT_RE = /[A-Z][A-Za-z]*/;

  return {
    name: "Oxiby",
    aliases: ["ob"],
    keywords: {
      built_in: BUILT_INS,
      keyword: KEYWORDS,
      literal: LITERALS,
      type: TYPES,
    },
    illegal: /\/\*/,
    contains: [
      hljs.C_LINE_COMMENT_MODE,
      hljs.NUMBER_MODE,
      hljs.inherit(hljs.QUOTE_STRING_MODE, {
        contains: [
          {
            scope: "subst",
            begin: "#{",
            end: "}",
            keywords: KEYWORDS,
          },
        ],
      }),
      {
        scope: "type",
        begin: TYPE_IDENT_RE,
      },
      {
        scope: "operator",
        begin: /[*/%+]|->?|==?|&&|\|\||!=?|<=?|>=?/,
      },
      {
        scope: "punctuation",
        begin: /[\(\)\[\]\{\}\.]/,
      },
      {
        begin: [
          /use/,
          /\s+/,
          /[a-z_]+(?:\.[a-z]+)*/,
        ],
        beginScope: {
          1: "keyword",
          3: "variable.constant",
        },
        end: /$/,
        contains: [
          {
            scope: "title.function",
            begin: EXPR_IDENT_RE,
          },
          {
            scope: "type",
            begin: TYPE_IDENT_RE,
          }
        ],
      },
      {
        begin: [/fn/, /\s+/, hljs.UNDERSCORE_IDENT_RE],
        beginScope: {
          1: "keyword",
          3: "title.function",
        },
        end: /\)/,
        contains: [
          {
            scope: "params",
            begin: EXPR_IDENT_RE,
          },
          {
            scope: "type",
            begin: TYPE_IDENT_RE,
          }
        ],
      },
      {
        begin: [/struct|enum|trait|impl/, /\s+/, /[A-Z][a-zA-Z]*/],
        scope: {
          1: "keyword",
          3: "type",
        },
      },
      {
        begin: [/let/, /\s+/, hljs.UNDERSCORE_IDENT_RE],
        scope: {
          1: "keyword",
          3: "variable",
        },
      },
      {
        scope: "title.function.invoke",
        begin: hljs.regex.concat(
          hljs.UNDERSCORE_IDENT_RE,
          hljs.regex.lookahead(/\s*\(/),
        ),
      },
    ],
  };
}
