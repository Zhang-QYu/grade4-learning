window.MATH_QUESTION_BANK = {
  '四年级上册': {
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: []
  },
  '四年级下册': {
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: []
  }
};

(function () {
  var DATA = window.MATH_DATA;
  var BANK = window.MATH_QUESTION_BANK;
  if (!DATA || !BANK) return;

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
