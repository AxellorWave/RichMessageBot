const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const sendBtn = document.getElementById('sendBtn');
const formatBar = document.getElementById('formatBar');

let tab = 'write';

marked.setOptions({ gfm: true, breaks: true });

document.getElementById('tabToggle').addEventListener('click', e => {
    const btn = e.target.closest('[data-tab]');
    if (!btn || btn.classList.contains('active')) return;

    tab = btn.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (tab === 'preview') {
        editor.style.display = 'none';
        preview.classList.add('visible');
        formatBar.classList.add('hidden');
        renderPreview();
    } else {
        editor.style.display = 'block';
        preview.classList.remove('visible');
        formatBar.classList.remove('hidden');
    }
});

editor.addEventListener('input', () => {
    sendBtn.disabled = !editor.value.trim();
});

formatBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-fmt]');
    if (!btn) return;
    applyFormat(btn.dataset.fmt);
});

const wraps = {
    bold: '**',
    italic: '_',
    strike: '~~',
    code: '`',
};

const linePrefixes = {
    h1: '# ',
    h2: '## ',
    h3: '### ',
    ul: '- ',
    ol: '1. ',
    quote: '> ',
};

function applyFormat(fmt) {
    if (wraps[fmt]) {
        wrapSelection(wraps[fmt], wraps[fmt]);
    } else if (linePrefixes[fmt]) {
        prefixLine(linePrefixes[fmt]);
    } else if (fmt === 'spoiler') {
        wrapSelection('||', '||');
    } else if (fmt === 'link') {
        wrapSelection('[', '](url)');
    } else if (fmt === 'formula') {
        wrapSelection('$$', '$$', 'E = mc^2');
    } else if (fmt === 'codeblock') {
        insertBlock('```\n', '\n```');
    } else if (fmt === 'details') {
        insertBlock('<details>\n<summary>Click to expand</summary>\n\n', '\n</details>\n');
    } else if (fmt === 'hr') {
        insertBlock('\n---\n', '');
    } else if (fmt === 'table') {
        insertBlock('| Column | Column |\n| --- | --- |\n| Cell | Cell |\n', '');
    }
}

function wrapSelection(before, after, placeholder = 'text') {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const value = editor.value;
    const selected = value.slice(start, end) || placeholder;
    const replacement = before + selected + after;

    editor.setRangeText(replacement, start, end, 'end');
    editor.selectionStart = start + before.length;
    editor.selectionEnd = start + before.length + selected.length;
    afterEdit();
}

function prefixLine(prefix) {
    const value = editor.value;
    const pos = editor.selectionStart;
    const lineStart = value.lastIndexOf('\n', pos - 1) + 1;

    editor.setRangeText(prefix, lineStart, lineStart, 'end');
    editor.selectionStart = editor.selectionEnd = pos + prefix.length;
    afterEdit();
}

function insertBlock(before, after) {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const replacement = before + editor.value.slice(start, end) + after;

    editor.setRangeText(replacement, start, end, 'end');
    afterEdit();
}

function afterEdit() {
    editor.focus();
    sendBtn.disabled = !editor.value.trim();
}

function renderPreview() {
    const content = editor.value.trim();
    if (!content) {
        preview.innerHTML = '<p class="preview-empty">Nothing to preview…</p>';
        return;
    }
    const html = marked.parse(content);
    const withSpoilers = html.replace(/\|\|([\s\S]+?)\|\|/g, '<span class="spoiler">$1</span>');
    preview.innerHTML = DOMPurify.sanitize(withSpoilers, { ADD_TAGS: ['details', 'summary'] });

    renderMathInElement(preview, {
        delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
    });
}

preview.addEventListener('click', e => {
    const spoiler = e.target.closest('.spoiler');
    if (spoiler) spoiler.classList.toggle('revealed');
});

sendBtn.addEventListener('click', () => {
    const content = editor.value.trim();
    if (!content) return;

    const data = JSON.stringify({ content });

    if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.sendData(data);
    } else {
        console.log('send:', data);
        alert('Sent:\n' + data);
    }
});
