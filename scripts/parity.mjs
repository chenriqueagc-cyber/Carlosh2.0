import { readFile } from 'node:fs/promises';

const NAMED = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '',
  ndash: '–', mdash: '—', hellip: '…', bull: '•', middot: '·', times: '×', divide: '÷',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»',
  copy: '©', reg: '®', trade: '™', deg: '°', plusmn: '±', euro: '€', pound: '£',
  aacute: 'á', agrave: 'à', acirc: 'â', atilde: 'ã', auml: 'ä',
  eacute: 'é', egrave: 'è', ecirc: 'ê', euml: 'ë',
  iacute: 'í', igrave: 'ì', icirc: 'î', iuml: 'ï',
  oacute: 'ó', ograve: 'ò', ocirc: 'ô', otilde: 'õ', ouml: 'ö',
  uacute: 'ú', ugrave: 'ù', ucirc: 'û', uuml: 'ü',
  ccedil: 'ç', ntilde: 'ñ', yacute: 'ý',
  Aacute: 'Á', Agrave: 'À', Acirc: 'Â', Atilde: 'Ã', Auml: 'Ä',
  Eacute: 'É', Ecirc: 'Ê', Iacute: 'Í', Oacute: 'Ó', Ocirc: 'Ô', Otilde: 'Õ',
  Uacute: 'Ú', Ccedil: 'Ç', Ntilde: 'Ñ',
  larr: '←', rarr: '→', uarr: '↑', darr: '↓',
};

export function decodeEntities(text) {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const code = entity[1].toLowerCase() === 'x'
        ? Number.parseInt(entity.slice(2), 16)
        : Number.parseInt(entity.slice(1), 10);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    const named = NAMED[entity] ?? NAMED[entity.toLowerCase()];
    return named ?? match;
  });
}

const BLOCK_END = /<\/(p|div|li|h[1-6]|section|article|button|footer|header|nav|main|ul|ol|form|label|td|th|tr|table|figure|figcaption|blockquote|dd|dt|summary|details|address)\s*>/gi;

export function extract(html) {
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  let text = body ? body[1] : html;

  text = text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg|form|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(BLOCK_END, '\n')
    .replace(/<[^>]+>/g, ' ');

  return [...new Set(
    decodeEntities(text)
      .split('\n')
      .map((line) => line.replace(/\s+/g, ' ').trim().replace(/^(\$|▸|>_)\s+/, ''))
      .filter((line) => line.length >= 4),
  )];
}

async function main() {
  const [legacyHtml, newHtml] = await Promise.all([
    readFile('legacy/index.html', 'utf8'),
    readFile('dist/index.html', 'utf8'),
  ]);

  const legacyLines = extract(legacyHtml);
  const newLines = extract(newHtml);
  const legacyText = legacyLines.join(' ').replace(/\s+/g, ' ');
  const newText = newLines.join(' ').replace(/\s+/g, ' ');

  const missing = legacyLines.filter((phrase) => !newText.includes(phrase));
  const extra = newLines.filter((phrase) => !legacyText.includes(phrase));

  if (missing.length) {
    console.error(`faltando no site novo (${missing.length}):`);
    for (const phrase of missing) console.error(`  - ${phrase}`);
  }
  if (extra.length) {
    console.warn(`aviso: texto novo no site (${extra.length}), revisar se é decoração:`);
    for (const phrase of extra) console.warn(`  + ${phrase}`);
  }

  if (missing.length) {
    process.exit(1);
  }
  console.log(`paridade ok: ${legacyLines.length} frases do site antigo presentes`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}
