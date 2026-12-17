export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园大班下学期，35 篇成长日记：新年礼物是两只侏儒兔珍珠和奶茶，教室墙上多了一张毕业倒计时，参观小学、写自己的名字、最后一次运动会，还有清明、端午、夏至和毕业典礼上那首《凤凰花开的路口》。',
  semester: '幼儿园大班下学期',
  semesterCode: 'K3-S2',
  kindergarten: '星光国际幼儿园',
  className: '大一班',
  storyCount: 35,
  chapterCount: 5,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k3s2',
  repoName: 'joye-k3s2',
  ageRange: '5—6 岁 · 亲子共读',
  theme: '凤凰花开的时候，我们慢慢说再见。',
  motto: '珍珠和奶茶，数到毕业那天。'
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

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) =>
    ['S1', 'S2'].map((half, halfIndex) => {
      const code = `${grade}-${half}`;
      const done = ['K1-S1', 'K1-S2', 'K2-S1', 'K2-S2', 'K3-S1', 'K3-S2'].includes(code);
      const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
      return {
        code,
        stage,
        grade: chineseNames[grade],
        semester: name,
        status: done ? 'done' : 'planned',
        stories: done ? 35 : null,
        note: done ? '已发布' : '规划中'
      };
    })
  )
);
