// Sidebar + Skills marquee + shrinking navbar
(() => {

  // Sidebar toggles
  function sidebarSetup() {
    const logo = document.getElementById('logo');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const closeBtn = document.getElementById('sidebarClose');

    if (!logo || !sidebar || !overlay || !closeBtn) return;

    logo.addEventListener('click', () => {
      sidebar.classList.add('active');
      overlay.classList.add('active');
      sidebar.setAttribute('aria-hidden', 'false');
    });

    const closeSidebar = () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      sidebar.setAttribute('aria-hidden', 'true');
    };

    closeBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);
  }

  // Seed skills marquee with icons (infinite loop)
  function seedSkills() {
    const skills = [
      "html","css","javascript","nodejs","mysql",
      "figma","canva","git","java","dbms",
      "sql","python","ml","c","cpp"
    ];

    const track = document.getElementById('skillsTrack');
    if (!track) return;

    track.style.willChange = 'transform';

    function card(name){
      const el = document.createElement('div');
      el.className = 'skill-flip';
      el.innerHTML = `
        <div class="flip-inner">
          <div class="flip-front glass-panel">
            <img src="icons/${name}.png" alt="${name}">
          </div>
          <div class="flip-back glass-panel">
            ${name.toUpperCase()}
          </div>
        </div>`;
      return el;
    }

    // Append three copies for smooth infinite scroll
    for (let i = 0; i < 3; i++) {
      skills.forEach(s => track.appendChild(card(s)));
    }

    // Use width of one copy for animation distance
    setTimeout(() => {
      const oneSetWidth = track.scrollWidth / 3;
      const pxPerSec = 80;
      const secs = Math.max(12, Math.round(oneSetWidth / pxPerSec));

      const style = document.createElement('style');
      style.textContent = `
        @keyframes skillsScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-${oneSetWidth}px); }
        }
      `;
      document.head.appendChild(style);

      track.style.animation = `skillsScroll ${secs}s linear infinite`;
    }, 300);
  }

  // Shrinking navbar on scroll
  function setupNavOnScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const threshold = 40; // pixels scrolled before shrinking

    function onScroll() {
      if (window.scrollY > threshold) {
        header.classList.add('nav--compact');
      } else {
        header.classList.remove('nav--compact');
      }
    }

    onScroll(); // initial state
    window.addEventListener('scroll', onScroll);
  }

  // Init on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    sidebarSetup();
    seedSkills();
    setupNavOnScroll();
  });

})();
