// 生成可托管在 GitHub Pages 的静态「苹果 CMS 兼容」开源影片点播源
// - vod.json：列表/搜索接口（静态文件忽略查询参数，LibreTV 会按片名做相关性过滤）
// - index.php/vod/detail/id/<id>.html：详情页（LibreTV 在列表无播放地址时回退解析该页面中的 $xxx.m3u8）
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.dirname(new URL(import.meta.url).pathname);

const MEDIA = [
  {
    vod_id: 1001,
    vod_name: 'Big Buck Bunny 大雄兔',
    type_id: 1,
    type_name: '开源动画',
    vod_year: '2008',
    vod_area: '荷兰',
    vod_remarks: 'CC-BY 3.0 · HLS',
    vod_pic: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/400px-Big_buck_bunny_poster_big.jpg',
    desc: 'Blender 基金会出品的开源动画短片（CC-BY 3.0）。流地址来自 Mux 公开测试流。',
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  },
  {
    vod_id: 1002,
    vod_name: 'Tears of Steel 钢铁之泪',
    type_id: 2,
    type_name: '开源科幻',
    vod_year: '2012',
    vod_area: '荷兰',
    vod_remarks: 'CC-BY 3.0 · HLS',
    vod_pic: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/400px-Tos-poster.png',
    desc: 'Blender 基金会出品的开源科幻实拍短片（CC-BY 3.0）。流地址来自 Unified Streaming 公开演示流。',
    url: 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8',
  },
  {
    vod_id: 1003,
    vod_name: 'Apple HLS 演示流 Bipbop',
    type_id: 3,
    type_name: '测试流',
    vod_year: '2024',
    vod_area: '美国',
    vod_remarks: 'Apple 官方 · fMP4',
    vod_pic: '',
    desc: 'Apple 官方公开的 HLS 多码率测试流，用于验证播放器。',
    url: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const list = MEDIA.map((m) => ({
  vod_id: m.vod_id,
  vod_name: m.vod_name,
  type_id: m.type_id,
  type_name: m.type_name,
  vod_time: '2026-12-07 00:00:00',
  vod_remarks: m.vod_remarks,
  vod_pic: m.vod_pic,
  vod_year: m.vod_year,
  vod_area: m.vod_area,
  // 故意不给 vod_play_url：让 LibreTV 走详情页回退，按 id 精确取到对应影片
}));

fs.writeFileSync(
  path.join(OUT, 'vod.json'),
  JSON.stringify(
    {
      code: 1,
      msg: '数据列表',
      page: 1,
      pagecount: 1,
      limit: '20',
      total: list.length,
      class: [
        { type_id: 1, type_name: '开源动画' },
        { type_id: 2, type_name: '开源科幻' },
        { type_id: 3, type_name: '测试流' },
      ],
      list,
    },
    null,
    2
  )
);

const detailDir = path.join(OUT, 'index.php', 'vod', 'detail', 'id');
fs.mkdirSync(detailDir, { recursive: true });
for (const m of MEDIA) {
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(m.vod_name)}</title></head>
<body>
<h1>${esc(m.vod_name)}</h1>
<div class="sketch">${esc(m.desc)}</div>
<ul><li>正片$${m.url}</li></ul>
</body></html>
`;
  fs.writeFileSync(path.join(detailDir, `${m.vod_id}.html`), html);
}

fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(
  path.join(OUT, 'README.md'),
  `# libretv-open-vod

供 LibreTV 使用的静态开源影片点播源（仅含 CC-BY 开源电影与官方公开测试流）。

- 列表接口：\`vod.json\`
- 详情页：\`index.php/vod/detail/id/<id>.html\`

LibreTV 配置示例：

\`\`\`
DEFAULT_SOURCES=[{"name":"开源影片点播","url":"https://<user>.github.io/libretv-open-vod/vod.json","detail":"https://<user>.github.io/libretv-open-vod"}]
\`\`\`

新增影片：编辑 \`build.mjs\` 中的 MEDIA，运行 \`node build.mjs\` 后提交。
`
);
console.log('done');
