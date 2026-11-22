(()=>{
const root=document.documentElement;
const themeButton=document.querySelector('[data-theme-toggle]');
const setThemeLabel=()=>{
const dark=root.dataset.theme==='dark';
themeButton.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
themeButton.setAttribute('aria-pressed',String(dark));
themeButton.title=dark?'Light theme':'Dark theme';
document.querySelector('meta[name="theme-color"]').content=dark?'#111321':'#f7f8fc';
};
if(themeButton){
themeButton.hidden=false;
setThemeLabel();
themeButton.addEventListener('click',()=>{
root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
try{localStorage.setItem('portfolio-theme-v2',root.dataset.theme)}catch{}
setThemeLabel();
});
}
const copyButton=document.querySelector('[data-copy-email]');
const toast=document.querySelector('.toast');
let toastTimer;
if(copyButton&&navigator.clipboard){
copyButton.hidden=false;
copyButton.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText('mos.benlagha@gmail.com');
toast.textContent='Email copied. Say hello!';
}catch{
toast.textContent='mos.benlagha@gmail.com';
}
toast.hidden=false;
clearTimeout(toastTimer);
toastTimer=setTimeout(()=>{toast.hidden=true},3500);
});
}
if('IntersectionObserver' in window){
const navLinks=[...document.querySelectorAll('.nav-links a[href^="#"]')];
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(!entry.isIntersecting)return;
navLinks.forEach(link=>{
if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');
else link.removeAttribute('aria-current');
});
});
},{rootMargin:'-15% 0px -60% 0px',threshold:0});
['main','projects','experience','contact'].forEach(id=>{
const section=document.getElementById(id);
if(section)observer.observe(section);
});
}
})();
