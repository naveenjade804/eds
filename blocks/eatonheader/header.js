/**
 * Header block - EDS starter implementation inspired by the supplied screenshot.
 * Replace placeholder links and branding with your project values.
 */
export default function decorate(block) {
  block.innerHTML = `
    <div class="header-utility">
      <div class="header-location"><span aria-hidden="true">🌐</span> <strong>INDIA</strong> <a href="#location">Select your location</a></div>
      <form class="header-search" role="search" action="#search">
        <label class="header-search-label" for="header-search-input">Search parts, catalogs, specs and more</label>
        <input id="header-search-input" type="search" placeholder="Search parts, catalogs, specs and more" />
        <button type="submit" aria-label="Search">⌕</button>
      </form>
      <a class="header-signin" href="#signin"><span aria-hidden="true">♙</span> Sign in</a>
    </div>
    <div class="header-main">
      <a class="header-logo" href="/" aria-label="Eaton home"><span class="header-logo-word">EATON</span><span class="header-logo-tagline">Powering Businesses Worldwide</span></a>
      <button class="header-menu-toggle" type="button" aria-expanded="false" aria-label="Toggle navigation">☰</button>
      <nav class="header-nav" aria-label="Main navigation">
        <a href="#products">Products</a><a href="#services">Services</a><a href="#markets">Markets</a><a href="#support">Support</a><a href="#company">Company</a>
      </nav>
    </div>`;

  const toggle = block.querySelector('.header-menu-toggle');
  const nav = block.querySelector('.header-nav');
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });
}

