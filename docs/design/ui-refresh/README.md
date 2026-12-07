# Foxmind UI 改版：原创图标与字体

本套图标与字体已在 v0.0.4 接入侧边栏、设置页和安装引导。界面维持原生 HTML/CSS/TypeScript，不引入图标库或 UI 框架。

## 原创图标

参考主站 `assets/foxmori-stickers.avif.b64` 的黏土插画风格，使用内置 imagegen 生成新的 Foxmind 功能图标，并修正透明背景。没有使用公共图标库，也没有复用官网已有图标的具体物件。

- `assets/ui-icons/*.png.b64`：仓库中的 12 个原创图标源文件，以 Base64 存储 PNG。
- `npm run build`：自动生成 `public/icons/ui/*.png` 并打包到 `dist/icons/ui/`，正式页面仅引用扩展内资源。
- 每个图标为 128 × 128，建议以 24–48 CSS px 展示。
- 扩展品牌标记继续使用 `public/icons/foxmind.svg`。

图标顺序：网页摘要、选区摘要、网页资源、摘要存档、模型服务、狐森账户、Foxdown、设置、页面导出、存档搜索、图片资源、文档资源。

小尺寸箭头使用 CSS 几何形状，避免在展开按钮中塞入复杂插画。

## 对齐官网字体

来源：官网 `assets/foxmori-theme.css` 的字体定义。

```css
--brand-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
--friendly-font: "Yuanti SC", ui-rounded, "Hiragino Maru Gothic ProN", var(--brand-font);
```

品牌字和标题使用 `--friendly-font`，正文和表单使用 `--brand-font`。品牌字重 800，主要标题约 750，功能标题约 740；字号适配扩展窗口。与官网一样使用本机字体回退，不打包或在线请求系统字体文件，因此不同操作系统的最终字形可能不同。

## 生成提示词

方式：内置 imagegen；输入图片是官网图标集，仅作为风格参考。

### 初次生成

Create a new ORIGINAL Foxmind browser-extension option icon set, using the attached Foxmori website sticker sheet ONLY as a style reference. This is a new collection with different subjects; do not reproduce any existing sticker. Match the reference's charming handmade soft 3D clay miniatures, slightly irregular rounded forms, gentle tactile matte surfaces, subtle self shading, frontal three-quarter view, no dramatic shadows, clean recognizable silhouettes. Palette: sage/mint greens, ivory paper, restrained fox-orange and lilac accents, forest-green details. Practical UI artwork, no letters, words, numerals, watermarks, surrounding cards, circular backgrounds, or UI mockups. TRUE transparent background. Produce exactly ONE sprite sheet in a precise 4-column by 3-row equal-cell grid, generously separated, one self-contained icon centered within each cell; no overlaps. The 12 subjects in READING ORDER left-to-right, top-to-bottom: row1 (1) webpage summary: ivory paper stack with three forest-green summary strokes and small fox-orange star; (2) summarize selection: ivory paper strip with mint highlighted text area and lilac/orange highlighter pen; (3) page resources: mint open box with ivory document and small lavender picture peeking out; (4) summary archive: sage-green filing drawer containing three ivory saved reading cards, orange tiny bookmark. row2 (5) AI model/service: lilac central clay seed connected to three little sage-green capsules, compact clear distinctive sculptural object; (6) account: ivory identification card bearing a simplified orange fox-head portrait and two green lines; (7) Foxdown connection: mint download tray receiving an ivory downward arrow, orange fox-ear detail; (8) settings: ivory rounded control plaque with two sage-green grooves and orange and lavender clay slider knobs. row3 (9) export webpage: ivory folded page emerging from sage folder with a chunky orange outward arrow; (10) search archive: sage-green magnifying glass with ivory rim and small orange grip, clear empty center; (11) image resource: ivory photo frame with mint hills and peach sun, lilac back edge; (12) document resource: ivory folded page with green strokes and small lavender bookmark tab. All twelve must look like a coherent bespoke icon family crafted for Foxmind, follow the exact cell order and preserve ample transparent gutters for extracting icons.

### 透明背景修正

Edit this icon sprite sheet ONLY to clean its background and alpha edges. Preserve exactly all 12 existing clay icons, their materials, colors, shapes, sizes, cell positions and 4-by-3 grid arrangement. Remove ALL stray white speckles, white grunge, scattered flecks, fragments, halos, and background residue between and around the icons. Every pixel outside the actual coherent miniature icon shapes must be fully transparent alpha 0, including the gaps between the icons and all cell margins. The empty center of the magnifying glass must be fully transparent. Use clean smooth antialiased edges. Do not put any painted white backdrop or any black backdrop. No checkerboard baked into pixels, no extra shapes, no text, no labels. This is a professional transparent UI icon sprite, suitable on both light and dark backgrounds. Keep the subject objects unchanged; correct the defective transparency/background only.
