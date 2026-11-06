const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.querySelector('#year').textContent=String(new Date().getFullYear());

const themeToggle = document.querySelector('.theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let savedTheme = null;
try { savedTheme = localStorage.getItem('sgl-theme'); } catch {}
function applyTheme(theme) {
 document.documentElement.dataset.theme = theme;
 const dark = theme === 'dark';
 themeToggle.setAttribute('aria-pressed', String(dark));
 themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
 themeToggle.querySelector('.theme-label').textContent = dark ? 'Light mode' : 'Dark mode';
 document.querySelector('meta[name="theme-color"]').content = dark ? '#191714' : '#f6efdd';
}
applyTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => {
 savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
 applyTheme(savedTheme);
 try { localStorage.setItem('sgl-theme', savedTheme); } catch {}
});
systemTheme.addEventListener('change', event => { if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light'); });
matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
