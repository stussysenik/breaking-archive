import { defineConfig, presetWind4 } from 'unocss';
import {
  cssDeclarations,
  cssVariables,
  layout,
  typeSize,
} from '@breaking/design';

export default defineConfig({
  presets: [presetWind4()],
  preflights: [
    {
      getCSS: () => `
:root{${cssDeclarations(cssVariables('light'))}}
[data-appearance='dark']{${cssDeclarations(cssVariables('dark'))}}
html,body,#root{margin:0;min-height:100%;background:var(--canvas);color:var(--text)}
body{font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:${typeSize.body}px;line-height:1.45;-webkit-font-smoothing:antialiased}
.num{font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.micro{font-size:${typeSize.micro}px}
.caption{font-size:${typeSize.caption}px}
.label{font-size:${typeSize.label}px}
.muted{color:var(--text-muted)}
.subtle{color:var(--text-subtle)}
.lower{text-transform:lowercase}
.hair{border-top:1px solid var(--border)}
.archive-result-row{content-visibility:auto;contain-intrinsic-size:60px}
.skip-link{position:absolute;left:8px;top:8px;z-index:100;transform:translateY(-200%)}
.skip-link:focus{transform:none}
:focus-visible{outline:2px solid var(--text);outline-offset:2px}
`,
    },
  ],
  shortcuts: {
    'archive-shell': 'mx-auto w-full max-w-[1180px] px-[24px] py-[48px]',
    'archive-row': `flex items-center border-b border-[var(--border)] min-h-[${layout.row}px]`,
    'archive-label': 'label lower muted',
  },
  safelist: ['num', 'micro', 'caption', 'label', 'muted', 'subtle', 'lower', 'hair'],
});
