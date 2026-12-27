const { Plugin, Notice, TFile, parseYaml, getFrontMatterInfo } = require('obsidian');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const { homedir } = require('node:os');

const root = path.join(homedir(), 'Code/alexandrerobin.fr');
const origin = 'https://alexandrerobin.fr';

async function generate(app, note) {
    if (!(note instanceof TFile) || note.extension !== 'md' || !note.path.startsWith('Posts/')) {
        throw new Error('Ouvre une note Markdown dans Posts.');
    }
    const source = await app.vault.read(note);
    const info = getFrontMatterInfo(source);
    const data = parseYaml(info.frontmatter) || {};
    const slug = data.path;
    if (data.status !== 'published') throw new Error('Seules les notes published sont exportées.');
    if (typeof slug !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(slug)) {
        throw new Error('path doit être un nom sans extension : lettres, chiffres, tirets ou underscores.');
    }
    const url = origin + '/article/' + slug;
    if (data.url && String(data.url).replace(/\/$/, '') !== url) throw new Error('url ne correspond pas à path.');
    for (const key of ['title', 'excerpt', 'published']) {
        if (typeof data[key] !== 'string' || !data[key].trim()) throw new Error('Propriété manquante : ' + key);
    }
    const date = data.published;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toJSON()?.slice(0, 10) !== date) {
        throw new Error('published doit être une date valide au format AAAA-MM-JJ.');
    }
    const articles = path.join(root, 'src/articles');
    const filename = slug + '.md';
    const conflict = (await fs.readdir(articles)).find(name => name.toLowerCase() === filename.toLowerCase());
    if (conflict && conflict !== filename) throw new Error('Respecte la casse existante : ' + conflict);

    const files = new Map();
    async function imageUrl(link) {
        if (/^https?:\/\//i.test(link)) return new URL(link).href;
        if (link.startsWith('/assets/') && !link.includes('..')) {
            await fs.access(path.join(root, 'public', decodeURIComponent(link)));
            return origin + link;
        }
        const file = app.metadataCache.getFirstLinkpathDest(link, note.path);
        if (!file || !/^(png|jpe?g|gif|webp|avif)$/i.test(file.extension)) throw new Error('Image introuvable ou non prise en charge : ' + link);
        const bytes = Buffer.from(await app.vault.readBinary(file));
        const name = createHash('sha256').update(bytes).digest('hex') + '.' + file.extension.toLowerCase();
        files.set(name, bytes);
        return origin + '/assets/posts/' + name;
    }
    const meta = { status: 'published', title: data.title, date, excerpt: data.excerpt };
    if (data.featured != null) {
        if (typeof data.featured !== 'boolean') throw new Error('featured doit être une case à cocher.');
        meta.featured = data.featured;
    }
    if (data.featured_order != null && data.featured_order !== '') {
        if (!Number.isSafeInteger(data.featured_order) || data.featured_order < 1) {
            throw new Error('featured_order doit être un entier positif.');
        }
        meta.featured_order = data.featured_order;
    }
    if (data.short_title != null) {
        if (typeof data.short_title !== 'string') throw new Error('short_title doit être du texte.');
        meta.short_title = data.short_title.trim();
    }
    if (data.image) meta.image = await imageUrl(String(data.image).replace(/^!?\[\[(.*?)\]\]$/, '$1'));
    if (data.topics?.length) {
        const topics = Array.isArray(data.topics) ? data.topics : [data.topics];
        if (!topics.every(tag => typeof tag === 'string')) throw new Error('topics doit contenir du texte.');
        meta.topics = topics;
    }
    let body = source.slice(info.contentStart);
    const cache = app.metadataCache.getFileCache(note);
    if (!cache) throw new Error('Indexation Obsidian en cours. Réessaie dans un instant.');
    for (const embed of [...(cache.embeds || [])].reverse()) {
        const start = embed.position.start.offset - info.contentStart;
        if (start < 0) continue;
        if (body.slice(start, start + embed.original.length) !== embed.original) throw new Error('Note en cours d’indexation. Réessaie.');
        const src = await imageUrl(embed.link);
        const alt = (embed.displayText || '').replace(/[\[\]\\]/g, '\\$&');
        body = body.slice(0, start) + '![' + alt + '](' + src.replaceAll('(', '%28').replaceAll(')', '%29') + ')' + body.slice(start + embed.original.length);
    }
    if (!/^\s*#\s/.test(body)) body = '# ' + data.title + '\n\n' + body;
    const output = '---\n' + Object.entries(meta).map(([key, value]) => key + ': ' + JSON.stringify(value)).join('\n') + '\n---\n\n' + body.trimStart();
    const assets = path.join(root, 'public/assets/posts');
    if (files.size) await fs.mkdir(assets, { recursive: true });
    for (const [name, bytes] of files) await fs.writeFile(path.join(assets, name), bytes);
    const temp = path.join(articles, randomUUID() + '.tmp');
    try {
        await fs.writeFile(temp, output);
        await fs.rename(temp, path.join(articles, filename));
    } finally {
        await fs.rm(temp, { force: true });
    }
}
module.exports = class SiteImport extends Plugin {
    onload() {
        this.addCommand({ id: 'import-active', name: 'Importer la note active', editorCallback: async (editor, view) => {
            try {
                await view.save();
                await generate(this.app, view.file);
                new Notice('Article importé dans le dépôt local. Rien n’a été publié.');
            } catch (error) {
                new Notice(error.message, 9000);
            }
        } });
    }
};
