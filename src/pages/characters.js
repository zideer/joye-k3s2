import { friends, grownups, pets, classRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const spotlight = {
  joye: null,
  liwenyun: { id: 22, label: '第 22 篇 · 第一次听见那首歌' },
  fangjiatong: { id: 26, label: '第 26 篇 · 毕业照：三十五个人' },
  'du-yifei': { id: 30, label: '第 30 篇 · 毕业墙上的名字' },
  yangyilu: { id: 20, label: '第 20 篇 · 珍珠生病了' },
  zhangshenpu: { id: 17, label: '第 17 篇 · 运动会：我跑最后一棒' }
};

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  const focus = spotlight[friend.id];
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ` : ''}${friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${focus ? `重点出场：${focus.label}` : '35 篇日记，都是她写的'}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const grownupCard = (person) => `
  <article class="grownup-card grownup-card--photo" style="--grownup-color:${person.color};--grownup-soft:${person.soft}">
    <figure class="grownup-card__photo">
      <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    </figure>
    <div class="grownup-card__body">
      <span class="grownup-card__role">${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description)}</p>
      <div class="grownup-card__likes">${person.likes.map((like) => `<span>${like}</span>`).join('')}</div>
    </div>
  </article>
`;

const petSection = () => {
  const zhenzhu = pets.find((pet) => pet.id === 'zhenzhu');
  const naicha = pets.find((pet) => pet.id === 'naicha');
  return `
    <section class="clover-rules teacher-spotlight" aria-labelledby="pet-title" id="pet" style="--clover-color:${zhenzhu.color};--clover-soft:${zhenzhu.soft}">
      <div class="clover-rules__visual">
        <img src="${asset(zhenzhu.image)}" alt="${escapeHTML(zhenzhu.alt)}" width="900" height="1200" loading="lazy" />
        <span class="clover-rules__stamp">${icon('heart')} 家里的新成员</span>
      </div>
      <div class="clover-rules__content">
        <p class="eyebrow"><span class="eyebrow__line"></span>两位四条腿的朋友</p>
        <h2 id="pet-title">珍珠和奶茶：两只手掌那么小的兔子</h2>
        <p class="clover-rules__note">${escapeHTML(zhenzhu.description)}</p>
        <p class="clover-rules__note">${escapeHTML(naicha.description)}</p>
        <div class="profile__details">
          <div><span>品种</span><p>侏儒兔（两只）</p></div>
          <div><span>特征</span><p>米白 · 奶茶色 · 耳朵短而圆</p></div>
          <div><span>会做的事</span><p>从手心叼草 · 听见名字转耳朵 · 害怕时轻轻跺脚</p></div>
        </div>
        <div class="profile__footer">
          <span class="profile__stories">重点出场：第 02、03、06、20、24、34 篇</span>
          <a class="text-link" href="#/rabbits">走进珍珠奶茶的小窝 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

export const charactersPage = {
  title: '人物介绍',
  description:
    '认识于佳宜、李文允、方嘉桐、杜一菲、杨依鹿、张申浦，两只侏儒兔珍珠和奶茶，还有米老师、娜塔莎老师、爸爸妈妈、爷爷奶奶和另外几位大人。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 大一班</p>
            <h1>大一班的朋友们</h1>
            <p class="characters-hero__subtitle">一个日记的作者，五个一起长大的朋友，两位不一样的老师，每天在门口等他们的大人，还有两只从纸箱里探出头来的小兔子。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} 6 位小朋友</span>
              <span>${icon('heart')} 9 位大人 · 3 只小动物</span>
              <span>${icon('sun')} 大班下学期</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和大一班的朋友们">
            ${['joye', 'du-yifei', 'liwenyun', 'fangjiatong']
              .map((id) => friends.find((friend) => friend.id === id))
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 大一班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是六个“完美小孩”。有人把话憋在心里，有人一着急就抢话，有人舍不得扔掉任何一张纸，也有人一被很多人看着就把声音收回去。</p>
          <p>但他们会在兔子害怕的时候蹲下来不动，会在朋友哭的时候把纸巾塞过去，会在倒计时最后几格上犹豫半天不肯划。这个学期，他们还一起学会了一件事：好好地说再见。</p>
        </section>

        <section class="clover-rules teacher-spotlight" aria-labelledby="teachers-title" id="teachers">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('sun')} 两位老师</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
            <h2 id="teachers-title">米老师的倒计时，和娜塔莎老师的 rabbit</h2>
            <p class="clover-rules__note">米老师从佳宜小班一直带到毕业。高高的马尾辫、米白色针织开衫和那枚向日葵胸针，四年里一直没换。这个学期，她在门边贴了一张倒计时，说：“日子数得清，才舍得好好过。”毕业典礼那天，她站在台下，把节目单捏出了折痕。</p>
            <div class="teacher-mini">
              <a href="#/characters#teacher-natasha">
                <img src="${asset('images/characters/teacher-natasha.webp')}" alt="娜塔莎老师：栗棕色自然卷中长发、圆脸、细圆框眼镜、穿姜黄色针织开衫、胸前别着红苹果徽章的外教老师" width="900" height="1200" loading="lazy" />
                <span>娜塔莎老师 · 外教</span>
              </a>
              <p>她走路慢慢的，笑起来声音很亮，喜欢和小朋友一起坐在地板上。春天她教大家说 rabbit，念的时候把手放在头顶当耳朵。毕业那天她唱中文歌，把“凤凰花”唱成了“凤凰发”，孩子们笑得直不起腰，她也跟着笑。</p>
            </div>
            <a class="text-link" href="#/stories/4">读《雨水：墙上的蜗牛》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="profiles" aria-label="大一班的小朋友">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        ${petSection()}

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>妈妈把两只兔子抱回家，也把一份责任交给女儿；爸爸陪她练最后一棒，说“接棒的时候手要伸稳”；奶奶在清明揉青团，说“绿要一点一点加”；爷爷在阳台种向日葵，说“种下去的东西，都会替你记得时间”。</p>
          </div>
          <div class="grownups-grid grownups-grid--photos">
            ${grownups.map((person) => grownupCard(person)).join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="class-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/classroom.webp')}" alt="大一班的教室：三楼的窗边摆着一排植物，墙上贴着孩子们的画，门边挂着一张画满格子的倒计时" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 大一班</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>贴在门后的小纸</p>
            <h2 id="class-rules-title">大一班的五条小约定</h2>
            <p class="clover-rules__note">这五条约定是米老师念、小朋友一起点头定下的。字是老师写的，小手指印是每个人自己按的。第四条是兔子来了以后补上的，第五条是老规矩，从大班上学期一直贴着。</p>
            <ol class="rules-list">
              ${classRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/2">读《珍珠和奶茶》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="name-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/joye.webp')}" alt="于佳宜：齐肩黑发、左侧别着黄色星星发卡、背姜黄色小书包的小女孩" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('star')} 名字的故事</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>为什么叫于佳宜</p>
            <h2 id="name-title">“佳”是美好，“宜”是刚刚好</h2>
            <p class="clover-rules__note">爸爸说，他希望女儿开心多一点点，也不用太多，刚刚好就好。英文名 Joye，是暑期体验课上老师听到“Joy”时写下来的。到了大班下学期，她终于在毕业纪念册上把自己的名字写得端端正正，只有“宜”字的最后一横，还是有一点点歪。</p>
            <a class="text-link" href="https://zideer.github.io/joye-k1s1/#/stories/1">去小班读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>幼儿园的三年读完了，小学还在前面。豆豆还会长大，珍珠和奶茶要换更大的笼子，杜一菲的画本翻到了新的一页，张申浦还是跑得最快也最急的那一个。现在，先把这 35 个日子读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事目录</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
