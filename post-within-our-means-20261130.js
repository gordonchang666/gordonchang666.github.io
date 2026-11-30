/* 知微創作｜2026.11.30｜增量文章，不覆蓋既有資料 */
(() => {
  'use strict';
  const data = window.GORDON_SITE;
  if (!data || !Array.isArray(data.posts)) return;
  const post = {
  "slug": "within-our-means-20261130",
  "category": "zhiwei",
  "title": "用心，在能力所及的範圍內",
  "subtitle": "",
  "date": "2026.11.30",
  "author": "章竣 Gordon",
  "excerpt": "雖然現在的自己能力有限，但如果能在好好生活的同時，為這片土地及一些素未謀面的人做點什麼，我想，也是一件值得開心的事情。",
  "coverImage": "",
  "coverCaption": "",
  "paragraphs": [
    "今天下午，我完成了兩件自己前陣子想做的事情。先前曾答應清水祖師爺，領到薪水後，要為艋舺清水巖祖師廟的文物修復計畫盡一點心力，今天總算履行了自己的承諾。",
    "前陣子聽了《勸世三姊妹》的〈牽亡歌，再陪你多走一段〉，也了解到有些經濟困難的家庭，在親人離世後，甚至無力負擔基本的喪葬費用。因此，今天也捐了一筆款項給臺北市殯葬管理處，作為購置骨灰罈之用。",
    "雖然現在的自己能力有限，但如果能在好好生活的同時，為這片土地及一些素未謀面的人做點什麼，我想，也是一件值得開心的事情。",
    "願我們都能平安順心。"
  ],
  "footnote": ""
};
  if (!data.posts.some(item => item && item.slug === post.slug)) {
    data.posts.unshift(post);
  }
})();
