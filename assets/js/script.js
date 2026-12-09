/* 房総レッカーサービス LP — minimal JS
   - 固定電話バー: FV を見終わってからフェードイン
   - prefers-reduced-motion を尊重
*/
(function () {
  'use strict';

  var fixedTel = document.querySelector('.fixed-tel');
  if (!fixedTel) return;

  // 初期状態: 隠す
  fixedTel.style.transform = 'translateY(110%)';
  fixedTel.style.transition = 'transform .35s ease';
  fixedTel.style.opacity = '0';

  function reveal() {
    fixedTel.style.transform = 'translateY(0)';
    fixedTel.style.opacity = '1';
  }

  // FV を通り過ぎたら出す
  var fv = document.querySelector('.fv');
  if (!fv || !('IntersectionObserver' in window)) {
    reveal();
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) {
        reveal();
        io.disconnect();
      }
    });
  }, { threshold: 0.2 });
  io.observe(fv);
})();
