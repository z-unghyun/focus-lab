export type Article = {
  slug: string;
  title: string;
  summary: string;
  sections: Array<{ heading: string; body: string[] }>;
};

export const articles: Article[] = [
  {
    slug: 'short-focus-games',
    title: 'How short focus games fit into a browser break',
    summary: 'A practical guide to using brief browser games as structured pauses without turning them into productivity claims.',
    sections: [
      {
        heading: 'Use the game as a clear boundary',
        body: [
          'A short game works best when it has a beginning, a round goal, and an ending. Focus Lab is designed around that shape: choose one activity, play one or two rounds, then leave with a simple game summary.',
          'This is different from keeping a tab open all day. A contained round helps the experience feel intentional and keeps the game from becoming background noise.',
        ],
      },
      {
        heading: 'Pick the activity that matches your mood',
        body: [
          'Memory Reactor is slower and sequence based, so it suits a calm break. Pattern Scanner is more visual and works well when you want a board to clear. Signal Control is direct and timing based. Focus Radar is a search field for players who like scanning details.',
          'None of these choices are better or more meaningful than the others. They are simply different game loops.',
        ],
      },
      {
        heading: 'Do not overread the score',
        body: [
          'A score can be affected by screen size, interruptions, input device, browser performance, and random layout. It is useful as game feedback, not as a personal measurement.',
          'If a round goes poorly, restarting is just part of play. The site intentionally avoids medical or cognitive labels.',
        ],
      },
    ],
  },
  {
    slug: 'memory-reactor-guide',
    title: 'Memory Reactor strategy guide',
    summary: 'Simple ways to approach sequence rounds in Memory Reactor without rushing the input phase.',
    sections: [
      {
        heading: 'Group the pads',
        body: [
          'Instead of remembering every pad as a separate event, try grouping a sequence into pairs. A six-step sequence can feel smaller when it is held as three short chunks.',
          'The button colors and positions are deliberately stable during a round, so you can use either visual location or color as your cue.',
        ],
      },
      {
        heading: 'Wait for your turn',
        body: [
          'The game blocks input during playback. This is intentional because it keeps the round readable and prevents accidental taps while the sequence is still being shown.',
          'On mobile, use one finger and tap near the center of each pad. On desktop, keyboard focus can be used by tabbing to a pad and activating it.',
        ],
      },
      {
        heading: 'Choose difficulty by pace',
        body: [
          'Easy and Normal use four pads, while Hard uses six pads and a faster playback rhythm. Hard is meant to feel busier, not more important.',
          'If you are comparing rounds, compare only within the same difficulty because the rules change between modes.',
        ],
      },
    ],
  },
  {
    slug: 'pattern-scanner-guide',
    title: 'Pattern Scanner strategy guide',
    summary: 'How to read the matching board, reduce repeated flips, and choose a comfortable grid size.',
    sections: [
      {
        heading: 'Scan rows before choosing',
        body: [
          'Pattern Scanner rewards a steady first pass. Flip a small number of cards and try to remember their row and column before moving across the board.',
          'If you find a pair, the cards stay open. If not, use the short reveal time to update your mental map before selecting another card.',
        ],
      },
      {
        heading: 'Grid size changes the feel',
        body: [
          'Easy uses a compact set of pairs, Normal expands to a classic square board, and Hard adds more symbols. Larger boards can take longer on small screens, so the layout keeps cards large enough for touch input.',
          'The symbols are simple text shapes rather than image assets, which keeps the board fast to load and avoids decorative clutter.',
        ],
      },
    ],
  },
  {
    slug: 'signal-control-guide',
    title: 'Signal Control strategy guide',
    summary: 'A quick explanation of go and hold signals, keyboard input, and why color is not the only cue.',
    sections: [
      {
        heading: 'Read both shape and label',
        body: [
          'Signal Control does not rely on color alone. Each signal has a shape and a label so players can distinguish the target even if colors are hard to separate.',
          'Press the large signal button, Space, or Enter for go signals. For hold signals, do nothing until the next round appears.',
        ],
      },
      {
        heading: 'Expect random timing',
        body: [
          'Signals appear after varied delays so the round does not become a predictable metronome. This makes each session feel less mechanical.',
          'Average response time is shown only as a game statistic. Browser timing and device input can vary, so it should not be treated as a precise measurement.',
        ],
      },
    ],
  },
  {
    slug: 'focus-radar-guide',
    title: 'Focus Radar strategy guide',
    summary: 'Tips for using the target marker and scanning the radar field on desktop and mobile screens.',
    sections: [
      {
        heading: 'Anchor on the target first',
        body: [
          'The target icon is fixed above the field. Look at it before searching, then scan the field in bands from left to right or top to bottom.',
          'Distractors use similar shapes, especially on harder modes, so a consistent scan pattern helps more than random tapping.',
        ],
      },
      {
        heading: 'Avoid overlap and missed taps',
        body: [
          'The field generator spaces items apart and uses minimum touch target sizes, but small screens can still feel dense on Hard.',
          'If you miss, the round continues. Miss counts are displayed as game feedback only.',
        ],
      },
    ],
  },
];

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
