const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const sendBtn = document.getElementById('sendBtn');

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
        renderPreview();
    } else {
        editor.style.display = 'block';
        preview.classList.remove('visible');
    }
});

editor.addEventListener('input', () => {
    sendBtn.disabled = !editor.value.trim();
});

function renderPreview() {
    const content = editor.value.trim();
    if (!content) {
        preview.innerHTML = '<p class="preview-empty">Nothing to preview…</p>';
        return;
    }
    const html = marked.parse(content);
    preview.innerHTML = DOMPurify.sanitize(html);
}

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
