window.CHINESE_QUESTION_BANK = {
  '四年级上册': {
    '第一单元 自然之美': [],
    '第二单元 阅读策略:学会提问': [],
    '第三单元 连续观察': [],
    '第四单元 神话故事': [],
    '第五单元 习作单元:把一件事写清楚': [],
    '第六单元 童年成长故事': [],
    '第七单元 家国情怀': [],
    '第八单元 历史人物故事': []
  },
  '四年级下册': {
    '第一单元 乡村生活': [],
    '第二单元 自然与科技': [],
    '第三单元 现代诗歌': [],
    '第四单元 动物朋友': [],
    '第五单元 习作单元:按游览顺序写景物': [],
    '第六单元 儿童成长': [],
    '第七单元 伟大品格': [],
    '第八单元 中外经典童话': []
  }
};

(function () {
  var DATA = window.CHINESE_DATA;
  var BANK = window.CHINESE_QUESTION_BANK;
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
