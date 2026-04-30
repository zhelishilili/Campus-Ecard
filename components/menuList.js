// 前后共 10 天，保持和原图完全相同的字段顺序
const menuList = [
  // ===== 前 5 天 =====
  { date: '12月4日', dishes: [
    { name: '清炒菠菜',     total: 100, p:  5 },
    { name: '凉拌黄瓜',     total:  80, p:  2 },
    { name: '紫菜虾皮汤',   total:  20, p:  3 },
    { name: '香煎鸡胸',     total: 100, p: 23 },
    { name: '木耳炒鸡蛋',   total:  70, p: 12 },
    { name: '芹菜香干',     total:  50, p: 15 }
  ]},
  { date: '12月5日', dishes: [
    { name: '蒜蓉西兰花',   total: 100, p:  8 },
    { name: '番茄蛋花汤',   total:  20, p:  4 },
    { name: '苹果',         total: 180, p:  0 },
    { name: '清蒸鳕鱼',     total:  80, p: 20 },
    { name: '黑椒牛柳',     total:  75, p: 18 },
    { name: '韭菜炒豆干',   total:  60, p: 13 }
  ]},
  { date: '12月6日', dishes: [
    { name: '上汤娃娃菜',   total: 120, p:  6 },
    { name: '冬瓜海带汤',   total:  25, p:  3 },
    { name: '紫薯',         total: 100, p:  2 },
    { name: '咖喱鸡腿肉',   total: 110, p: 22 },
    { name: '虾仁滑蛋',     total:  65, p: 14 },
    { name: '干锅花菜',     total:  70, p:  5 }
  ]},
  { date: '12月7日', dishes: [
    { name: '清炒莴笋',     total: 100, p:  4 },
    { name: '丝瓜蛋汤',     total:  20, p:  3 },
    { name: '橙子',         total: 170, p:  1 },
    { name: '番茄牛腩',     total:  90, p: 19 },
    { name: '香菇炒肉',     total:  75, p: 16 },
    { name: '家常豆腐',     total:  60, p: 11 }
  ]},
  { date: '12月8日', dishes: [
    { name: '蚝油芥蓝',     total: 100, p:  7 },
    { name: '萝卜丝汤',     total:  20, p:  2 },
    { name: '梨',           total: 175, p:  1 },
    { name: '蒜香排骨',     total: 105, p: 21 },
    { name: '五彩巴沙鱼',   total:  70, p: 17 },
    { name: '干煸四季豆',   total:  65, p:  9 }
  ]},

  // ===== 原图 4 天（示例，可删）=====
  { date: '12月9日',  dishes: [ { name: '面筋小白菜', total: 100, p: 5 }, { name: '雪菜如意菜', total: 85, p: 15 }, { name: '西红柿蛋汤', total: 20, p: 10 }, { name: '红烧大排', total: 100, p: 18 }, { name: '绿笋炒蛋', total: 75, p: 35 }, { name: '青椒香干', total: 50, p: 25 } ]},
  { date: '12月10日', dishes: [ { name: '蚝油生菜', total: 100, p: 25 }, { name: '肉丝冬瓜汤', total: 20, p: 5 }, { name: '香蕉', total: 175, p: 0 }, { name: '蒜蓉基围虾', total: 70, p: 20 }, { name: '土豆牛肉粒', total: 75, p: 75 }, { name: '煸炒大青菜', total: 100, p: 8 } ]},
  { date: '12月11日', dishes: [ { name: '榨菜粉皮', total: 55, p: 5 }, { name: '紫菜蛋花汤', total: 10, p: 5 }, { name: '粗粮饭', total: 120, p: 8 }, { name: '糖醋排骨', total: 125, p: 20 }, { name: '栗米虾仁', total: 50, p: 55 }, { name: '红烧素鸡', total: 50, p: 25 } ]},
  { date: '12月12日', dishes: [ { name: '烂糊白菜', total: 125, p: 6 }, { name: '鸭血豆腐汤', total: 15, p: 10 }, { name: '红富士', total: 175, p: 1 }, { name: '蚝油鸡中翅', total: 100, p: 22 }, { name: '油豆腐窦肉', total: 25, p: 20 }, { name: '——', total: 0, p: 0 } ]},

  // ===== 后 5 天 =====
  { date: '12月13日', dishes: [
    { name: '清炒生菜',     total: 100, p:  5 },
    { name: '金针菇蛋汤',   total:  20, p:  4 },
    { name: '猕猴桃',       total: 100, p:  1 },
    { name: '黑椒鸡胸',     total: 100, p: 24 },
    { name: '番茄龙利鱼',   total:  80, p: 19 },
    { name: '蒜香豆角',     total:  60, p:  8 }
  ]},
  { date: '12月14日', dishes: [
    { name: '清炒油麦菜',   total: 100, p:  6 },
    { name: '紫菜豆腐汤',   total:  20, p:  5 },
    { name: '香蕉',         total: 175, p:  0 },
    { name: '香煎牛排',     total: 100, p: 25 },
    { name: '滑蛋虾仁',     total:  75, p: 18 },
    { name: '干锅土豆片',   total:  70, p:  7 }
  ]},
  { date: '12月15日', dishes: [
    { name: '上汤菠菜',     total: 100, p:  7 },
    { name: '冬瓜虾仁汤',   total:  25, p:  6 },
    { name: '苹果',         total: 180, p:  1 },
    { name: '红烧鸡腿',     total: 110, p: 23 },
    { name: '韭黄炒蛋',     total:  70, p: 14 },
    { name: '家常千张',     total:  55, p: 15 }
  ]},
  { date: '12月16日', dishes: [
    { name: '蚝油西兰花',   total: 100, p:  8 },
    { name: '丝瓜虾皮汤',   total:  20, p:  3 },
    { name: '橙子',         total: 170, p:  1 },
    { name: '清蒸鲈鱼',     total:  90, p: 21 },
    { name: '鸡丝炒蘑菇',   total:  75, p: 17 },
    { name: '干煸花菜',     total:  65, p:  6 }
  ]},
  { date: '12月17日', dishes: [
    { name: '清炒茼蒿',     total: 100, p:  6 },
    { name: '萝卜排骨汤',   total:  30, p:  8 },
    { name: '梨',           total: 175, p:  1 },
    { name: '香辣虾',       total:  80, p: 20 },
    { name: '木须肉',       total:  70, p: 15 },
    { name: '红烧茄子',     total:  60, p:  5 }
  ]}
];
export default menuList;