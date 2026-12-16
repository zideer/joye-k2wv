import { friends, grownups, classRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const spotlight = {
  joye: null,
  liwenyun: { id: 4, label: '第 04 篇 · 第一场雪' },
  fangjiatong: { id: 4, label: '第 04 篇 · 雪轮子' },
  'du-yifei': { id: 5, label: '第 05 篇 · 抱着画本站在门口' },
  weijiayue: { id: 1, label: '第 01 篇 · 初一的语音' },
  yangyilu: { id: 7, label: '第 07 篇 · 会开花的莲花灯' },
  zhangshenpu: { id: 7, label: '第 07 篇 · 灯笼小队长' }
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
          <span class="profile__stories">${focus ? `重点出场：${focus.label}` : '10 篇寒假日记，都是她写的'}</span>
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

export const charactersPage = {
  title: '人物介绍',
  description: '认识于佳宜、魏佳悦、李文允、方嘉桐、杜一菲、杨依鹿、张申浦，以及米老师、娜塔莎老师、爸爸妈妈、爷爷奶奶和中一班的其他大人。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 中一班</p>
            <h1>中一班的朋友们</h1>
            <p class="characters-hero__subtitle">一个日记的作者，六个一起长大的朋友，两位不一样的老师，还有每天在门口等他们的大人。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} 7 位小朋友</span>
              <span>${icon('heart')} 10 位大人</span>
              <span>${icon('sun')} 中班寒假</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和中一班的朋友们">
            ${['joye', 'weijiayue', 'du-yifei', 'liwenyun']
              .map((id) => friends.find((friend) => friend.id === id))
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 中一班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是七个“完美小孩”。有人太安静，有人太着急，有人刚转学来还不肯说话；有人搬去了另一座城市，也仍然被朋友们记着。</p>
          <p>但他们会把最后一块小鱼饼干分一半，会在朋友不开心的时候搬一把椅子坐在旁边，也会在灯会的人河里，把灯举高一点，等一等后面的人。</p>
        </section>

        <section class="clover-rules teacher-spotlight" aria-labelledby="teachers-title" id="teachers">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('sun')} 两位老师</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
            <h2 id="teachers-title">米老师的马尾辫，和娜塔莎老师的 Hello</h2>
            <p class="clover-rules__note">米老师是高高的马尾辫、米白色针织开衫，胸前别着那枚向日葵胸针。娜塔莎老师从美国来，栗棕色卷发，戴细圆框眼镜，姜黄色开衫上别着一枚红苹果徽章。寒假里她们都在班级群里发来语音：一个在给窗台的花浇水，一个说“新年好”。</p>
            <div class="teacher-mini">
              <a href="#/characters#teacher-natasha">
                <img src="${asset('images/characters/teacher-natasha.webp')}" alt="娜塔莎老师：栗棕色自然卷中长发、圆脸、细圆框眼镜、穿姜黄色针织开衫、胸前别着红苹果徽章的外教老师" width="900" height="1200" loading="lazy" />
                <span>娜塔莎老师 · 中一班的英语老师</span>
              </a>
              <p>她走路慢慢的，笑起来声音很亮，喜欢和小朋友一起坐在地板上。她尊重每一个孩子的名字和节奏，也从不拿任何人的样子开玩笑。</p>
            </div>
            <a class="text-link" href="#/stories/10">读《我把寒假叠好，放进了书包》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="profiles" aria-label="中一班的小朋友">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>妈妈过年还在柜台前值守，爸爸把寄往无锡的纸袋封了一遍又一遍，爷爷会忘事，老师也会蹲下来，认真听一个四岁半小孩把话说完。</p>
          </div>
          <div class="grownups-grid grownups-grid--photos">
            ${grownups.map((person) => grownupCard(person)).join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="class-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/classroom.webp')}" alt="中一班的教室：二楼窗边摆着一排小植物，墙上贴着孩子们的作品，门边挂着小书包" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 中一班</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>贴在门后的小纸</p>
            <h2 id="class-rules-title">中一班的五条小约定</h2>
            <p class="clover-rules__note">这五条约定是米老师念、小朋友一起点头定下的。字是老师写的，小手指印是每个人自己按的。最后一条，是看完灯会、听见鞭炮声以后，大家一起补上的。</p>
            <ol class="rules-list">
              ${classRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/7">读《灯会那晚，我的小鱼灯游起来了》 ${icon('arrowRight')}</a>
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
            <p class="clover-rules__note">爸爸说，他希望女儿开心多一点点，也不用太多，刚刚好就好。英文名 Joye，是暑期体验课上老师听到“Joy”时写下来的。这是小班上学期那本日记里的第一篇；到了中班的寒假，她已经会在语音里把这句新年好说给魏佳悦听了。</p>
            <a class="text-link" href="https://zideer.github.io/joye-k1s1/#/stories/1">去小班读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>中班还有下学期，大班和小学也在前面。魏佳悦在无锡长大，杜一菲在苏州慢慢打开她的画本，中一班的朋友们还会一起过很多很多天。现在，先把这 10 个日子读完吧。</p>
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
