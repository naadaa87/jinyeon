// 진연 JINYEON — 홈페이지 인터랙션

(function () {
  // 스크롤 시 헤더 스타일
  var header = document.getElementById('header');
  var onScroll = function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 모바일 메뉴
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // 스크롤 등장 애니메이션
  var revealTargets = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('visible'); });
  }

  // FAQ 아코디언은 한 번에 하나만 열리도록
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.parentElement === item.parentElement) {
          other.open = false;
        }
      });
    });
  });

  // 다른 페이지에서 넘어온 앵커는 고정 헤더 높이만큼 내려서 보정
  var adjustAnchor = function () {
    if (!location.hash) return;
    var target = document.querySelector(location.hash);
    if (!target) return;
    window.setTimeout(function () {
      var top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: top, behavior: 'auto' });
    }, 60);
  };
  window.addEventListener('load', adjustAnchor);

  // 신청 폼 · 카카오 채널 링크가 아직 연결되지 않은 경우 안내
  document.querySelectorAll('[data-placeholder]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (el.getAttribute('href') === '#') {
        e.preventDefault();
        alert('신청 링크는 오픈 준비 중입니다. 잠시만 기다려 주세요.');
      }
    });
  });
})();
