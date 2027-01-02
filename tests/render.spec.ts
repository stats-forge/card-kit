import { screen } from '@testing-library/dom';
import { describe, expect, it } from 'vitest';

import { CARD_STYLE, font } from '../src/brand.ts';
import { HEAT_PAINT } from '../src/color.ts';
import { el, renderMarkup } from '../src/markup/index.ts';
import {
  compactColumnWidth,
  createLanguageNode,
  createProgressNode,
  createTextNode,
  countFormatter,
  glowingCircle,
  iconWithLabel,
  renderError,
} from '../src/render.ts';
import type { NumberFormat } from '../src/render.ts';
import { measureText } from '../src/text.ts';
import { themes } from '../src/themes/index.ts';

import { draw, exactly } from './_card.ts';

const ISSUES_URL = 'https://example.com/issues';

/** @returns A 300px bar at `progress`, asked for its tip, inside an `<svg>`. */
const tipped = (progress: number): string =>
  `<svg>${renderMarkup(createProgressNode({ x: 0, y: 0, width: 300, color: '#f00', progress, delay: 0, tip: true }))}</svg>`;

describe(createProgressNode, () => {
  // the bar grows to this width, so a renderer that skips the animation still draws it whole
  it('should draw the fill at its full width', () => {
    draw(
      `<svg>${renderMarkup(createProgressNode({ x: 0, y: 0, width: 200, color: '#f00', progress: 40, delay: 0 }))}</svg>`,
    );

    expect(screen.getByTestId('lang-progress')).toHaveAttribute('width', '40%');
    expect(document.querySelector('.lang-progress')).toHaveAttribute('width', '100%');
  });

  it('should cap a bar with a tip only when the bar is longer than it', () => {
    draw(tipped(40));
    expect(screen.getByTestId('lang-tip')).toHaveAttribute('cx', '115.5');

    draw(tipped(2));
    expect(screen.queryAllByTestId(/^lang-tip/u)).toHaveLength(0);
  });
});

describe(glowingCircle, () => {
  // WebKit draws a filtered shape at 1x, so the circle stays out of its glow, drawn under it.
  it('draws the bloom alone, then the circle unfiltered over it', () => {
    draw(renderMarkup(el('svg', {}, glowingCircle('dot', { cx: 1, cy: 2, r: 3 }))));

    const [glow, dot] = screen.getAllByTestId(/^dot/u);
    expect(glow).toHaveAttribute('data-testid', 'dot-glow');
    expect(glow).toHaveAttribute('filter', HEAT_PAINT.bloom);
    expect(dot).toHaveAttribute('data-testid', 'dot');
    expect(dot).not.toHaveAttribute('filter');
    expect(dot).toHaveAttribute('r', '3');
  });
});

describe(renderError, () => {
  it('should contain error messages', () => {
    document.body.innerHTML = renderError({ message: 'Something went wrong' });
    expect(screen.getByTestId('message').children[0]).toHaveTextContent(
      exactly('Something went wrong'),
    );
    expect(screen.getByTestId('message').children[1]).toBeEmptyDOMElement();

    document.body.innerHTML = renderError({
      message: 'Something went wrong',
      secondaryMessage: 'Secondary Message',
    });
    expect(screen.getByTestId('message').children[1]).toHaveTextContent(
      exactly('Secondary Message'),
    );
  });

  it('should sit its text on the side padding every card uses', () => {
    document.body.innerHTML = renderError({ message: 'Nope', secondaryMessage: 'Again' });

    const x = String(CARD_STYLE.padding.x);
    for (const text of document.querySelectorAll('text, tspan')) {
      expect(text).toHaveAttribute('x', x);
    }
  });

  it('should write its text in the font stack every card uses', () => {
    draw(renderError({ message: 'Nope' }));

    const css = document.querySelector('style')?.textContent ?? '';
    expect(/\.text \{\s*font: (?<font>[^;]+);/u.exec(css)?.groups?.['font']).toBe(
      font('semibold', 'lead'),
    );
    expect(/\.small \{\s*font: (?<font>[^;]+);/u.exec(css)?.groups?.['font']).toBe(
      font('semibold', 'small'),
    );
  });

  it('asks for an issue at the URL it was given, on its own line', () => {
    document.body.innerHTML = renderError({
      message: 'Nope',
      renderOptions: { issuesUrl: ISSUES_URL },
    });
    expect(screen.getByTestId('report')).toHaveTextContent(
      exactly(`File an issue at ${ISSUES_URL}`),
    );
  });

  it('offers no report line without a URL', () => {
    document.body.innerHTML = renderError({ message: 'Nope' });
    expect(screen.queryByTestId('report')).not.toBeInTheDocument();
  });

  it.each([
    { secondaryMessage: 'Again', issuesUrl: ISSUES_URL, height: 115, reportY: ['94'] },
    { secondaryMessage: 'Again', issuesUrl: undefined, height: 97, reportY: [] },
    { secondaryMessage: '', issuesUrl: ISSUES_URL, height: 97, reportY: ['76'] },
    { secondaryMessage: '', issuesUrl: undefined, height: 79, reportY: [] },
  ])(
    'ends the card under its last line, with "$secondaryMessage" and issues at $issuesUrl',
    ({ secondaryMessage, issuesUrl, height, reportY }) => {
      draw(renderError({ message: 'Nope', secondaryMessage, renderOptions: { issuesUrl } }));

      expect(document.querySelector('svg')).toHaveAttribute('height', String(height));
      expect(document.querySelector('.error-bg')).toHaveAttribute('height', String(height - 1));
      const reports = screen.queryAllByTestId('report');
      expect(reports.map((line) => line.getAttribute('y'))).toStrictEqual(reportY);
    },
  );

  it("should follow the viewer's color scheme in the default theme", () => {
    draw(renderError({ message: 'Nope' }));

    const css = document.querySelector('style')?.textContent ?? '';
    expect(css).toMatch(
      new RegExp(
        `prefers-color-scheme: dark[^@]*\\.error-bg \\{\\s*fill: #${themes.ember_dark.bg_color};`,
        'u',
      ),
    );
    expect(document.querySelector('.error-bg')).toHaveAttribute(
      'fill',
      `#${themes.ember_light.bg_color}`,
    );
  });

  it('should carry one palette for a pinned variant', () => {
    draw(renderError({ message: 'Nope', renderOptions: { theme: 'cobalt_dark' } }));

    expect(document.querySelector('style')).not.toHaveTextContent('prefers-color-scheme: dark');
    expect(document.querySelector('.error-bg')).toHaveAttribute(
      'fill',
      `#${themes.cobalt_dark.bg_color}`,
    );
  });

  it('should encode error message', () => {
    const errorSVG = renderError({
      message: "<script>alert('xss')</script>",
    });

    expect(errorSVG).toContain('&#60;script&#62;alert(&#39;xss&#39;)&#60;/script&#62;');

    document.body.innerHTML = errorSVG;
    const svg = document.querySelector('svg');
    expect(svg?.querySelector('script')).toBeNull();
  });

  it('should encode secondary error message', () => {
    const errorSVG = renderError({
      message: 'Error',
      secondaryMessage: '"title_color"<img src=x onerror="alert(1)">',
    });

    expect(errorSVG).toContain('&#60;img');

    document.body.innerHTML = errorSVG;
    const svg = document.querySelector('svg');
    expect(svg?.querySelector('img')).toBeNull();
  });
});

describe(countFormatter, () => {
  it.each<{ format: NumberFormat; precision: number | undefined; written: string }>([
    { format: 'short', precision: undefined, written: '1.2k' },
    { format: 'short', precision: 2, written: '1.23k' },
    { format: 'short', precision: 5, written: '1.23k' },
    { format: 'short', precision: -1, written: '1k' },
    // a precision that is no number keeps the abbreviation's own default
    { format: 'short', precision: Number.NaN, written: '1.2k' },
    { format: 'long', precision: 2, written: '1234' },
  ])(
    'writes 1234 as $written for $format with $precision decimals',
    ({ format, precision, written }) => {
      const formatCount = countFormatter({ number_format: format, number_precision: precision });
      expect(formatCount(1234)).toBe(written);
    },
  );

  it('abbreviates when no format is asked for', () => {
    expect(countFormatter({})(1234)).toBe('1.2k');
  });

  it("writes an abbreviation's decimal as the locale does", () => {
    expect(countFormatter({ locale: 'de' })(1234)).toBe('1,2k');
  });
});

const text = {
  icon: undefined,
  label: 'Stars',
  value: 3,
  id: 'stars',
  index: 0,
  showIcons: false,
  bold: false,
  formatValue: String,
};

describe('the node builders', () => {
  const progress = { x: 0, y: 0, width: 200, progress: 40, delay: 0 };

  // each value lands in an attribute, so anything else would be written into the SVG as is
  it.each([
    { what: 'language color', build: (): unknown => createLanguageNode('TypeScript', 'red') },
    {
      what: 'progress color',
      build: (): unknown => createProgressNode({ ...progress, color: 'red' }),
    },
    { what: 'width', build: (): unknown => createProgressNode({ ...progress, width: Number.NaN }) },
    { what: 'x', build: (): unknown => createProgressNode({ ...progress, x: Number.NaN }) },
    { what: 'y', build: (): unknown => createProgressNode({ ...progress, y: Number.NaN }) },
    { what: 'delay', build: (): unknown => createProgressNode({ ...progress, delay: Number.NaN }) },
    { what: 'iconSize', build: (): unknown => iconWithLabel(undefined, 1, 'stars', Number.NaN) },
    {
      what: 'labelXOffset',
      build: (): unknown => createTextNode({ ...text, labelXOffset: Number.NaN }),
    },
    { what: 'index', build: (): unknown => createTextNode({ ...text, index: Number.NaN }) },
    {
      what: 'valueAnchorX',
      build: (): unknown => createTextNode({ ...text, valueAnchorX: Number.NaN }),
    },
  ])('refuses an invalid $what', ({ what, build }) => {
    expect(build).toThrow(`Invalid ${what}: `);
  });
});

describe(iconWithLabel, () => {
  it.each([0, -1])('draws nothing for a count of %i', (label) => {
    expect(iconWithLabel(undefined, label, 'stars', 16)).toBeUndefined();
  });

  it('draws a label given as text, whatever it reads', () => {
    draw(`<svg>${renderMarkup(el('g', {}, iconWithLabel(undefined, '0', 'stars', 16)))}</svg>`);

    expect(screen.getByTestId('stars')).toHaveTextContent(exactly('0'));
  });
});

describe(compactColumnWidth, () => {
  it('is as wide as its widest label, past the dot', () => {
    expect(compactColumnWidth([])).toBe(0);
    expect(compactColumnWidth(['Go', 'TypeScript'])).toBe(
      CARD_STYLE.compactList.labelX + measureText('TypeScript', CARD_STYLE.fontSize.micro),
    );
  });
});

describe(createTextNode, () => {
  const row = { ...text, formatValue: countFormatter({}) };

  it.each([
    [1234, '1.2k'],
    ['1234', '1234'],
  ])('writes a count through its formatter, and text as given (%j)', (value, written) => {
    draw(`<svg>${renderMarkup(createTextNode({ ...row, value }))}</svg>`);

    expect(screen.getByTestId('stars')).toHaveTextContent(exactly(written));
  });
});
