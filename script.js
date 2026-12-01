const $=s=>document.querySelector(s);
$("#year").textContent=new Date().getFullYear();

const toggle=$("#themeToggle");
const saved=localStorage.getItem("theme");
if(saved==="light")document.body.classList.add("light");
toggle.textContent=document.body.classList.contains("light")?"☾":"☼";
toggle.addEventListener("click",()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark");
  toggle.textContent=document.body.classList.contains("light")?"☾":"☼";
});

const menu=$("#menuToggle"), mobile=$("#mobileMenu");
menu.addEventListener("click",()=>mobile.classList.toggle("open"));
mobile.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mobile.classList.remove("open")));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const repoGrid = document.querySelector('#githubRepos');
async function loadGitHubRepos(){
  if(!repoGrid) return;
  try {
    const response = await fetch('https://api.github.com/users/alina-279/repos?sort=updated&per_page=6');
    if(!response.ok) throw new Error('GitHub API unavailable');
    const repos = await response.json();
    if(!repos.length){ repoGrid.innerHTML='<p class="muted">No public repositories yet.</p>'; return; }
    repoGrid.innerHTML = repos.map(repo => `
      <a class="repo-card reveal visible" href="${repo.html_url}" target="_blank" rel="noopener">
        <div class="repo-top"><span class="repo-icon">{ }</span><span class="repo-arrow">↗</span></div>
        <h3>${escapeHtml(repo.name)}</h3>
        <p>${escapeHtml(repo.description || 'Public repository')}</p>
        <div class="repo-meta"><span>${escapeHtml(repo.language || 'Code')}</span><span>★ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></div>
      </a>`).join('');
  } catch(err) {
    repoGrid.innerHTML = '<div class="repo-card"><h3>GitHub integration</h3><p>Repositories could not be loaded right now. You can still view my profile directly.</p><a class="text-link" href="https://github.com/alina-279" target="_blank" rel="noopener">Open GitHub ↗</a></div>';
  }
}
function escapeHtml(value){return String(value).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
loadGitHubRepos();