---
title: "グローバルな森林消失を衛星データで追う — Hansen et al. (2013) 再訪"
description: "Landsat時系列解析による世界森林変化マッピングの先駆的研究を、現在のCloud Native Geospatialの視点から読み解く。"
pubDate: 2026-12-31
tags: ["Forest Cover", "Remote Sensing", "Landsat", "Cloud Native"]
paper:
  title: "High-Resolution Global Maps of 21st-Century Forest Cover Change"
  authors: "Hansen, M.C., Potapov, P.V., Moore, R., et al."
  year: 2013
  journal: "Science"
  doi: "10.1126/science.1244693"
  url: "https://doi.org/10.1126/science.1244673"
draft: false
---

## この論文が重要な理由

2013年にHansenらが*Science*に発表したこの論文は、Landsatの全アーカイブを用いて2000〜2012年の世界森林変化を30mの解像度でマッピングした画期的な研究です。今でいう「大規模クラウド処理」の先駆けで、Google Earth Engineの商用化以前にこれをやり遂げたことに技術的な意味があります。

## 何を明らかにしたか

- 2000〜2012年の間に約2.3億haの森林が失われた
- 損失はブラジル（アマゾン）だけでなく、ロシア・カナダ・東南アジアでも顕著
- 特にボルネオの泥炭地林の消失が目立つ

```
Forest loss (2000-2012): ~230 million ha
Forest gain (2000-2012): ~80 million ha
Net change: −150 million ha
```

## Cloud Native Geo的な読み方

この研究が使ったデータパイプラインを現代的な手法で再現するとすれば：

1. **Landsat Collection 2** (USGS) — COG形式で公開済み
2. **STAC catalog** — `landsat-c2l2-sr` で検索可能
3. **処理環境** — Dask + Xarray でスケールアウト

Hansen et al.のデータ自体は[Global Forest Watch](https://globalforestwatch.org/)で今も更新されており、GeoTIFF / PMTiles 形式で配布されています。

## 日本への示唆

日本国内の森林変化についても同データを使った分析が可能で、林野庁の森林資源調査との比較は面白い研究トピックになりえます。GSI（国土地理院）の数値標高モデルと組み合わせた流域スケールの分析は、このサイトの集水域研究とも接続できそうです。

## 参考リンク

- [論文 DOI](https://doi.org/10.1126/science.1244673)
- [Global Forest Watch データポータル](https://globalforestwatch.org/dashboards/global/)
- [USGS STAC Catalog — Landsat C2](https://landsatonaws.com/)
