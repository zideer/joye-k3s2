import { chapters } from '../data/chapters.js';
import { friends, grownups } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const friendById = (id) => friends.find((friend) => friend.id === id);
const grownupById = (id) => grownups.find((person) => person.id === id);
const placeholder = 'images/placeholder.svg';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 大一班</p>
      <h1 class="hero__title">珍珠和奶茶，<br /><span class="hero__name">数到毕业。</span></h1>
      <p class="hero__subtitle">这个学期，家里来了两只小兔子：米白色的叫珍珠，奶茶色的叫奶茶。教室门口贴了一张倒计时，一天划掉一格；我们参观小学，学写自己的名字，跑完了在幼儿园的最后一棒，然后在毕业典礼上一起唱《凤凰花开的路口》。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从开学那天读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>35</strong><span>篇成长日记</span></div>
        <div><strong>5</strong><span>个故事章节</span></div>
        <div><strong>6</strong><span>位大一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="初春的幼儿园门口，佳宜背着姜黄色书包走上台阶，三楼的走廊上米老师向她招手，门口的玉兰刚抽出花苞" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 大班下学期</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('heart')} 珍珠和奶茶来了</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“凤凰花开的时候，我们慢慢说再见。”</p>
        <span>—— 于佳宜，5 岁 7 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个学期</p>
    <h2>从“珍珠和奶茶”，到“毕业那天”</h2>
    <p class="semester-intro__lead">3 月 2 日到 7 月 9 日。开学时，教室门口贴着一张写满格子的纸；毕业那天，那张纸上的格子已经全被划掉了。中间隔着的，是 35 个普通又不太普通的日子——两只兔子、一场春游、一次毕业典礼，还有一首歌。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>3 月 — 7 月</p></div>
      <div><span>年龄</span><p>5 岁 7 个月 → 5 岁 11 个月</p></div>
      <div><span>家里的变化</span><p>珍珠和奶茶来了 · 我长大了一点点</p></div>
      <div><span>大事件</span><p>参观小学 · 最后一次运动会 · 毕业典礼</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个开始学告别的女孩，先学会了照顾</h2>
        <p>她给两只兔子换水添草，记得哪一只怕声音；她在合唱的时候把自己的声音放轻，好听清别人的；她在毕业那天哭了两回，第二回是笑着哭的。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>会做的事</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const rabbitFeature = () => `
  <section class="section special-feature" id="rabbits">
    <div class="special-feature__banner">
      <img src="${asset('images/scenes/rabbits-sun.webp')}" alt="客厅的木地板上，一只米白色和一只奶茶色的小侏儒兔并排吃草，阳光从窗帘缝里落到它们的背上" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('heart')} 第一章 · 第 01—07 篇</span>
        <h2>珍珠和奶茶：两只新年礼物</h2>
        <p>妈妈买回两只侏儒兔当佳宜的新年礼物。一只米白色，一只奶茶色，佳宜把它们连在一起叫“珍珠奶茶”。它们胆小，怕响动，会在夜里轻轻跺脚；可是第七天，它们从手心里叼走了第一根草。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里多了两个小生命</p>
        <h3>它不说话，可它把耳朵转过来听你</h3>
        <p>珍珠最先肯吃佳宜手里的草。奶茶最先学会站起来。豆豆在笼子外面守了三天，尾巴一下也没摇——它拿不准，这两个会跳的小东西，是朋友还是别的什么。佳宜给它们换水、添草、数便便，也在珍珠生病的那一晚，第一次知道什么叫“担心得睡不着”。</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/rabbits">走进珍珠奶茶的小窝 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/2">先读第 02 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[2, 3, 6, 20, 24, 34]
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map(
            (story) => `<li>
              <a href="#/stories/${story.id}">
                <span>${String(story.id).padStart(2, '0')}</span>
                <strong>${escapeHTML(story.title)}</strong>
                <small>${escapeHTML(story.summary.slice(0, 26))}…</small>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </div>
    <p class="special-safety">${icon('leaf')} 抱兔子要托住后腿，不能抓耳朵；兔子吃专门的干草和兔粮，不吃人吃的零食；笼子要放在通风、不被太阳直晒的地方，夜里不吵闹。</p>
  </section>
`;

const familyMember = (person) => `
  <a class="family-card" href="#/characters#${person.id}" style="--family-color:${person.color};--family-soft:${person.soft}">
    <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    <div>
      <span>${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description.split('。')[0])}。</p>
    </div>
  </a>
`;

const familySection = () => {
  const mom = grownupById('mom');
  return `
    <section class="section family-feature" id="family">
      <div class="family-feature__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家</p>
          <h2>妈妈抱回两只兔子，爸爸陪我练最后一棒</h2>
          <p>妈妈还在万达商场的坚果柜台后面，围裙口袋里装着佳宜画的兔子。爸爸陪她在小区里练交接棒，把动作拆成三步。奶奶在清明包青团，在立夏称体重；爷爷在阳台上种向日葵，说毕业那天要是还没开花，就把花盆搬到幼儿园门口去。</p>
          <a class="text-link" href="#/stories/19">读《母亲节：画在围裙口袋里的画》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(mom.image)}" alt="${escapeHTML(mom.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 妈妈 · 琦王花生的坚果柜台</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
    </section>
  `;
};

const teacherSection = () => {
  const mi = grownupById('teacher-mi');
  const natasha = grownupById('teacher-natasha');
  return `
    <section class="section teacher-feature duo-feature" id="teachers">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
        <h2>米老师还在，娜塔莎老师也在</h2>
        <p>米老师在钢琴上弹了那首歌，说“最后一次要像第一次一样认真”。娜塔莎老师把 rabbit 念得像“拉比特”，毕业那天她把“凤凰花”唱成了“凤凰发”。</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">大一班班主任</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/characters#teacher-mi">看看米老师 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">外教老师</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/stories/4">读《春雨：墙上的蜗牛》 ${icon('arrowRight')}</a>
          </div>
        </article>
      </div>
    </section>
  `;
};

const classmateIds = ['liwenyun', 'fangjiatong', 'du-yifei', 'yangyilu', 'zhangshenpu'];

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const classmatesSection = () => `
  <section class="section characters-preview" id="classmates">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的同学们</p>
        <h2>五个人，五种道别的方式</h2>
        <p>有人把旋律记在心里，有人一格一格划掉倒计时，有人把两只兔子画了十七页，有人在毕业典礼上哭得最早也唱到了最后一句。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 这个学期，于家还住进了两位新成员：两只侏儒兔，珍珠和奶茶。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>大班下学期，分成五段小路</h2>
      <p>从两只兔子进门，到毕业那天的歌声。每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const featuredIds = [2, 10, 32];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>35 篇小日记</p>
        <h2>从开学那句“还有一百一十七天”，到毕业那天的最后一首歌</h2>
        <p>两只兔子、一张倒计时、一趟春游、一场毕业典礼。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="35 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从“倒计时开始”读起</strong>
        <p>可以顺着读，也可以随手翻开一页。读过的故事会被悄悄记住。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>编辑挑出的三篇</h3>
        <span>分别关于两只兔子、一次参观，和一场毕业典礼</span>
      </div>
      <div class="story-grid story-grid--three">
        ${featuredIds.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  const cover = story.cover?.src ? asset(story.cover.src) : asset(placeholder);
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${cover}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const graduationFeature = () => `
  <section class="section mall-feature" id="graduation">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的两件大事</p>
      <h2>一张写满格子的纸，和一首唱了三十五天歌</h2>
      <p>倒计时让每一天都有了形状。毕业歌让三十五个人的声音，第一次合成一个声音。</p>
    </div>
    <div class="mall-feature__grid">
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/countdown.webp')}" alt="教室门边的墙上贴着一张手画的倒计时表，一格一格写着日期，前几格已经被划掉" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('clock')} 毕业倒计时</span>
          <h3>还有一百一十七天</h3>
          <p>开学那天，米老师在门边贴了一张纸，上面写着一百一十七个格子。一天划掉一格，谁都可以划，但一天只能划一格。方嘉桐数了三遍，确认一格也没多；划到最后几格时，全班都不太舍得下手。</p>
          <a class="text-link" href="#/stories/1">读《开学第一天，倒计时开始》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/graduation-stage.webp')}" alt="毕业典礼的舞台上，孩子们穿着白衬衫站成三排唱歌，台下的大人举起手机，有人抬手擦眼睛" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('star')} 凤凰花开的路口</span>
          <h3>唱到第二段，台下有人哭了</h3>
          <p>这首歌里的凤凰花开在南方的六月。我们这里没有凤凰木，米老师说没关系——心里有花的人，唱到哪一句都能看见它。排练了一个月，三十五个人的声音从散到齐，从齐到软。</p>
          <a class="text-link" href="#/stories/32">读《毕业典礼：凤凰花开的路口》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
    <div class="mall-feature__note">
      <span>${icon('leaf')} 两件小事里的大道理</span>
      <p>倒计时教我们：日子是可以数清的，所以要好好过。毕业歌教我们：一个人的声音很好听，很多人的声音在一起，会让人想哭。</p>
    </div>
  </section>
`;

const grandpaFeature = () => {
  const grandpa = grownupById('grandpa');
  return `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset('images/scenes/grandpa-sunflower.webp')}" alt="春天傍晚的阳台，爷爷蹲在花盆前松土，向日葵的小苗刚冒出两片叶子，佳宜在旁边举着小水壶" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的向日葵</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的春天</p>
          <h2>“种下去的东西，都会替你记得时间”</h2>
          <p>谷雨那天，爷爷在阳台上种下三颗向日葵种子。他说，向日葵是最诚实的植物：太阳走到哪儿，它就把脸转到哪儿。佳宜每天早上上学前看一次，放学后看一次，把“今天高了多少”记在一个小本子上——本子是爷爷的，字是歪的，画是歪的。</p>
          <p>小满那天，爷爷带她去看麦子，说“小满就是差一点点，差一点点也很好”。${escapeHTML(grandpa.description.split('。')[1] ?? '')}。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>旧鸭舌帽 · 绿色小马扎 · 一个记天气的本子</p></div>
            <div><span>我们的约定</span><p>向日葵开花那天，搬到幼儿园门口去</p></div>
          </div>
          <a class="text-link" href="#/chapters/3">走进第 3 章 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 种花要用小铲子，也要有大人在旁边；土里有小虫子和碎玻璃，摸完土一定要洗手；花盆放在栏杆里面，不放在窗台上。</p>
    </section>
  `;
};

const cultureFeature = () => {
  const items = [
    {
      image: 'images/scenes/qingtuan.webp',
      alt: '清明前的厨房，奶奶在案板上揉青绿色的糯米面团，佳宜踮着脚往面团里加艾草汁',
      kicker: '清明',
      title: '绿要一点一点加',
      text: '奶奶说，艾草汁加急了就深了，深了就苦。青团要的是清香，不是苦味。',
      href: '#/stories/12'
    },
    {
      image: 'images/scenes/lixia.webp',
      alt: '立夏午后的小院，奶奶提着一杆老秤，佳宜坐在秤钩下挂着的竹篮里，脚离地一点',
      kicker: '立夏',
      title: '称一称我有多重',
      text: '四十二斤。奶奶说，立夏称一称，一夏天不瘦。后来我们斗蛋，我的蛋又破了。',
      href: '#/stories/18'
    },
    {
      image: 'images/scenes/duanwu.webp',
      alt: '端午的厨房，奶奶在包粽子，桌上摆着泡好的糯米、红枣和青绿的粽叶，两只小兔子在笼子里好奇地看',
      kicker: '端午',
      title: '两只兔子闻艾草',
      text: '奶茶把鼻子凑到艾草上，打了个很小的喷嚏；珍珠往后一退，撞到了笼子。',
      href: '#/stories/26'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
          <h2>一团青绿，一杆老秤，一束艾草</h2>
          <p>这个春天，节日不是日历上的两个字。它们是手上的动作，是鼻子里的味道，是奶奶说的那些老话。</p>
        </div>
        <a class="text-link" href="#/culture">打开传统文化专题 ${icon('arrowRight')}</a>
      </div>
      <div class="culture-grid">
        ${items
          .map(
            (item) => `<a class="culture-card" href="${item.href}">
              <figure><img src="${asset(item.image)}" alt="${escapeHTML(item.alt)}" width="1024" height="768" loading="lazy" /></figure>
              <div>
                <span>${item.kicker}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </a>`
          )
          .join('')}
      </div>
      <p class="special-safety">${icon('sun')} 艾草、老秤、粽叶和热锅都由大人来用。小朋友可以帮着剥豆子、折粽叶、洗手，但不碰刀、不碰开水。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2026-03-02', title: '开学第一天，倒计时开始', text: '门边多了一张纸，上面写着一百一十七个格子。', href: '#/stories/1' },
    { date: '2026-03-04', title: '珍珠和奶茶', text: '一只米白，一只奶茶色，连起来就是珍珠奶茶。', href: '#/stories/2' },
    { date: '2026-03-20', title: '春分：白天和黑夜握手', text: '鸡蛋立住了，影子是四十六厘米。', href: '#/stories/9' },
    { date: '2026-03-26', title: '参观小学', text: '操场大得像一片海，铃声一响，所有门都开了。', href: '#/stories/10' },
    { date: '2026-04-05', title: '清明：青团、风筝和一场小雨', text: '爷爷说，清明总要下雨，替人把想念洗一洗。', href: '#/stories/12' },
    { date: '2026-04-30', title: '运动会：我跑最后一棒', text: '张申浦在跑道里面陪着我跑完了最后五十米。', href: '#/stories/17' },
    { date: '2026-05-26', title: '第一次听见那首歌', text: '米老师说，凤凰花开在南方的六月。', href: '#/stories/22' },
    { date: '2026-06-26', title: '夜宿幼儿园', text: '走廊的灯只开了一半，我们数到了十九颗星星。', href: '#/stories/31' },
    { date: '2026-06-27', title: '毕业典礼：凤凰花开的路口', text: '唱到第二段，台下有人开始抹眼泪。', href: '#/stories/32' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的时间线</p>
        <h2>从“倒计时开始”，到“毕业那天”</h2>
        <p>一个五岁多的小孩，走过一个春天，和一个开始变得很热的夏天。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#4F8B80' : index > 5 ? '#8B74A8' : '#B08258'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会舍不得一张旧贴纸，会在合唱时不敢出声，会在毕业那天哭完又笑；妈妈会为一只兔子半夜打车，米老师会在台下一直不抬手擦眼睛。故事不急着讲道理，只把一个五岁多的小孩的日子认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、大一班、于佳宜和她的朋友们，以及这 35 个故事，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从一个小小孩的小事出发</h3>
        <p>兔子把草叼走、倒计时被划掉一格、合唱时听见旁边的人换了一口气。成长很少惊天动地，它更多藏在一个下午、一句“我会想你的”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>每篇后面有“写作小课堂”</h3>
        <p>每篇故事的感想之后，都有一栏写作技巧：用了哪种修辞，句子好在哪里。孩子可以照着例子，写自己的小动物、自己的毕业歌。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-S2（中班下学期）、K3-S1（大班上学期）和 K3-S2（大班下学期）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${joyeIntro()}
        ${rabbitFeature()}
        ${familySection()}
        ${teacherSection()}
        ${classmatesSection()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${graduationFeature()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
      </div>
    </div>
  `
};
