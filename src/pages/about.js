import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '星光国际幼儿园、于佳宜、米老师、李文允、方嘉桐、杜一菲、杨依鹿、张申浦、小狗豆豆、侏儒兔珍珠和奶茶、娜塔莎老师，以及这 35 个故事，都是为这个系列独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一只兔子从手心叼走一根草、倒计时被划掉一格、合唱时听见旁边的人换了一口气。故事不追求惊天动地的转折，而是把一天认真看完：一个五岁多的小孩，是怎么从“我不敢”走到“我再唱一遍”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会舍不得一张贴纸，会在兔子生病时手抖，会在毕业典礼上哭得说不出话，也会在第二天就惦记着暑假的冰棍。大人也不完美：妈妈会为一只兔子半夜打车，米老师会站在台下一直不抬手擦眼睛。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。每篇之后的“写作小课堂”，则把这一篇用过的写法拆开来，给孩子一支可以自己拿起来的笔。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const placeholder = 'images/placeholder.svg';

const sceneGallery = [
  { src: 'images/scenes/classroom.webp', label: '大一班的教室', note: '在三楼，窗台上摆着一排小植物，门边贴着一张画满格子的倒计时' },
  { src: 'images/scenes/rabbit-cage.webp', label: '珍珠奶茶的笼子', note: '客厅靠墙的角落，一只木屋、一个草篮，和一块被奶茶啃出花边的纸盒' },
  { src: 'images/scenes/playground.webp', label: '幼儿园的操场', note: '最后一次运动会的跑道、接力棒，和一条被风吹得鼓起来的横幅' },
  { src: 'images/scenes/graduate-wall.webp', label: '毕业墙', note: '一面贴满名字的墙，和方嘉桐画的那张“我们在一起的日子”表格' },
  { src: 'images/scenes/grandpa-balcony.webp', label: '爷爷的阳台', note: '三盆向日葵，一根小竹竿，和一本字写得歪歪的节气小本子' },
  { src: 'images/scenes/graduation-stage.webp', label: '毕业典礼的舞台', note: '三排站好的小朋友、一架钢琴、一束挂起来的花，和台下举得很高的手机' }
];

const faqs = [
  {
    q: '现在发布了哪些学期？',
    a: '这是一个计划跨越十八个学期的长期系列。目前完整创作、完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-S2（中班下学期）、K3-S1（大班上学期）与 K3-S2（大班下学期），各 35 篇。其余学期只做世界观与时间线规划，不会用大纲、占位故事或重复内容冒充已经完成的正文。'
  },
  {
    q: '插图是怎么画出来的？',
    a: '所有插图都是为本系列单独生成的原创画面：先按每个人物写出统一的外形设定，再按每一篇的画面说明逐张生成，风格保持温暖的水彩绘本感。人物、场景和道具尽量前后一致，画面里不出现任何文字、字母或水印。'
  },
  {
    q: '需要注册吗？会收集孩子的信息吗？',
    a: '不需要注册，也没有登录、后端或数据库。收藏、已读记录和字号偏好只保存在你自己的浏览器 localStorage 里，不会上传到任何服务器，也不会收集儿童个人信息。'
  },
  {
    q: '可以怎么读？',
    a: '可以按顺序从第 1 篇读到第 35 篇，也可以按章节、分类或关键词找。更适合亲子共读：读故事，聊两个问题，再一起看看篇末的写作小课堂，让孩子自己说说，他今天有没有也遇到类似的一小步。'
  },
  {
    q: '为什么佳宜说话这么简单？',
    a: '因为她才四岁多。这一册从五岁七个月写到五岁十一个月，故事刻意保留了小小孩的短句、重复和具体想法：她会说“心里空了一块”，不会说“我懂得了离别”。这不是偷懒，而是这个系列最重要的真实感。'
  },
  {
    q: '珍珠和奶茶是真的吗？',
    a: '它们是这个学期家里新来的两只侏儒兔：一只米白叫珍珠，一只奶茶色叫奶茶，连起来就是“珍珠奶茶”。它们到家的第一夜用后脚跺地，第七天才肯从佳宜手里叼草，奶茶啃坏过一页画画本，珍珠有过一个不吃东西的晚上。故事里它们做的每件事，都按一只小兔子的方式写。'
  },
  {
    q: '为什么毕业典礼要唱《凤凰花开的路口》？',
    a: '这是一首很多人都会唱的歌，写的是毕业和告别。故事里只用歌名和它带来的感受，不引用歌词；米老师还告诉孩子们，凤凰花开在南方的六月，苏州没有那种树，可是每个人心里都有一朵。这样写，是想让孩子知道：告别也可以是一件被认真准备、认真完成的事。'
  }
];

export const aboutPage = {
  title: '关于我们',
  description: '《佳宜时光》的创作手记：星光国际幼儿园的世界观、创作原则、K3-S2 目录、十八学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个刚学会告别的孩子，<br />走出了幼儿园的门。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童成长故事。第六册记录于佳宜在幼儿园大班下学期的 35 天：两只小兔子成了她的新年礼物，教室门口贴上了倒计时，她第一次走进小学的教学楼，最后一次在幼儿园的操场上跑接力，也在毕业典礼上和全班一起唱完了《凤凰花开的路口》。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} K3-S2 · 35 篇</span>
              <span>${icon('user')} 5—6 岁 · 亲子共读</span>
              <span>${icon('clover')} 星光国际幼儿园 · 大一班</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：摊开的图画本、蜡笔、一杯温水和窗台上的一盆小植物" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本翻开的书，一盒蜡笔，最后一个学期。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果幼儿园是一张小地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>星光国际幼儿园</h3>
              <p>一所普通的城市幼儿园。大班的教室在三楼，比小班时多爬两层楼梯；窗台上摆着一排小植物，门后贴着五条小约定，门边贴着一张倒计时。操场上有滑梯和沙池，美工区的桌子上总铺着旧报纸。这个学期，走廊的尽头多了一面毕业墙。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>大班下学期</h3>
              <p>故事从三月二日的开学第一天开始，到七月初的暑假前结束。开学时，门边那张纸上写着一百一十七个格子；接着是惊蛰、春分、清明、谷雨、立夏、六一、端午，最后是毕业照、夜宿幼儿园和毕业典礼。日期、天气和衣物尽量连续，上一件小事会在下一周留下痕迹。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>大一班的一天</h3>
              <p>早上问好、自由玩、吃点心、做手工、吃午饭、午睡、等放学。毕业前的最后一个学期，一天里多了几件事：划掉一格倒计时、练十分钟合唱、在毕业墙上写一个字。一天重复很多遍，可是每一遍里，都有一点点不一样的事情发生。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢学会照顾，也慢慢学会告别。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>三楼的教室、客厅角落的兔笼、操场上的跑道、走廊尽头的毕业墙、爷爷的阳台、毕业典礼的舞台。这些地方很普通，但一个四岁多小孩的最后半年，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>K3-S2 完整目录</p>
            <h2>35 篇，一次看完</h2>
            <p>五个章节，每章七个故事。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>十八个学期，六百三十个小故事</h2>
            <p>从幼儿园小班到小学六年级，每年上下两个学期。每一学期 35 篇，跟着佳宜和朋友们一起长大。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.status === 'done' ? '已发布 · 35 篇' : '规划中'}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 我们只在正文真正完成之后，才会标记一个学期为“已发布”。规划中的学期不会提前生成虚构正文。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>原创插图</h3>
              <p>站内不引用任何外部图片链接。35 篇故事封面、章节封面、首页主图、人物设定图与专题场景图都已配齐；每张图都写好了替代文字，方便读屏与加载失败时阅读。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/rabbits">走进珍珠奶茶的小窝 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/culture">看看传统文化专题 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在春天的树下微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              <p>佳宜，翻着这些日记，爸爸常常会停下来，想起你说话时轻轻皱起的眉头，想起你跑过来抱住我时头发上阳光的味道。有些日子真实地发生过，有些是从那些日子里长出来的想象。无论哪一种，都是你长大的痕迹。</p>
              <p>这个学期，你在毕业典礼上唱歌。爸爸坐在第三排，把手机举得很高，录了一段画得歪歪的视频。唱到第二段的时候，我看见你在台上找台下的人，找到妈妈的时候，你的下巴抖了一下，可是你没有停。佳宜，那天爸爸想告诉你的是：会哭的人也可以把歌唱完。</p>
              <p>爸爸看见过你蹲在兔笼前一动不动地等，看见过你把手掌摊平，让珍珠把草叼走；看见过你写“宜”字写到第四遍，还是把最后一横写歪，然后把纸翻过来重新写。很多瞬间你也许早就忘了，爸爸却一直记得。</p>
              <p>爸爸希望，日记里的那个你——会好奇，会心软，也会在舍不得的时候好好说再见——能一直住在你心里。你可以不勇敢，可以哭，可以慢一点，也可以在累了的时候回来。家不是要你考满分的地方，是你可以放心把眼泪和心事放下的地方。</p>
              <p>等你长大，再回头看这些日记，也许会觉得幼稚，也许会奇怪爸爸为什么记得这么清楚。没关系。爸爸只希望你能记得，曾经有一个人，那么认真地看见你、爱着你，认真到连你每一个普通的日子，都舍不得错过。</p>
              <p>爸爸会一直在你身后，做那个为你高兴、也随时等你回头的人。你慢慢长大，爸爸慢慢变老，但爱你这件事，不会变。</p>
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。人物图片与故事插图均为系列统一的原创 AI 生成画面，不使用任何已有出版物的插图或角色形象；书中提到的歌曲只作为情节中的歌名出现，不引用歌词。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
