import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const stops = [
  {
    id: 'name',
    kicker: '第一站 · 名字',
    title: '一只米白，一只奶茶色',
    image: 'images/scenes/rabbits-name.webp',
    alt: '客厅的地板上，两只小侏儒兔并排蹲着，一只米白，一只奶茶色，鼻尖对着同一个草篮',
    paragraphs: [
      '妈妈说，新年礼物已经在路上了。她说这话的时候，眼睛里有那种忍住笑的光，像藏着一个很大的秘密。',
      '两天以后，纸箱放在客厅的地板上。箱盖掀开，先是两只竖起来的短耳朵，然后是两个小鼻子，一动一动地闻。一只米白色，毛像冬天晒过的一小团棉花；一只奶茶色，鼻尖和耳朵尖的颜色深一点，像有人用浓一点的茶汤在它的鼻子上点了一下。',
      '佳宜蹲下去，看了很久，说：“那它们连起来，就是珍珠奶茶。”于是名字就这么定了：米白的叫珍珠，奶茶色的叫奶茶。'
    ]
  },
  {
    id: 'night',
    kicker: '第二站 · 第一夜',
    title: '夜里，笼子里有轻轻的一声“咚咚”',
    image: 'images/scenes/rabbits-night.webp',
    alt: '夜里，客厅角落的笼子里，两只小兔子缩在一起，月光落在笼子上，一只小狗趴在不远处看着它们',
    paragraphs: [
      '第一夜，珍珠和奶茶谁都不肯从窝里出来。它们缩在角落，把身子压得很低，只有鼻子在动。',
      '半夜，佳宜听见笼子里有轻轻的一声“咚咚”。她悄悄爬起来看，是珍珠用后脚在地上跺了一下。妈妈说，兔子害怕的时候会跺脚，那是它们的“悄悄话”：这里有点不对劲。',
      '于是全家人开始学着放轻手脚。看电视的时候把声音调小，走路的时候绕开那一边，连豆豆都被抱到了另一个房间——它趴在门缝边看了一整夜，尾巴一下也没摇。'
    ]
  },
  {
    id: 'day',
    kicker: '第三站 · 一天',
    title: '它的一天，比我的长一点，也慢一点',
    image: 'images/scenes/rabbits-day.webp',
    alt: '清晨的客厅，窗帘半开，一只米白小兔子用后脚站起来，前爪搭在笼门上张望，草篮里还剩半把干草',
    paragraphs: [
      '珍珠的一天从早上六点开始。它先在笼子里跑两圈，然后低头吃草，一根一根，吃得很认真，像有一件重要的作业。',
      '上午它会把自己铺平，摊成一小片；中午钻进小木屋里，只露出一只后脚；傍晚是它最精神的时候，会在客厅的垫子上跳一下——不是跑，是跳起来，四条腿离地，身体扭一扭，像被谁从下面轻轻托了一下。',
      '奶茶的一天从“检查”开始。它要把笼子的每一根栏杆都闻一遍，把草篮翻一翻，把纸盒的边缘啃一啃。佳宜的画画本被它啃掉过一个角，佳宜心疼了一会儿，又把那个角剪成了一个圆圆的花边。'
    ]
  },
  {
    id: 'hand',
    kicker: '第四站 · 手心',
    title: '第七天，它从我手里叼走了第一根草',
    image: 'images/scenes/rabbits-hand.webp',
    alt: '佳宜跪坐在地板上，手心放着一根干草，一只米白小兔子探头把草叼走，胡须几乎碰到她的手',
    paragraphs: [
      '前六天，只要佳宜把手伸进笼子，珍珠就往后退。',
      '第七天，佳宜把手掌摊平，把一根提摩西草放在掌心里，不动，也不说话。她数到二十三的时候，珍珠走过来，胡须先碰到她的手，痒得她想笑，她没有笑出来。然后草被叼走了。',
      '那一下很轻。轻得像有人用指尖，在她的手心上写了一笔。',
      '从那天起，佳宜知道了一件事：信任不是一次给的，是一天一点，慢慢地给。'
    ]
  },
  {
    id: 'sick',
    kicker: '第五站 · 担心',
    title: '它不吃东西的那一晚',
    image: 'images/scenes/rabbits-sick.webp',
    alt: '深夜的客厅，妈妈抱着一个纸箱准备出门，佳宜穿着睡衣站在门口，一只小兔子缩在纸箱里的毛巾上',
    paragraphs: [
      '五月的一个晚上，珍珠忽然不动了。它把身子团成一个球，缩在角落里，草放在它面前，它连闻都不闻。',
      '佳宜把草递到它嘴边，它把脸转开了。她的手开始发抖。妈妈说，兔子不吃东西是很要紧的事，要马上去看医生。',
      '那一夜，妈妈抱着纸箱出门，佳宜站在门口，穿着睡衣，看了很久。楼道的声控灯灭了又亮，亮了又灭。',
      '第二天早上，珍珠回来了。它还是不爱动，可是它吃了一口草。妈妈蹲下来说：“它没事了。以后记住，喜欢一样东西，是要为它担心的。”'
    ]
  }
];

const stopSection = (stop, index) => `
  <article class="stop" id="${stop.id}">
    <div class="stop__marker" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></div>
    <figure class="stop__image">
      <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1536" height="1024" loading="lazy" />
    </figure>
    <div class="stop__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${stop.kicker}</p>
      <h2>${stop.title}</h2>
      ${stop.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
    </div>
  </article>
`;

const profile = [
  { label: '名字', value: '珍珠 · 奶茶', note: '一只米白，一只奶茶色，连起来就是“珍珠奶茶”' },
  { label: '品种', value: '侏儒兔', note: '耳朵短而圆，身子只有一只成人的手掌那么长' },
  { label: '到家', value: '2 月 19 日', note: '妈妈说，这是佳宜的新年礼物' },
  { label: '喜欢', value: '提摩西草、纸盒、躲进小木屋', note: '还有傍晚在垫子上跳起来的那一下' },
  { label: '害怕', value: '大声、突然的手、陌生的味道', note: '害怕的时候会用后脚轻轻跺地' },
  { label: '学会的事', value: '从手心叼走草、听见名字转耳朵', note: '学了七天，一次比一次靠近' }
];

const profileList = () =>
  profile
    .map(
      (item) => `
      <li class="pet-note__item">
        <span class="pet-note__label">${escapeHTML(item.label)}</span>
        <strong>${escapeHTML(item.value)}</strong>
        <span class="pet-note__note">${escapeHTML(item.note)}</span>
      </li>`
    )
    .join('');

const relatedStories = () => {
  const ids = [2, 3, 6, 20, 24, 34];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>珍珠和奶茶出场的故事</p>
          <h2>六个日子，两只小兔子</h2>
        </div>
        <a class="text-link" href="#/stories?category=pets">按“珍珠奶茶与动物”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map((story) => storyCard(story))
          .join('')}
      </div>
    </section>
  `;
};

export const rabbitsPage = {
  title: '珍珠奶茶的小窝',
  description:
    '珍珠和奶茶是于佳宜的新年礼物：两只侏儒兔，一只米白，一只奶茶色。这里记着它们到家的第一夜、从手心叼走第一根草的那天，和珍珠不吃东西的那个晚上。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>珍珠奶茶的小窝 · 第 02—34 篇</p>
            <h1>它们叫珍珠和奶茶，<br />是我的新年礼物</h1>
            <p class="special-hero__lead">妈妈买回两只侏儒兔，一只米白，一只奶茶色，连在一起就是“珍珠奶茶”。它们只有一只手掌那么长，耳朵短而圆，害怕的时候会用后脚轻轻跺地。这个春天，佳宜学会了换水、添草、放轻脚步，也学会了为一个很小的生命担心。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2 月 19 日到家</span>
              <span>${icon('book')} 侏儒兔 · 两只</span>
              <span>${icon('heart')} 于家的小成员</span>
            </div>
            <a class="button button--primary" href="#/stories/2">从它们来的那天读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/scenes/rabbits-sun.webp')}" alt="客厅地板上两只小侏儒兔正在吃草，一只米白，一只奶茶色，阳光落在它们的背上" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('heart')} 珍珠和奶茶 · 两只小侏儒兔</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">一只兔子不会说话。它用耳朵转的方向、用鼻子的抽动、用后脚轻轻一跺，告诉你它在想什么。</p>
          <p>这个专题把它们这一个春天的事收在一起：名字的来历、到家的第一夜、一天的时刻、第一次从手心叼走草，还有一个让佳宜整夜没睡好的晚上。</p>
        </section>

        <div class="stop-list">
          ${stops.map((stop, index) => stopSection(stop, index)).join('')}
        </div>

        <section class="reunion-note">
          <div class="reunion-note__head">
            <span class="reunion-note__icon">${icon('heart')}</span>
            <div>
              <p class="eyebrow"><span class="eyebrow__line"></span>小档案</p>
              <h2>珍珠和奶茶的六件事</h2>
            </div>
          </div>
          <ul class="pet-note">
            ${profileList()}
          </ul>
          <div class="reunion-note__links">
            <a class="text-link" href="#/stories/20">读《珍珠生病了》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/3">读《兔子不吃胡萝卜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>和小兔子相处的小提醒</h2>
            <p>抱兔子要一只手托住胸口、一只手托住后腿，不能抓耳朵，也不能让它从高处跳下来；兔子吃专门的干草和兔粮，不吃人吃的饼干、巧克力和面包；它怕吵，靠近的时候先蹲下来、说话轻一点；兔子不吃东西、不排便，要马上告诉大人，让大人带去给医生看。这些都写进了故事里：奶茶啃过一页画画本，珍珠有过一个不吃东西的晚上。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
