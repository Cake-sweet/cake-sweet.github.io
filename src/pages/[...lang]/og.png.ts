/**
 * Immagine di anteprima social (1200×630), generata durante la build
 * (una per lingua).
 * Usa nome, ruolo, tagline e foto da src/data/profile.ts e i colori
 * del tema scuro da src/styles/theme.css: non va aggiornata a mano.
 */
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { profile } from '../../data/profile';
import { site } from '../../config';
import { getLang, langPaths, t } from '../../i18n';

// Un'immagine per lingua: /og.png, /en/og.png, …
export const getStaticPaths = langPaths;

const root = process.cwd();
const font = (pkg: string, file: string) =>
  readFile(join(root, 'node_modules', '@fontsource', pkg, 'files', file));

/** Legge i colori del tema scuro da theme.css */
async function darkTheme() {
  const css = await readFile(join(root, 'src/styles/theme.css'), 'utf8');
  const block = css.match(/\[data-theme="dark"\]\s*\{([^}]*)\}/)?.[1] ?? '';
  const get = (name: string, fallback: string) =>
    block.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim() ?? fallback;
  return {
    bg: get('bg', '#09090b'),
    surface: get('surface', '#111114'),
    line: get('line', '#232328'),
    fg: get('fg', '#ececef'),
    muted: get('muted', '#a0a0ab'),
    subtle: get('subtle', '#6b6b76'),
    accent: get('accent', '#5eead4'),
  };
}

/** Foto ritagliata quadrata come data URL (o null se assente) */
async function avatarDataUrl() {
  if (!profile.avatar) return null;
  try {
    const buffer = await sharp(join(root, 'src/assets', profile.avatar))
      .resize(560, 560, { fit: 'cover', position: 'north' })
      .jpeg({ quality: 85 })
      .toBuffer();
    return `data:image/jpeg;base64,${buffer.toString('base64')}`;
  } catch {
    return null;
  }
}

// Piccolo helper per descrivere gli elementi senza JSX
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | null)[]): Node => ({
  type,
  props: { style, children: children.filter((c) => c !== null) },
});

export const GET: APIRoute = async ({ url }) => {
  const lang = getLang(url);
  const [c, avatar, inter400, inter600, inter700, mono500] = await Promise.all([
    darkTheme(),
    avatarDataUrl(),
    font('inter', 'inter-latin-400-normal.woff'),
    font('inter', 'inter-latin-600-normal.woff'),
    font('inter', 'inter-latin-700-normal.woff'),
    font('jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff'),
  ]);

  const initials = `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`;
  const host = new URL(site.url).host;

  const picture = avatar
    ? ({
        type: 'img',
        props: {
          src: avatar,
          width: 280,
          height: 280,
          style: { borderRadius: 9999, border: `4px solid ${c.line}`, flexShrink: 0 },
        },
      } as Node)
    : h(
        'div',
        {
          width: 280,
          height: 280,
          borderRadius: 9999,
          border: `4px solid ${c.line}`,
          background: c.surface,
          color: c.accent,
          fontFamily: 'JetBrains Mono',
          fontSize: 96,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        initials,
      );

  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      background: c.bg,
      backgroundImage: `radial-gradient(circle at 85% 0%, ${c.accent}22, transparent 55%)`,
      fontFamily: 'Inter',
      color: c.fg,
    },
    h(
      'div',
      { display: 'flex', width: '100%', fontFamily: 'JetBrains Mono', fontSize: 26, color: c.fg },
      h('span', { color: c.accent }, '~/'),
      profile.firstName.toLowerCase(),
    ),
    h(
      'div',
      { display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' },
      h(
        'div',
        { display: 'flex', flexDirection: 'column', width: 700, gap: 18 },
        h('div', { fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }, `${profile.firstName} ${profile.lastName}`),
        h('div', { fontSize: 34, fontWeight: 600, color: c.accent }, t(profile.role, lang)),
        h('div', { fontSize: 26, color: c.muted, lineHeight: 1.4 }, t(profile.tagline, lang)),
      ),
      picture,
    ),
    h(
      'div',
      {
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: `2px solid ${c.line}`,
        paddingTop: 28,
        fontFamily: 'JetBrains Mono',
        fontSize: 24,
        color: c.subtle,
      },
      h('span', {}, host),
      h('span', { color: c.muted }, t(profile.location, lang)),
    ),
  );

  const svg = await satori(tree as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
      { name: 'Inter', data: inter600, weight: 600, style: 'normal' },
      { name: 'Inter', data: inter700, weight: 700, style: 'normal' },
      { name: 'JetBrains Mono', data: mono500, weight: 500, style: 'normal' },
    ],
  });

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
