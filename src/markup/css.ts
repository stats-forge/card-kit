import { NOT_XML } from './html.ts';
import type { Sink } from './serialize.ts';
import { INDENT, indentAt } from './serialize.ts';

/** Every CSS property a card declares, closed so a typo is a compile error, not a dropped rule. */
type CssProperty =
  | '-webkit-box-orient'
  | '-webkit-line-clamp'
  | 'animation'
  | 'animation-delay'
  | 'animation-duration'
  | 'color'
  | 'display'
  | 'fill'
  | 'fill-opacity'
  | 'font'
  | 'font-size'
  | 'font-variant-numeric'
  | 'font-weight'
  | 'line-clamp'
  | 'line-height'
  | 'margin'
  | 'opacity'
  | 'overflow'
  | 'overflow-wrap'
  | 'padding-bottom'
  | 'stop-color'
  | 'stop-opacity'
  | 'stroke'
  | 'stroke-dasharray'
  | 'stroke-dashoffset'
  | 'stroke-linecap'
  | 'stroke-width'
  | 'text-overflow'
  | 'transform'
  | 'transform-box'
  | 'transform-origin'
  | 'width'
  | 'word-break';

/** A declaration whose value is `undefined` is left out, so a caller can inline a condition. */
type Declarations = Partial<Record<CssProperty, string | number | undefined>>;

type CssNode =
  | { readonly kind: 'rule'; readonly selector: string; readonly declarations: Declarations }
  | { readonly kind: 'at'; readonly prelude: string; readonly children: Array<CssChild> }
  | { readonly kind: 'comment'; readonly text: string };

/** Anything accepted where CSS is expected; falsy entries drop out, arrays flatten. */
type CssChild = CssNode | false | null | undefined | Array<CssChild>;

/**
 * Selectors stay free-form: they compose (`.badge rect`), and a keyframe stop is one too (`from`).
 */
const rule = (selector: string, declarations: Declarations): CssNode => ({
  kind: 'rule',
  selector,
  declarations,
});

const atRule = (prelude: string, ...children: Array<CssChild>): CssNode => ({
  kind: 'at',
  prelude,
  children,
});

const cssComment = (text: string): CssNode => ({ kind: 'comment', text });

// `<style>` takes its text unescaped, so nothing may end the element or leave the XML malformed
const ENDS_ELEMENT = String.raw`[<&${NOT_XML}]|\]\]>`;
// nor end a declaration, a block or a string; a font stack's quotes and commas stay allowed
const UNSAFE = new RegExp(String.raw`${ENDS_ELEMENT}|[;{}\\\n\r]|/\*|\*/`, 'u');
const UNSAFE_COMMENT = new RegExp(String.raw`${ENDS_ELEMENT}|\*/`, 'u');
// unquoted, a url reads quotes and `(` as text, and only a space or tab may come before its quote
const BAD_URL = /url\([ \t]*[^ \t"')][^)]*["'(]/iu;

/**
 * An unclosed string or bracket runs on past its declaration and swallows the rules after it.
 *
 * @returns Whether every quote and bracket the text opens, it also closes, in order.
 */
const isBalanced = (text: string): boolean => {
  const awaited: Array<string> = [];
  let quote: string | undefined;
  for (const char of text) {
    if (quote !== undefined) {
      quote = char === quote ? undefined : quote;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '(' || char === '[') {
      awaited.push(char === '(' ? ')' : ']');
    } else if ((char === ')' || char === ']') && awaited.pop() !== char) {
      return false;
    }
  }
  return quote === undefined && awaited.length === 0;
};

const isWritable = (text: string): boolean =>
  !UNSAFE.test(text) && !BAD_URL.test(text) && isBalanced(text);

// inside `/* */`, only what ends the comment or the element matters
const isWritableComment = (text: string): boolean => !UNSAFE_COMMENT.test(text);

/**
 * @returns The text, once it cannot break out of where it is written.
 * @throws {Error} On text that could.
 */
const safe = (text: string, what: string, writable = isWritable): string => {
  if (!writable(text)) {
    throw new Error(`Unsafe CSS ${what}: "${text}"`);
  }
  return text;
};

/** Drops the rules that carry nothing and flattens the arrays. */
const flatten = (children: Array<CssChild>, into: Array<CssNode> = []): Array<CssNode> => {
  for (const child of children) {
    if (!child) {
      continue;
    }
    if (Array.isArray(child)) {
      flatten(child, into);
    } else {
      into.push(child);
    }
  }
  return into;
};

/**
 * Serializes a stylesheet, dropping every rule that would have come out empty.
 *
 * A block is written optimistically and rewound if its body turns out empty,
 * so the tree is walked once however deeply the at-rules nest.
 */
const writeCss = (children: Array<CssChild>, depth: number, sink: Sink): void => {
  const indent = indentAt(depth);

  for (const node of flatten(children)) {
    if (node.kind === 'comment') {
      sink.out += `${indent}/* ${safe(node.text, 'comment', isWritableComment)} */\n`;
      continue;
    }

    const mark = sink.out.length;

    if (node.kind === 'at') {
      sink.out += `${indent}${safe(node.prelude, 'at-rule')} {\n`;
      const bodyStart = sink.out.length;
      writeCss(node.children, depth + 1, sink);
      sink.out =
        sink.out.length === bodyStart ? sink.out.slice(0, mark) : `${sink.out}${indent}}\n`;
      continue;
    }

    sink.out += `${indent}${safe(node.selector, 'selector')} {\n`;
    const bodyStart = sink.out.length;
    for (const [property, value] of Object.entries(node.declarations)) {
      if (value !== undefined) {
        const written = typeof value === 'number' ? String(value) : safe(value, property);
        sink.out += `${indent}${INDENT}${property}: ${written};\n`;
      }
    }
    sink.out = sink.out.length === bodyStart ? sink.out.slice(0, mark) : `${sink.out}${indent}}\n`;
  }
};

/**
 * Two builds of one stylesheet, as an override of the first by the second: the declarations the
 * second changes, in the rules and at-rules they sit in. A node that does not line up is kept whole.
 *
 * @returns What `next` sets differently from `base`.
 */
const changedBy = (base: Array<CssChild>, next: Array<CssChild>): Array<CssNode> => {
  const before = flatten(base);
  return flatten(next).flatMap((node, index): Array<CssNode> => {
    const was = before[index];
    if (node.kind === 'rule' && was?.kind === 'rule' && was.selector === node.selector) {
      const previous: Readonly<Record<string, string | number | undefined>> = was.declarations;
      const changed = Object.entries(node.declarations).filter(
        ([property, value]) => value !== previous[property],
      );
      return [rule(node.selector, Object.fromEntries(changed))];
    }
    if (node.kind === 'at' && was?.kind === 'at' && was.prelude === node.prelude) {
      // a later @keyframes replaces the earlier one whole, so it cannot be trimmed
      if (node.prelude.startsWith('@keyframes')) {
        if (JSON.stringify(flatten(was.children)) === JSON.stringify(flatten(node.children))) {
          return [];
        }
        return [node];
      }
      return [atRule(node.prelude, changedBy(was.children, node.children))];
    }
    if (node.kind === 'comment') {
      return [];
    }
    return [node];
  });
};

export { atRule, changedBy, cssComment, rule, writeCss };
export type { CssChild };
