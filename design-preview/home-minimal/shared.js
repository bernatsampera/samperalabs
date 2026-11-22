// Shared parts of the minimal home prototypes: header, Ask Jev field, writing list, footer.
// Articles and months come from src/lib/stories (chapter dates), not from the live database.
const WRITING = [
  ['2026', [
    ['Global context for AI agents: minimal to load, fast to find', 'Oct', '/posts/why-ai-agents-need-a-global-context'],
    ['How we built the MAAT Admin Agent for gym owners', 'Sep', '/posts/how-we-built-the-maat-admin-agent'],
    ['Building an AI Brain at MAAT', 'Aug', '/posts/building-an-ai-brain-at-maat'],
    ['How we built a context tree for our agent to resolve support tasks', 'Jun', '/posts/context-tree-agent-support-tasks'],
    ['Express the General', 'Jun', '/posts/express-the-general'],
  ]],
];

const SITE = 'https://samperalabs.com';

document.querySelectorAll('[data-part="header"]').forEach((el) => {
  el.outerHTML = `<header class="top"><a class="name" href="#">Bernat Sampera</a>
    <nav><a href="${SITE}/work">work</a><a href="${SITE}/writing">writing</a><a href="${SITE}/about">about</a></nav></header>`;
});

document.querySelectorAll('[data-part="ask"]').forEach((el) => {
  el.outerHTML = `<section aria-label="Ask Jev"><h2 class="label">ask</h2>
    <form class="ask" onsubmit="event.preventDefault()"><input placeholder="Ask about my work, for example: what is gcontext?" aria-label="Your question"><button>Ask</button></form></section>`;
});

document.querySelectorAll('[data-part="writing"]').forEach((el) => {
  el.outerHTML = `<section class="writing" aria-label="Writing"><h2 class="label">writing</h2>${WRITING.map(([y, posts]) =>
    `<div class="year">${y}</div><ul>${posts.map(([t, m, h]) => `<li><a href="${SITE}${h}"><span>${t}</span><span>${m}</span></a></li>`).join('')}</ul>`).join('')}</section>`;
});

document.querySelectorAll('[data-part="footer"]').forEach((el) => {
  el.outerHTML = `<footer class="bottom"><a href="https://x.com/bsampera97">x</a><a href="https://www.linkedin.com/in/bernat-sampera-195152107/">linkedin</a><a href="mailto:info@samperalabs.com">email</a></footer>`;
});

const bar = document.createElement('a');
bar.className = 'proto-bar'; bar.href = 'index.html'; bar.textContent = '← all prototypes';
document.body.appendChild(bar);
