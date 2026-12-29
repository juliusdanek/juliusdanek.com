import { IdAttributePlugin } from '@11ty/eleventy';
import rss from '@11ty/eleventy-plugin-rss';
import footnote from 'markdown-it-footnote';

export default function (eleventy) {
  // static/ holds finished files: images, fonts, the 2015 site and the GET /headless archive
  eleventy.addPassthroughCopy({ 'src/static': '/' });
  eleventy.ignores.add('src/static/**');

  eleventy.addPlugin(rss);
  eleventy.addPlugin(IdAttributePlugin);
  eleventy.amendLibrary('md', md => {
    md.use(footnote);
    md.renderer.rules.footnote_caption = (tokens, i) => String(tokens[i].meta.id + 1);
    // Links to other sites open in a new tab
    md.renderer.rules.link_open = (tokens, i, options, env, self) => {
      if (/^https?:/.test(tokens[i].attrGet('href'))) {
        tokens[i].attrSet('target', '_blank');
        tokens[i].attrSet('rel', 'noopener');
      }
      return self.renderToken(tokens, i, options);
    };
  });

  const format = (date, options) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(date);
  eleventy.addFilter('monthYear', date => format(new Date(date), { month: 'short', year: 'numeric' }).replace('Sept', 'Sep'));
  eleventy.addFilter('longDate', date => format(date, { day: 'numeric', month: 'long', year: 'numeric' }));
  // Short description for the feed, unless a post sets its own
  eleventy.addFilter('firstParagraph', html => html.match(/<p>([\s\S]*?)<\/p>/)[1].replace(/<sup[\s\S]*?<\/sup>|<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim());
  // The next older post on this site; after the oldest one, back to the newest
  eleventy.addFilter('nextPost', (writing, url) => {
    const posts = writing.filter(p => !p.external), i = posts.findIndex(p => p.url === url);
    return posts.length > 1 && i >= 0 ? posts[(i + 1) % posts.length] : null;
  });
  eleventy.addFilter('isoDate', date => date.toISOString().slice(0, 10));

  // The Writing list: posts here plus pieces published elsewhere, newest first
  eleventy.addCollection('writing', api => [
    ...api.getFilteredByGlob('src/writing/*.md').map(p => ({ title: p.data.title, url: p.url, date: p.date })),
    ...api.getAll()[0].data.elsewhere.map(p => ({ ...p, date: new Date(p.date), external: true })),
  ].sort((a, b) => b.date - a.date));
}

export const config = { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: false };
