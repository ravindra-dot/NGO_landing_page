document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll(".counter");
  const speed = 150;
  const loopDelay = 10000;

  const animateCounter = (counter) => {
    if (counter.dataset.animating === "true") return;

    counter.dataset.animating = "true";
    counter.innerText = "0";

    const target = Number(counter.dataset.target);

    const update = () => {
      const current = Number(counter.innerText.replace(/\D/g, ""));
      const increment = Math.ceil(target / speed);
      const nextValue = Math.min(current + increment, target);

      counter.innerText = nextValue;

      if (nextValue < target) {
        setTimeout(update, 20);
      } else {
        counter.innerText = target + "+";
        counter.dataset.animating = "false";
      }
    };

    update();
  };

  const startLoop = (counter) => {
    animateCounter(counter);
    counter._loop = setInterval(() => {
      animateCounter(counter);
    }, loopDelay);
  };

  const stopLoop = (counter) => {
    clearInterval(counter._loop);
    counter._loop = null;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const counter = entry.target;

        if (entry.isIntersecting) {
          if (!counter._loop) startLoop(counter);
        } else {
          stopLoop(counter);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
});





// videos in carousel control
document.addEventListener('DOMContentLoaded', function () {
  const carouselEl = document.getElementById('testimonySlider');
  if (!carouselEl) return;
  const bsCarousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, { interval: 5000, ride: false });
  const iframes = Array.from(carouselEl.querySelectorAll('iframe'));

  iframes.forEach((iframe, i) => {
    if (!iframe.id) iframe.id = 'yt-player-' + i;
    try {
      const url = new URL(iframe.src);
      if (!url.searchParams.has('enablejsapi') || url.searchParams.get('enablejsapi') !== '1') {
        url.searchParams.set('enablejsapi', '1');
        iframe.src = url.toString();
      }
    } catch (e) {
      let src = iframe.getAttribute('src') || '';
      if (!/enablejsapi=1/.test(src)) {
        src += (src.includes('?') ? '&' : '?') + 'enablejsapi=1';
        iframe.src = src;
      }
    }
  });

  // Load YouTube IFrame API if not already loaded
  if (!window.YT || !window.YT.Player) {
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }
  // Keep players
  const players = {};
  // Helper: pause all players
  function pauseAllPlayers() {
    Object.values(players).forEach(p => {
      try { if (p && typeof p.pauseVideo === 'function') p.pauseVideo(); } catch (e) {}
    });
  }
  carouselEl.addEventListener('slide.bs.carousel', function () {
    pauseAllPlayers();
  });

  // When YouTube API is ready, create players
  window.onYouTubeIframeAPIReady = function () {
    iframes.forEach(iframe => {
      const id = iframe.id;
      // guard: don't recreate existing player
      if (players[id]) return;

      players[id] = new YT.Player(id, {
        events: {
          onStateChange: function (event) {
            const state = event.data;
            if (state === YT.PlayerState.PLAYING) {
              try { bsCarousel.pause(); } catch (e) {}
            } else if (state === YT.PlayerState.PAUSED || state === YT.PlayerState.ENDED) {
              try { bsCarousel.cycle(); } catch (e) {}
            }
          }
        }
      });
    });
  };
  if (window.YT && window.YT.Player) {
    setTimeout(() => {
      if (typeof window.onYouTubeIframeAPIReady === 'function') window.onYouTubeIframeAPIReady();
    }, 100);
  }
});
