export const chapters = [
  {
    id: 1,
    title: '年味正浓',
    range: '01—05',
    storyIds: [1, 2, 3, 4, 5],
    dateRange: '1 月 29 日 — 2 月 7 日',
    theme: '从初一到第一场雪，年味在家里、在柜台、在湖边',
    intro:
      '大年初一的红纸屑还落在台阶上，妈妈已经穿好围裙去商场值班。湖面结了一层薄冰，爷爷说那是冬天的玻璃。等到第一场雪落下来，杜一菲抱着画本站在我家门口，我才知道，年味不只是热闹，也是有人惦记、有人等你。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '大年初一的梧桐里小区，佳宜穿着红棉袄站在贴了春联的家门口，台阶上落着红色的鞭炮屑，远处有薄薄的晨雾',
    color: '#C4703E',
    soft: '#F9ECDF'
  },
  {
    id: 2,
    title: '灯亮着，春天在门口',
    range: '06—10',
    storyIds: [6, 7, 8, 9, 10],
    dateRange: '2 月 9 日 — 2 月 24 日',
    theme: '红纸、灯会、汤圆，和一只收拾好的书包',
    intro:
      '爷爷把红纸铺在桌上，我写下了人生第一个歪歪的“福”。元宵前，灯会把整条街点亮，小鱼灯在风里游。吃完汤圆，书包就一点点鼓了起来。春天还没有正式进门，可它已经在幼儿园的窗台上探头了。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '元宵前的灯会，青石街上挂满红灯笼，佳宜提着一盏小鱼灯走在爸爸妈妈中间，灯光落在她的脸上',
    color: '#5C7FA3',
    soft: '#E8EFF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
