import type { APIRoute } from 'astro';
import { settings, bio, videos, upcoming, arrangements } from '../lib/content';
import { url } from '../i18n';

// A plain-text summary for AI assistants and answer engines (llmstxt.org convention).
export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const strip = (md: string) => md.replace(/^---[\s\S]*?---/, '').trim();
  const en = bio('en');
  const lines = [
    `# ${settings.name_en} (${settings.name_he})`,
    '',
    `> ${en.frontmatter.summary}`,
    '',
    `Roles: ${settings.roles_en}. ${settings.highlight_title_en}, ${settings.highlight_text_en}.`,
    '',
    '## Biography',
    '',
    strip(en.rawContent?.() ?? ''),
    '',
    '## Pages',
    '',
    `- [Biography](${abs(url('en', 'biography'))})`,
    `- [Media: videos and photos](${abs(url('en', 'media'))})`,
    `- [Schedule](${abs(url('en', 'schedule'))})`,
    `- [Arrangements](${abs(url('en', 'arrangements'))}): his arrangements for orchestra, wind orchestra, brass ensemble and choir`,
    `- [Contact](${abs(url('en', 'contact'))}): contact form for engagements, collaborations and press`,
    `- [Hebrew version](${abs(url('he'))})`,
  ];
  if (upcoming.length) {
    lines.push('', '## Upcoming concerts', '');
    upcoming.forEach((e) => lines.push(`- ${e.date}: ${e.title_en}${e.venue_en ? `, ${e.venue_en}` : ''}${e.city_en ? `, ${e.city_en}` : ''}`));
  }
  if (arrangements.length) {
    lines.push('', '## Arrangements', '');
    arrangements.forEach((a) => lines.push(`- ${a.title_en}${a.details_en ? ` (${a.details_en})` : ''}: ${a.youtube}`));
  }
  if (videos.length) {
    lines.push('', '## Videos', '');
    videos.forEach((v) => lines.push(`- ${v.title_en}: ${v.youtube}`));
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
