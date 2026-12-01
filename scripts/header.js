
export default function decorateHeader(block) {
  block.innerHTML = `
    <div class="eaton-header">

      <!-- Top utility bar -->
      <div class="eaton-utility">
        <div class="eaton-location">
          <span>🌐</span>
          <a href="#location">India | Select your location</a>
        </div>

        <a href="#signin" class="eaton-signin">
          Sign In / Register
        </a>
      </div>

      <!-- Main navigation -->
      <div class="eaton-navigation">

        <a href="/" class="eaton-logo">
          <span class="eaton-logo-text">EATON</span>
          <span class="eaton-tagline">
            We make what matters work*
          </span>
        </a>

        <button class="eaton-menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded="false">
          ☰
        </button>

        <nav class="eaton-nav-links">
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#markets">Markets</a>
          <a href="#support">Support</a>
          <a href="#company">Company</a>
        </nav>

        <button class="eaton-search-toggle"
          aria-label="Search">
          🔍
        </button>

      </div>
    </div>
  `;

  const menuButton = block.querySelector('.eaton-menu-toggle');
  const nav = block.querySelector('.eaton-nav-links');

  menuButton.addEventListener('click', () => {
    const isOpen =
      menuButton.getAttribute('aria-expanded') === 'true';

    menuButton.setAttribute(
      'aria-expanded',
      String(!isOpen)
    );

    nav.classList.toggle('is-open', !isOpen);
  });
}
