import { chapters } from '../data/chapters.js';
import { friends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 中一班 · 寒假</p>
      <h1 class="hero__title">放假啦！<br /><span class="hero__name">可是中一班还住在我心里。</span></h1>
      <p class="hero__subtitle">这是我四岁半的寒假：初一的红包、妈妈柜台前的年、结着薄冰的湖、第一场雪、爷爷写的福字、灯会里那盏小鱼灯，还有一碗烫嘴的汤圆。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories">${icon('book')} 打开我的寒假日记</a>
        <a class="button button--ghost" href="#/stories/1">${icon('play')} 从第一篇开始读</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>10</strong><span>篇寒假日记</span></div>
        <div><strong>2</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>位好朋友们</span></div>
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
        <img src="${asset('images/hero/hero.webp')}" alt="大年初一的清早，佳宜穿着红棉袄站在家门口，门框上贴着红春联，窗上贴着窗花，台阶上落着细碎的红鞭炮屑" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 寒假，开始啦</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} 中一班</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“妈妈，灯笼还亮着，春天是不是已经站在门口了？”</p>
        <span>—— 于佳宜，4 岁半</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个四岁半的女孩，把寒假叠好放进了书包</h2>
        <p>她喜欢红棉袄、画本和亮着的灯笼。她会想朋友，会着急，也会在害怕的时候，先抓住大人的手。这个寒假，她学会了一件新的事：把舍不得的东西，收进心里。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 4 岁半</figcaption>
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
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识中一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>中一班的朋友们</p>
        <h2>六个人，六种小小的样子</h2>
        <p>放假了，他们不在教室里，可是名字一直放在我的口袋里。楼下、窗台、灯会的石桥边，到处都能遇见。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid">
      ${friends
        .slice(1)
        .map(
          (friend) => `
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
      `
        )
        .join('')}
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个章节</p>
      <h2>寒假不长，分成两段小路</h2>
      <p>前一段，年味在门口、在柜台、在结冰的湖边；后一段，红纸、灯笼、汤圆，和一只收拾好的书包。</p>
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

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>10 篇小日记</p>
        <h2>一个寒假，一眼看见</h2>
        <p>从大年初一落在手心里的那点红，到元宵之后收拾好的书包。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="10 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个红包开始</strong>
        <p>如果你不知道从哪里读起，可以从第一篇，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>汤圆吃完了，书包也收拾好了</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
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
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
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

const entryTimeline = () => {
  const milestones = [
    { date: '2025-01-29', title: '初一的红', text: '红包贴着心口，走一步就暖一下。', href: '#/stories/1' },
    { date: '2025-02-05', title: '第一场雪', text: '雪人的鼻子是歪的，围巾是奶奶的。', href: '#/stories/4' },
    { date: '2025-02-07', title: '杜一菲来了', text: '她把画了一下午的窗台，撕下来送给我。', href: '#/stories/5' },
    { date: '2025-02-11', title: '灯会那晚', text: '小鱼灯在人头上游，妈妈抓住了我的手腕。', href: '#/stories/7' },
    { date: '2025-02-18', title: '雨水那天', text: '冰没有了，柳枝上冒出小米一样的芽。', href: '#/stories/9' },
    { date: '2025-02-24', title: '开学前两天', text: '灯笼还没摘，书包已经收拾好了。', href: '#/stories/10' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>寒假时间线</p>
        <h2>从“初一的红”，到“中一班，后天见”</h2>
        <p>一个四岁半小孩的寒假，从大年初一到开学前的傍晚，一共十个故事。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#5E8B7D' : '#C4703E'}">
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

const lifeGallery = () => {
  const scenes = [
    { src: 'images/stories/01.webp', label: '大年初一的客厅', note: '奶奶剪的窗花，鱼尾巴翘起来像要游走' },
    { src: 'images/stories/03.webp', label: '结了一层薄冰的湖', note: '爷爷说，那是冬天的玻璃' },
    { src: 'images/stories/04.webp', label: '下雪的小区', note: '歪鼻子的雪人，围着奶奶的红围巾' },
    { src: 'images/stories/07.webp', label: '灯会的老街', note: '一串一串的红，像熟透的果子' },
    { src: 'images/stories/08.webp', label: '元宵的厨房', note: '汤圆在锅里翻身，一群小白月亮' },
    { src: 'images/stories/10.webp', label: '幼儿园门口的傍晚', note: '灯笼还没摘，春天已经在窗台上探头' }
  ];
  return `
    <section class="section life-gallery" id="places">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>寒假里的几个地方</p>
        <h2>一个寒假的世界，其实很小也很满</h2>
        <p>一张饭桌、一条雪路、一座石桥、一扇还挂着灯笼的门。故事就发生在这些地方。</p>
      </div>
      <div class="scene-gallery">
        ${scenes
          .map(
            (scene) => `<figure class="scene-card">
              <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
              <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
};

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>屋里，和屋外</h2>
      <p>屋里有墨香、糯米粉和水汽；屋外有薄冰、雪、灯会和风。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：爸爸的笔记本电脑、一杯温水和佳宜的蜡笔" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在屋里</span>
          <h3>一张桌子，一碟墨，一盆糯米粉</h3>
          <p>爷爷把红纸铺开，我写下一个歪歪的“福”；奶奶把糯米粉倒进盆里，面团像一团有体温的棉花。窗玻璃上蒙着水汽，我在上面画了一个没有脸的小人。</p>
          <a class="text-link" href="#/stories/6">读《爷爷铺开红纸，我写了一个歪歪的福》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/stories/07.webp')}" alt="灯会的老街上挂满红灯笼，佳宜举着一盏小鱼灯走在人群里" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5B84A8;--tag-soft:#E8F1F8">在屋外</span>
          <h3>一条老街，一整条河一样的人</h3>
          <p>第一场雪落在袖子上，一眨眼就化了；湖上的冰收起了被子；灯会那晚，人像一条河，我的小鱼灯在人头上游。放假了，世界反而变大了。</p>
          <a class="text-link" href="#/stories/7">读《灯会那晚，我的小鱼灯游起来了》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会把馅包多、把字写歪、在人堆里忽然害怕。故事不急着讲道理，只把一个四岁半小孩的寒假认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、中一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从四岁小孩的小事出发</h3>
        <p>一颗裂了口的汤圆、一条拖着长尾巴的“福”字、一盏怕被挤坏的小鱼灯。成长很少惊天动地，它更多藏在一句“我在”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-WV（小班寒假）、K1-S2（小班下学期）、K2-S1（中班上学期），以及这一册 K2-WV（中班寒假）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map((semester) => {
            const label = semester.note === '当前册' ? ' · 当前册' : semester.status === 'done' ? ' · 已完成' : '';
            return `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${label}</span>`;
          })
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
        ${joyeIntro()}
        ${characterCards()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${entryTimeline()}
        ${philosophy()}
        ${lifeGallery()}
        ${twoWorlds()}
      </div>
    </div>
  `
};
