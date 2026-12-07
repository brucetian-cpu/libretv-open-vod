# libretv-open-vod

供 LibreTV 使用的静态开源影片点播源（仅含 CC-BY 开源电影与官方公开测试流）。

- 列表接口：`vod.json`
- 详情页：`index.php/vod/detail/id/<id>.html`

LibreTV 配置示例：

```
DEFAULT_SOURCES=[{"name":"开源影片点播","url":"https://<user>.github.io/libretv-open-vod/vod.json","detail":"https://<user>.github.io/libretv-open-vod"}]
```

新增影片：编辑 `build.mjs` 中的 MEDIA，运行 `node build.mjs` 后提交。
