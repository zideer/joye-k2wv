import { asset } from '../utils/asset.js';
import { icon } from '../utils/icons.js';
import { favoriteCount, fontScaleLabel } from '../utils/storage.js';

const links = [
  { href: '#/', label: '首页', path: '/' },
  { href: '#/stories', label: '故事目录', path: '/stories' },
  { href: '#/characters', label: '人物介绍', path: '/characters' },
  { href: '#/culture', label: '年俗与灯会', path: '/culture' },
  { href: '#/about', label: '关于我们', path: '/about' }
];

export const isActive = (path, routePath) => {
  if (path === '/') return routePath === '/';
  if (path === '/stories') return routePath === '/stories' || routePath.startsWith('/stories/') || routePath.startsWith('/chapters/');
  return routePath.startsWith(path);
};

export const header = (routePath = '/') => `
  <header class="site-header" data-header>
    <div class="site-header__inner">
      <a class="brand" href="#/" aria-label="佳宜时光 · 回到首页">
        <span class="brand__mark">${icon('logo')}</span>
        <span class="brand__text">
          <strong>佳宜时光</strong>
          <small>Joye's Golden Times</small>
        </span>
      </a>

      <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav" aria-label="打开导航菜单">
        <span class="menu-toggle__open">${icon('menu')}</span>
        <span class="menu-toggle__close">${icon('close')}</span>
      </button>

      <nav class="site-nav" id="site-nav" aria-label="主导航">
        ${links
          .map(
            (link) => `<a class="site-nav__link ${isActive(link.path, routePath) ? 'is-active' : ''}" href="${link.href}" ${isActive(link.path, routePath) ? 'aria-current="page"' : ''}>${link.label}</a>`
          )
          .join('')}
        <a class="site-nav__link site-nav__favorites" href="#/stories?view=favorites">
          ${icon('heart')}<span>我的收藏</span><span class="count-badge" data-favorite-count>${favoriteCount()}</span>
        </a>
      </nav>

      <div class="site-header__tools">
        <button class="font-cycle" type="button" data-font-cycle title="点击放大正文字号" aria-label="点击放大正文字号">
          ${icon('font')}<span data-font-label>${fontScaleLabel()}</span>
        </button>
        <a class="button button--tiny" href="#/stories/1">从第 1 篇读起</a>
      </div>
    </div>
  </header>
`;

export const footer = () => `
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <span class="site-footer__mark">${icon('logo')}</span>
        <div>
          <strong>佳宜时光</strong>
          <p>一个四岁多的小女孩，和她的中班寒假 10 个故事。</p>
        </div>
      </div>

      <div class="site-footer__dad-note">
        <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸" width="900" height="1200" loading="lazy" />
        <div>
          <strong>佳宜爸爸的话</strong>
          <p>这些日记，是佳宜长大的痕迹。爸爸只是站在旁边，看见它们发生。</p>
        </div>
      </div>

      <div class="site-footer__links">
        <div>
          <h2>翻开日记</h2>
          <a href="#/stories">全部 10 篇</a>
          <a href="#/chapters/1">按章节阅读</a>
          <a href="#/stories?view=favorites">我的收藏</a>
        </div>
        <div>
          <h2>认识他们</h2>
          <a href="#/characters">中一班的朋友们</a>
          <a href="#/about">创作手记</a>
          <a href="#/about">系列计划</a>
        </div>
        <div>
          <h2>一个专题</h2>
          <a href="#/culture">窗花、福字、灯会和汤圆</a>
          <a href="#/stories?chapter=1">年味正浓</a>
          <a href="#/stories?chapter=2">春天在门口</a>
        </div>
        <div>
          <h2>这一册</h2>
          <span>幼儿园中班寒假 · K2-WV</span>
          <span>1 月 — 2 月</span>
          <span>10 篇 · 2 个章节</span>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p>© Joye's Golden Times 创作组。本作品为原创虚构故事，人物、学校与事件均为创作，不模仿任何已有作品。</p>
        <p class="site-footer__note">${icon('sun')} 好奇一点点，勇敢一点点，长大一点点。</p>
      </div>
    </div>
  </footer>
`;

export const backToTop = () => `
  <button class="back-to-top" type="button" data-back-to-top aria-label="返回顶部" title="返回顶部">
    ${icon('arrowUp')}
  </button>
`;
