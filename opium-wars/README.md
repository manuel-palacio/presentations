# The Opium Wars: Tea, silver and gunboats

An animated presentation about the Opium Wars between Britain, France and Qing China (1839–1842 and 1856–1860), made
with [Remotion](https://www.remotion.dev/). Live at https://palace-presentations.fly.dev/opium-wars/

- `src/slides.ts`: slide content in English and Spanish, timing and music (shared by the video and the web page);
  the composition takes `lang` (`"en"` | `"es"`)
- `src/Presentation.tsx`: the Remotion composition (13 slides + credits, 1920×1080, 30 fps), with picture, wide-picture,
  bar-chart and quote slides
- `web/`: the page with the interactive Remotion Player, chapter buttons and the EN | ES switch (the MP4 is rendered to
  `out/` but not published)
- `public/img/`: period paintings, prints and photographs from Wikimedia Commons (public domain or CC0), credits in
  `credits.json`
- `public/audio/`: *Jiang He Shui* (River), a Chinese folk tune arranged by Huang Haihuai, played on the erhu by
  Zhang Peijian (CC BY-SA 4.0), first 160 seconds

There is no script in the Drive folder for this one. The facts come from the English Wikipedia articles *First Opium
War*, *Second Opium War*, *Canton System*, *Lin Zexu*, *Destruction of opium at Humen*, *Treaty of Nanking*,
*Convention of Peking* and *Old Summer Palace*. The figures on the chart (about 4,000 chests a year in 1800–1818,
about 20,000 in 1831, about 1,400 tonnes a year by 1838) are the ones given in *First Opium War*.

```sh
npm install
npm run studio     # edit in Remotion Studio
npm run render     # out/presentation.mp4
npm run still      # out/poster.jpg and out/poster-es.jpg
npm run build      # dist/ (web page + both posters; no MP4)
cd .. && ./build-site.sh && fly deploy --ha=false --remote-only   # the shared site, see ../README.md
```
