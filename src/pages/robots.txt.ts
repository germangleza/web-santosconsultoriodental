import type { APIRoute } from 'astro';
import { SITE } from '../config/site.config';

/**
 * robots.txt dinámico.
 * Los crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) quedan PERMITIDOS
 * a propósito: para GEO queremos que lean el consultorio y lo citen.
 */
const botsIA = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'CCBot',
];

const body = `User-agent: *
Allow: /

${botsIA.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}
Sitemap: ${SITE.url}/sitemap-index.xml
`;

export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
