(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  function closeMenu() {
    nav.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menu.focus();
    }
  });
  matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  const heroVideo = document.getElementById('hero-video');
  const videoToggle = document.getElementById('hero-video-toggle');
  if (heroVideo && videoToggle) {
    const media = heroVideo.closest('.hero-media');
    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    let sourcesLoaded = false;
    let playbackAllowed = !motionPreference.matches;
    let userPaused = false;

    function updateVideoControl() {
      const playing = !heroVideo.paused && !heroVideo.ended;
      videoToggle.dataset.playing = String(playing);
      videoToggle.querySelector('span').textContent = playing ? 'Pause video' : 'Play video';
      videoToggle.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} background satellite animation`);
    }

    function useHeroPoster() {
      playbackAllowed = false;
      heroVideo.pause();
      media.classList.remove('has-video-frame');
      videoToggle.hidden = true;
    }

    async function playHeroVideo() {
      playbackAllowed = true;
      userPaused = false;
      heroVideo.muted = true;
      if (!sourcesLoaded) {
        heroVideo.querySelectorAll('source[data-src]').forEach(source => { source.src = source.dataset.src; });
        sourcesLoaded = true;
        heroVideo.load();
      }
      try {
        await heroVideo.play();
      } catch (error) {
        // Keep the poster and manual play control when autoplay is unavailable.
        if (heroVideo.error || error.name === 'NotSupportedError') useHeroPoster();
        else updateVideoControl();
      }
    }

    videoToggle.hidden = false;
    heroVideo.addEventListener('playing', () => {
      if (!playbackAllowed) {
        heroVideo.pause();
        return;
      }
      media.classList.add('has-video-frame');
      updateVideoControl();
    });
    heroVideo.addEventListener('pause', updateVideoControl);
    heroVideo.addEventListener('error', useHeroPoster);
    heroVideo.querySelectorAll('source').forEach(source => source.addEventListener('error', useHeroPoster));
    videoToggle.addEventListener('click', () => {
      if (heroVideo.paused) {
        playHeroVideo();
      } else {
        playbackAllowed = false;
        userPaused = true;
        heroVideo.pause();
      }
    });
    motionPreference.addEventListener('change', event => {
      if (event.matches) {
        playbackAllowed = false;
        heroVideo.pause();
        media.classList.remove('has-video-frame');
      } else if (!userPaused) {
        playHeroVideo();
      }
    });
    if (playbackAllowed) playHeroVideo();
  }

  const copy = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  let reset;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      copy.textContent = 'Email copied';
      status.textContent = 'Email address copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.email-address'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Email address selected. Use your device’s copy command.';
    }
    reset = setTimeout(() => { copy.textContent = 'Copy email'; status.textContent = ''; }, 5000);
  });

  let dialogTrigger;
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
    dialogTrigger = button;
    document.getElementById(button.dataset.open).showModal();
  }));
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const rect = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => dialogTrigger?.focus());
  });
})();
