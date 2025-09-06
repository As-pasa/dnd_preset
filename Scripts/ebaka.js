// combineNotes.js
// Объединяет заметки с обходом ссылок
// Использование из Templater: <%* tp.user.combineNotes(tp.file.title, 2, "context.md") %>

module.exports = async (tp, startNote, maxDepth = 2, outputFile = "context.md") => {
    const vault = app.vault;
    const linkRegex = /\[\[(.+?)(?:\|.+?)?\]\]/g;

    async function getNoteContent(noteName) {
        // ищем файл по basename
        const files = vault.getMarkdownFiles();
        const file = files.find(f => f.basename === noteName);
        if (!file) return null;
        return await vault.read(file);
    }

    function extractLinks(content) {
        const links = [];
        let match;
        while ((match = linkRegex.exec(content)) !== null) {
            // берём только имя без алиаса
            links.push(match[1].split("|")[0].trim());
        }
        return links;
    }

    async function bfsCollect(start, maxDepth) {
        const visited = new Set();
        const queue = [{ note: start, depth: 0 }];
        const collected = [];

        while (queue.length > 0) {
            const { note, depth } = queue.shift();
            if (visited.has(note) || depth > maxDepth) continue;
            visited.add(note);

            const content = await getNoteContent(note);
            if (!content) continue;

            collected.push({ note, content });

            if (depth < maxDepth) {
                for (const link of extractLinks(content)) {
                    queue.push({ note: link, depth: depth + 1 });
                }
            }
        }
        return collected;
    }

    // основной код
    const collected = await bfsCollect(startNote, maxDepth);
    const outputLines = collected.map(entry => `# ${entry.note}\n\n${entry.content}\n\n---\n\n`);

    const outputPath = outputFile.endsWith(".md") ? outputFile : outputFile + ".md";
    let file = vault.getAbstractFileByPath(outputPath);

    if (!file) {
        file = await vault.create(outputPath, outputLines.join("\n"));
    } else {
        await vault.modify(file, outputLines.join("\n"));
    }

    return `Создан файл: ${outputPath}`;
};
