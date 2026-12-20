// 카드 넘기기: inkle처럼 처음 화면에 보이는 카드는 위에서부터 차례로,
// 나머지는 스크롤해서 화면에 들어올 때 펼친다.
window.flipReady = true;
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  if (!cards.length) return;

  function open(card) { card.classList.add('done'); }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { cards.forEach(open); return; }

  function start() {
    var h = window.innerHeight;
    var rest = [];
    cards.forEach(function (card) {
      var top = card.getBoundingClientRect().top;
      if (top < h) {
        var p = Math.min(Math.max(top / h, 0), 1);
        setTimeout(function () { open(card); }, 120 + p * 600);
      } else {
        rest.push(card);
      }
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { open(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    rest.forEach(function (card) { io.observe(card); });
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
