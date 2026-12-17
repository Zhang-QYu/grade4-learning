window.ENGLISH_QUESTION_BANK = {
  '四年级上册': {
    'Unit 1 My classroom': [],
    'Unit 2 My schoolbag': [],
    'Unit 3 My friends': [],
    'Unit 4 My home': [],
    'Unit 5 Dinner is ready': [],
    'Unit 6 Meet my family!': []
  },
  '四年级下册': {
    'Unit 1 My school': [],
    'Unit 2 What time is it?': [],
    'Unit 3 Weather': [],
    'Unit 4 At the farm': [],
    'Unit 5 My clothes': [],
    'Unit 6 Shopping': []
  }
};

(function () {
  var DATA = window.ENGLISH_DATA;
  var BANK = window.ENGLISH_QUESTION_BANK;
  if (!DATA || !BANK) return;

  // 0 = 原题+新题全部随机；比如改成 10 表示每次随机抽 10 题
  var PICK_COUNT = 0;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  (DATA.semesters || []).forEach(function (sem, si) {
    var semBank = BANK[sem.name] || BANK[si + 1];
    if (!semBank) return;

    (sem.units || []).forEach(function (unit, ui) {
      var custom = semBank[unit.name] || semBank[ui + 1];
      if (!Array.isArray(custom) || custom.length === 0) return;

      if (!unit._originPractice) {
        unit._originPractice = Array.isArray(unit.practice) ? unit.practice.slice() : [];
      }

      var merged = unit._originPractice.concat(custom);
      var mixed = shuffle(merged);

      unit.practice = PICK_COUNT > 0 ? mixed.slice(0, PICK_COUNT) : mixed;
    });
  });
})();
