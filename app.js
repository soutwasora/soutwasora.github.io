// صفحة تحويل «تحدّي من مفضلتي»: تظهر فقط لو البرنامج مش متثبّت أو الرابط ما فتحهوش مباشرة.
(function () {
  var PKG = 'io.kodular.ibnmisr79.Sout_wa_Sora';
  var here = location.href;
  var params = new URLSearchParams(location.search);
  var isResult = location.pathname.indexOf('/r') === 0;
  var isQuote = location.pathname.indexOf('/e') === 0; // «رد بإفيه»

  // Google Play مع referrer: البرنامج يقرأه بعد التثبيت ويفتح التحدّي على طول
  var play = 'https://play.google.com/store/apps/details?id=' + PKG +
    '&referrer=' + encodeURIComponent('challenge=' + encodeURIComponent(here));

  var intent = 'intent://' + location.host + location.pathname + location.search +
    '#Intent;scheme=https;package=' + PKG +
    ';S.browser_fallback_url=' + encodeURIComponent(play) + ';end';

  function clean(s, max) {
    s = (s || '').replace(/[<>\/\\:@\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max) : s;
  }

  var titles = ['إفيهاتي المفضلة', 'إفيهات زمان', 'للفاهمين بس 😏', 'تحدّي الضحك', 'مين يعرف أكتر؟', 'إفيهات القعدة'];
  var heading = document.getElementById('heading');
  var sub = document.getElementById('sub');

  if (isQuote) {
    var from = clean(params.get('n'), 20) || 'صاحبك';
    if (params.get('k') === 'act') { // «تحدّي التمثيل»
      heading.textContent = from + ' بيتحداك تمثّل! 🎬';
      sub.textContent = 'اسمع الإفيه ومثّله أحسن منه 😏';
    } else if (params.get('a')) {
      heading.textContent = (clean(params.get('p'), 20) || 'صاحبك') + ' رد على ' + from + ' بإفيه! 😂';
      sub.textContent = 'اسمع الاتنين ورد إنت كمان.';
    } else {
      heading.textContent = from + ' بعتلك إفيه! 🎬';
    }
  } else if (isResult) {
    var p = clean(params.get('p'), 20) || 'صاحبك';
    heading.textContent = p + ' جاب ' + (parseInt(params.get('k'), 10) || 0) + '/' + (parseInt(params.get('q'), 10) || 0) + ' في تحدّيك 😎';
    sub.textContent = 'افتح الرابط من البرنامج علشان النتيجة تتسجّل في «تحدّياتي».';
  } else {
    var n = clean(params.get('n'), 20) || 'صاحبك';
    var count = (params.get('q') || '').split('.').filter(Boolean).length;
    var t = titles[parseInt(params.get('t'), 10) || 0] || titles[0];
    heading.textContent = n + ' بيتحدّاك في «' + t + '» 🎬';
    sub.textContent = count + ' إفيهات من اختياره. تقدر تعدّيه؟';
  }

  var open = document.getElementById('open');
  var get = document.getElementById('get');
  var isAndroid = /Android/i.test(navigator.userAgent);
  open.href = isAndroid ? intent : here;
  get.href = play;
  if (!isAndroid) {
    document.getElementById('note').textContent = 'البرنامج متاح على أندرويد بس حالياً.';
  }

  // لو داس «افتح» والصفحة لسه ظاهرة بعد ثانيتين، يبقى البرنامج مش متثبّت أو نسخته قديمة
  open.addEventListener('click', function () {
    setTimeout(function () {
      if (document.visibilityState === 'visible') {
        var help = document.getElementById('help');
        help.className = 'help alert';
        document.getElementById('note').textContent = 'شكل البرنامج مش عندك أو محتاج تحديث 👆';
        help.scrollIntoView({ behavior: 'smooth' });
      }
    }, 2500);
  });
})();
