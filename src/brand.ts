/**
 * The visual vocabulary every card draws with: one font stack, one type scale,
 * one set of widths and the accent rule that marks a card as this tool's.
 * A card composes from here; it never writes a `font` shorthand or a size of its own.
 */
import type { CssChild } from './markup/index.ts';
import { atRule, cssComment, rule } from './markup/index.ts';

const FONT_STACK = `'Segoe UI', Ubuntu, "Helvetica Neue", Sans-Serif`;

/**
 * Every measure a card draws to, under one name so a card imports the vocabulary
 * rather than a line of it per figure.
 */
const CARD_STYLE = {
  /**
   * The widths a card may default to. A card picks the step nearest what its layout
   * needs, so cards stacked in a README share an edge instead of forming a ragged one.
   */
  width: {
    compact: 300,
    standard: 400,
    wide: 500,
    broad: 600,
  },

  /** The type scale, in px. */
  fontSize: {
    display: 22,
    title: 18,
    lead: 16,
    body: 14,
    meta: 13,
    small: 12,
    micro: 11,
  },

  /** `regular` labels, `semibold` the values they label, `bold` the rank glyph alone. */
  fontWeight: {
    regular: 400,
    semibold: 600,
    bold: 700,
  },

  /**
   * The one size off the scale. Firefox is given 15.5px rather than the scale's next step down,
   * because that half pixel is inherited tuning for long titles and nothing here can test the
   * wrapping it protects; it lives with the scale so `brand.ts` still owns every size a card draws.
   */
  titleFirefoxSize: 15.5,

  /**
   * The air a card keeps at its edges.
   *
   * `bottom` is what the last row's ink is measured against, so it holds whatever a card's row
   * spacing is; deriving it from that spacing instead put 33px under a top-languages card
   * against the 17px above its title.
   */
  padding: {
    /** The side padding, `Card`'s `paddingX`: wider than `bottom`, as lines of text need. */
    x: 18,
    /** The same air as above the title's ink, so a card sits even between its edges. */
    bottom: 12,
    /** The title's baseline: its ink, 13px tall, starts `bottom` below the top edge. */
    titleY: 25,
    /** Where `Card` puts the body while the title is shown. */
    bodyOffsetY: 50,
    /** Where it puts the body when the title is hidden: the same air above as `bottom` below. */
    untitledBodyOffsetY: 12,
  },

  /** The title row: an optional icon, then the title. */
  title: {
    /** How far the title sits right of the icon before it. */
    iconGap: 25,
    /** The icon's top, which sets it on the title's baseline. */
    iconY: -13,
  },

  /** A card's corner radius, unless `border_radius` asks for another. */
  borderRadius: 14,

  /** A two-column language list, each row a dot then its label. */
  compactList: {
    /** Where a row's label starts, clear of its dot. */
    labelX: 15,
    /** Air between the first column's widest label and the second column. */
    columnAir: 5,
  },

  /** How far a stat row's ink reaches below its own top: the icon box, which outruns the text. */
  statRowInk: 15,

  /** A stat row: an optional icon, the label, then the value. */
  statRow: {
    /** Where the label starts beside the icon. */
    labelX: 25,
    /** Where the value starts without an icon. */
    valueX: 120,
    /** Where it starts with one. */
    valueXWithIcon: 140,
    /** How much further a bold value starts, clear of its label. */
    boldValueShift: 5,
    /** The label's and the value's baseline. */
    baseline: 12.5,
  },

  /** The card a failure is drawn as: a heading, the two lines of the failure, the report line. */
  errorCard: {
    width: 576.5,
    radius: 8,
    /** The heading's baseline: its ink, 12px tall, starts `padding.x` below the top edge. */
    headingY: 30,
    /** Where the lines under the heading start, each one `lineHeight` below the last. */
    messageY: 40,
    lineHeight: 18,
    /** How far a line's ink reaches below its baseline; `padding.x` of air follows the last. */
    descent: 3,
  },

  /** An icon with a count beside it: a repository's stars, its forks. */
  iconLabel: {
    /** The icon's top, which sets it on the count's baseline. */
    iconY: -12,
    /** From the icon's start to the count's. */
    gap: 20,
  },

  /** A repository's language: a dot in its color, then its name. */
  language: {
    /** The dot's centre, on the name's x-height. */
    dotY: -5,
    dotRadius: 6,
    /** Where the name starts, clear of the dot. */
    labelX: 15,
  },

  /** `measureText` reads regular widths; a semibold line draws about a tenth wider. */
  semiboldInk: 1.1,

  /** A big total leading a card's body, with a line of what it means beside it. */
  headline: {
    /** Its room: the total's line, then the air before what follows. */
    height: 36,
    /** The total's baseline, so its ink starts at the body's top. */
    baseline: 17,
    /** Air between the total and the line beside it. */
    gap: 10,
  },

  /** Every progress bar a card draws, whole or split by language. */
  bar: {
    height: 8,
    /** Its ends' rounding: half the height, so each end is a half circle. */
    radius: 4,
  },

  /** A card drawn as several sections, each under a label, as WakaTime's breakdowns. */
  section: {
    /** How far a section's label pushes its body down. */
    labelHeight: 20,
    /** The label's baseline, from the top of its room. */
    labelBaseline: 12,
    /** Air between one section's body and the next one's label. */
    gap: 15,
  },

  /**
   * How faint a chart's last rank grows, on 0–1, once the heat's stops have repeated: a theme
   * whose stops are one color still tells its ranks apart.
   */
  faintestRank: 0.35,

  /** The organization calendar: its total, a row of weeks, and the dates and legend under it. */
  calendar: {
    /** A week's cell. */
    cellHeight: 28,
    /** The baseline of a week's count, from the cell's top: its digits centred in the cell. */
    countBaseline: 18,
    /** The least air either side of a week's count; a count that would need less is shortened. */
    countInset: 3,
    /** Air between two weeks' cells. */
    cellGap: 2,
    /** The baseline of the dates and the legend, below the cells. */
    footBaseline: 17,
    /** A legend swatch's side. */
    swatch: 10,
    /** Air between the legend's words and its swatches. */
    legendGap: 5,
  },

  /** A row pairing two counts over a bar: the stat line, then the bar comparing them. */
  flowRow: {
    /** The bar's top, clear of the stat line's ink. */
    barY: 23,
    /** From one row's top to the next row's. */
    height: 45,
  },

  /** The band behind the title, filled with the heat: with the trail, what a card is known by. */
  band: {
    /** Clear air the band leaves between its foot and the first row of the body. */
    gap: 9,
    /** The last stop's share of the band's opacity, so it cools toward the right. */
    edgeShare: 0.7,
  },

  /** The glow in the card's bottom-right corner, drawn in the heat's middle and last stops. */
  glow: {
    /** The last stop's share of the glow's opacity, where the middle one fades into it. */
    edgeShare: 0.35,
  },

  /** The blur behind what burns: the rank ring, a bar's tip. */
  bloom: {
    /** The blur's spread, in px. */
    blur: 2,
    /** How strongly it shows, on 0–1, so the crisp shape over it reads first. */
    opacity: 0.5,
    /** A bar's glowing end: a touch wider than the 8px bar it caps. */
    tipRadius: 4.5,
  },

  /** A repository topic, a tinted pill in one row under the description. */
  topic: {
    height: 18,
    /** Air either side of the name, inside the pill. */
    paddingX: 8,
    gap: 6,
    /** Strong enough that a pill reads on its own. */
    opacity: 0.12,
    /** What the row adds to the card's height. */
    rowHeight: 26,
  },

  /**
   * The heat trail under the title: the mark a card is recognized by. It starts under the icon
   * and cools to nothing past the title's end.
   */
  accent: {
    height: 2,
    /** Below the title's descenders. */
    y: 8,
    /** How far the trail runs past the title, where it has faded. */
    overrun: 24,
  },
} as const;

/**
 * Widens a card to what its content needs: a default width takes the narrowest step holding the
 * content and the card's default, an explicit width grows only as far as it must.
 *
 * @returns The card's width.
 */
const fitWidth = ({
  asked,
  needed,
  defaultWidth = CARD_STYLE.width.compact,
}: {
  /** The width the card was asked for, already floored to its minimum; none for its default. */
  asked: number | undefined;
  needed: number;
  /** The card's default, which content only widens; the narrowest step unless given. */
  defaultWidth?: number;
}): number => {
  if (asked !== undefined) {
    return Math.max(asked, Math.ceil(needed));
  }
  const least = Math.max(defaultWidth, needed);
  return Object.values(CARD_STYLE.width).find((step) => step >= least) ?? Math.ceil(least);
};

type FontSize = keyof typeof CARD_STYLE.fontSize;
type FontWeight = keyof typeof CARD_STYLE.fontWeight;

/** @returns The `font` shorthand for one step of the scale. */
const font = (weight: FontWeight, size: FontSize): string =>
  `${String(CARD_STYLE.fontWeight[weight])} ${String(CARD_STYLE.fontSize[size])}px ${FONT_STACK}`;

/**
 * Firefox lays Segoe UI out wider than the other engines, so text that fits
 * elsewhere overflows there; each affected selector steps down a size.
 *
 * @returns The `@supports` block that detects Firefox and resizes those selectors.
 */
const firefoxFontSize = (selectors: Array<string>, size: FontSize | number): CssChild => {
  const px = typeof size === 'number' ? size : CARD_STYLE.fontSize[size];
  return atRule(
    '@supports(-moz-appearance: auto)',
    cssComment('Selector detects Firefox'),
    selectors.map((selector) => rule(selector, { 'font-size': `${String(px)}px` })),
  );
};

export { CARD_STYLE, firefoxFontSize, fitWidth, font };
