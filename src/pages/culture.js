import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const crafts = [
  {
    id: 'window-flower',
    kicker: '窗花',
    title: '一张红纸，剪出一条会游的鱼',
    image: 'images/stories/05.webp',
    alt: '冬日下午的客厅，窗户上贴着奶奶剪的红窗花，一朵莲花和一条小鱼，佳宜和杜一菲坐在地板上剪纸',
    stories: [5],
    lead: '红纸摊在桌上，红得很正，像一小块晒暖了的地。奶奶说，剪窗花不能急，急了，纸会疼。',
    paragraphs: [
      '窗花是贴在窗户上的剪纸。过年的时候，人们把红纸折一折、剪一剪，再展开，玻璃上就有了花、有鱼、有各种小动物。红纸透光，白天是一层暖红，晚上屋里的灯一亮，整扇窗都像在发光。',
      '剪窗花讲究“折”和“连”。纸折起来剪，打开才是对称的图案；剪的时候不能把边全剪断，要把花纹连着，不然一展开，就散成几片了。',
      '佳宜剪了一个圆洞。圆洞歪歪的，边缘毛毛的，像被谁咬了一口。杜一菲的窗花剪到一半断成两半，她没有扔，用胶带粘好，说：“这样它还能贴。”那道透明的疤，正好落在莲花的茎上，看起来像一根细细的水管。'
    ],
    activities: ['用红纸折三折，剪几个小口，展开看看变成了什么', '找一找家里窗户上、门上有没有红色的剪纸', '给剪坏的那一张想一个新名字'],
    safety: '小朋友用圆头安全剪刀；红纸很薄，不要贴着手指剪，剪下来的纸屑要及时收进小盒子里。'
  },
  {
    id: 'fu',
    kicker: '写福字',
    title: '墨在纸上慢慢洇开一点点',
    image: 'images/stories/06.webp',
    alt: '冬日午后的桌边，爷爷握着佳宜的手教她握毛笔，桌上铺着红纸，砚台里的墨映着光',
    stories: [6],
    lead: '笔杆是竹子的，摸上去滑滑的，凉凉的。笔头立着，尖尖的，像小动物睡醒之前的尾巴。',
    paragraphs: [
      '写毛笔字，要先磨墨。砚台里倒一点水，捏着墨条一圈一圈地磨，水会先变灰，再变黑。爷爷说，磨墨不能急，急出来的墨粗，写出来的字也不听话。',
      '“福”字左边是“示”，像一张摆着供品的小桌子；右边是“一、口、田”，古人把它想成有屋、有田、有人口。过年时把“福”写在红纸上，贴在门上，是把一年的盼头贴在了门口。',
      '佳宜第一次拿毛笔，手一抖，横就塌了腰，“田”的左边一格大、右边一格小，最后一点拖出一条长长的尾巴。爷爷把纸端到窗边看了很久，说：“不难看。它像在走路。”'
    ],
    activities: ['用手指蘸水，在桌面上写一个大大的字', '摸一摸毛笔的笔杆和笔头，说说它们有什么不一样', '把写好的字晾干，看看墨的颜色会怎么变'],
    safety: '墨不能放进嘴里，写完要先洗手；砚台和笔洗放在桌子中间，不放在桌边，免得碰翻。'
  },
  {
    id: 'lantern',
    kicker: '灯会',
    title: '一条小鱼，在人头上慢慢游',
    image: 'images/stories/07.webp',
    alt: '夜晚的老街灯会，佳宜举着一盏红纸小鱼灯走在人群里，两边挂满红灯笼，远处是一座石桥',
    stories: [7],
    lead: '街不是一盏一盏亮起来的，是一层一层亮起来的。最后整条街像被谁在水底点着了火。',
    paragraphs: [
      '元宵前后看灯，是很久的习俗。人们把竹条扎成骨架，外面糊上纸或纱，里面点一盏小灯，就成了兔子灯、莲花灯、鱼灯。灯会那天，街上的灯连成一片，人从灯底下走过去，脸都被照红了。',
      '鱼灯的尾巴最讲究：要用两层薄薄的纱，一叠，光透过去，就变成透明的红。风一吹，尾巴一摇，远远看着，真的像一条鱼在游。',
      '灯会上人很多，像一条河。佳宜把小鱼灯举得很高，怕被人群的胳膊碰破。妈妈的手从人缝里伸过来，抓住她的手腕，说：“我在。”就这么两个字，她心里那条乱跳的河，就慢下来了。'
    ],
    activities: ['用纸杯和小灯做一盏简单的小灯笼（灯由大人装）', '数一数街上的灯笼有几种形状', '说一说：为什么灯要糊一层薄薄的纸？'],
    safety: '灯笼里的灯用电池小灯，不用明火；人多的地方要牵好大人的手，不逆着人流走，也不把灯举到别人脸边。'
  },
  {
    id: 'tangyuan',
    kicker: '汤圆',
    title: '一群小白月亮，在锅里翻身',
    image: 'images/stories/08.webp',
    alt: '元宵节傍晚的厨房，佳宜站在小凳子上把汤圆放进锅里，奶奶在一旁扶着她的手腕，窗玻璃上蒙着水汽',
    stories: [8],
    lead: '面团比我以为的软，像一团有体温的棉花。按下去，它慢慢鼓回来；捏一下，就留下我的指头印。',
    paragraphs: [
      '汤圆是糯米粉做的。糯米粉要用温水一点点加，边加边搅，粉和水才会慢慢抱成一团。和好的面团要软，不能太干，太干了包馅就会裂。',
      '包汤圆的关键是“不贪心”。馅放太多，皮被撑得很薄，一煮就破；馅放太少，就只是一个白球。奶奶说，裂了口的先下锅，它把甜让给汤，汤也会变甜。',
      '汤圆下锅，先都沉在锅底，半天不动。奶奶说，沉下去是在慢慢热，等它自己浮上来，就是熟了。第一颗浮起来的时候，白白的，胖胖的，在水面上打了一个转。'
    ],
    activities: ['把糯米粉和温水一点点和成团，感受它的软硬', '包三个大小不一样的汤圆，看看谁先浮起来', '数一数：一碗里有几颗汤圆？'],
    safety: '开水和下锅都由大人来；小朋友站在小凳子上时要有人扶着，脸不要凑近锅口，免得被蒸汽烫到。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 中一班的寒假</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>第 ${String(index + 1).padStart(2, '0')} 种红</p>
      <h2>${craft.title}</h2>
      <p class="craft__lead">${escapeHTML(craft.lead)}</p>
      ${craft.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
      <div class="craft__activities">
        <h3>${icon('clover')} 可以一起做的小事</h3>
        <ul>${craft.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join('')}</ul>
      </div>
      <p class="craft__safety">${icon('sun')} ${escapeHTML(craft.safety)}</p>
      <div class="craft__stories">
        ${craft.stories
          .map((id) => {
            const story = getStoryById(id);
            return `<a class="craft__story" href="#/stories/${story.id}">
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
              <strong>${escapeHTML(story.title)}</strong>
              ${icon('arrowRight')}
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </article>
`;

const redSection = () => `
  <section class="section spring-feature" id="red">
    <div class="spring-feature__grid">
      <figure class="spring-feature__image">
        <img src="${asset('images/stories/01.webp')}" alt="大年初一的家里，佳宜穿红棉袄给爷爷奶奶拜年，窗上贴着红色窗花，桌上摆着一盆水仙" width="1024" height="768" loading="lazy" />
        <figcaption>${icon('sun')} 落在手心里的那点红</figcaption>
      </figure>
      <div class="spring-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>第一种红 · 大年初一</p>
        <h2>红包、拜年，和一小块暖着的地方</h2>
        <p>大年初一的早上，佳宜是被鞭炮叫醒的。她穿上红棉袄，扣子一颗一颗扣上去，像把小小的火苗关进衣服里。她给爷爷奶奶拜年，说“祝你们身体好，吃饭香，走路稳”，两只手接过红包，觉得它有一点重，又有一点暖。</p>
        <p>红包叫“压岁钱”。“岁”和“祟”同音，古时候的人相信，把钱放在孩子的枕头底下，可以压住不好的东西，护着孩子平平安安过一年。</p>
        <a class="text-link" href="#/stories/1">读《初一的红，落在我手心里》 ${icon('arrowRight')}</a>
      </div>
    </div>
  </section>
`;

const relatedStories = () => {
  const ids = [1, 5, 6, 7, 8];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>五个关于红和甜的故事</h2>
        </div>
        <a class="text-link" href="#/stories?category=culture">按“传统文化”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const culturePage = {
  title: '年俗与灯会',
  description:
    '窗花、福字、灯会和汤圆：中班寒假的年俗小专题，记录佳宜和中一班的朋友们怎样看、怎样做、怎样安全地参与，也记录一个四岁半小孩眼里的红。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>年俗与灯会小专题</p>
            <h1>窗花、福字，<br />和一盏会游的小鱼灯</h1>
            <p class="special-hero__lead">这个寒假，中一班的红有很多种：门背后那点墨，窗玻璃上的剪纸，灯会里透亮的一条鱼，还有咬开汤圆时流出来的黑芝麻。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#window-flower">窗花</a>
              <a href="#fu">写福字</a>
              <a href="#lantern">灯会</a>
              <a href="#tangyuan">汤圆</a>
            </nav>
            <a class="button button--primary" href="#/stories/5">从一张窗花开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset('images/stories/06.webp')}" alt="冬日的桌边，爷爷握着佳宜的手教她握毛笔，红纸铺在桌上，墨在碟子里映着光" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一碟墨，一张红纸</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">年俗不一定在很远的地方。它在奶奶手里的红纸里，在爷爷的砚台里，在街口那一盏被风吹得直晃的灯笼里。</p>
          <p>这个专题把第 1、5、6、7、8 篇放在一起，记录佳宜怎样接过红包、剪窗花、写歪一个“福”、提着小鱼灯走过石桥，也记录她在元宵的厨房里，怎样把一颗裂了口的汤圆包好。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${redSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“年俗”</h2>
            <p>不把它写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以摸、可以画、可以问；用火、热油、开水和锋利的工具，由大人来。故事里的每一种红，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
