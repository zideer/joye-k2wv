export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园中班寒假，10 篇小日记：初一的红包、妈妈柜台前的年、结冰的湖、第一场雪、杜一菲的画本、爷爷铺开的红纸、灯会里的小鱼灯、元宵的汤圆，还有开学前去看一眼幼儿园。',
  semester: '幼儿园中班寒假',
  semesterCode: 'K2-WV',
  kindergarten: '星光国际幼儿园',
  className: '中一班',
  storyCount: 10,
  chapterCount: 2,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k2wv',
  repoName: 'joye-k2wv',
  ageRange: '4—5 岁 · 亲子共读',
  theme: '冬天很冷，年味很暖。',
  motto: '放假啦，可中一班还住在我心里。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

const published = {
  'K1-S1': 35,
  'K1-WV': 10,
  'K1-S2': 35,
  'K2-S1': 35,
  'K2-WV': 10,
  'K2-S2': 35
};

const semesterItem = (stage, grade, half) => {
  const code = `${grade}-${half}`;
  const done = code in published;
  return {
    code,
    stage,
    grade: chineseNames[grade],
    semester: `${chineseNames[grade]}${half === 'S1' ? '上' : '下'}学期`,
    status: done ? 'done' : 'planned',
    stories: done ? published[code] : null,
    note: done ? '已发布' : '规划中'
  };
};

const vacationItem = (stage, grade) => {
  const code = `${grade}-WV`;
  const done = code in published;
  return {
    code,
    stage,
    grade: chineseNames[grade],
    semester: `${chineseNames[grade]}寒假`,
    status: done ? 'done' : 'planned',
    stories: done ? published[code] : null,
    note: done ? (code === 'K2-WV' ? '当前册' : '已发布') : '规划中'
  };
};

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) => {
    const terms = [semesterItem(stage, grade, 'S1')];
    if (stage === '幼儿园') terms.push(vacationItem(stage, grade));
    terms.push(semesterItem(stage, grade, 'S2'));
    return terms;
  })
);
