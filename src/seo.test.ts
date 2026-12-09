import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('dist/index.html', 'utf8');

describe('SEO e descoberta', () => {
  it('publica canonical, título, descrição e Open Graph', () => {
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('https://chenriqueagc-cyber.github.io/Carlosh/');
    expect(html).toContain('<title>Carlos Henrique Aguiar Caldas');
    expect(html).toContain('name="description"');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
  });

  it('publica o JSON-LD de Person', () => {
    expect(html).toContain('application/ld+json');
    expect(html).toContain('"@type": "Person"');
    expect(html).toContain('"knowsAbout"');
  });

  it('publica robots.txt e sitemap.xml', () => {
    expect(existsSync('dist/robots.txt')).toBe(true);
    expect(existsSync('dist/sitemap.xml')).toBe(true);
    expect(readFileSync('dist/sitemap.xml', 'utf8')).toContain('/Carlosh/');
    expect(readFileSync('dist/robots.txt', 'utf8')).toContain('Sitemap:');
  });

  it('pré-renderiza o conteúdo para leitores sem JavaScript', () => {
    expect(html).toContain('Carlos Henrique Aguiar Caldas');
    expect(html).toContain('Inteligência Artificial');
    expect(html).toContain('<main id="conteudo"');
  });
});
