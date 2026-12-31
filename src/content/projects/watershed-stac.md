---
title: "Watershed Delineation Open Data Catalog"
description: "Interactive STAC browser for watershed boundary datasets derived from open DEM sources across Japan."
pubDate: 2026-12-01
tags: ["STAC", "Watershed", "COG", "DEM"]
featured: true
stacUrl: "/stac"
githubUrl: "https://github.com/isewasabi/watershed-stac"
draft: false
---

## Overview

Building an open, cloud-native catalog of watershed boundary datasets for Japan, derived from open DEM sources. This project explores the intersection of hydrological analysis, STAC metadata standards, and interactive spatial data publishing.

## Methods

- **Flow direction**: D8 and D-inf algorithms
- **DEM sources**: SRTM (30m), ALOS World 3D (5m), GSI Digital Elevation Model (5m)
- **Output format**: Cloud-Optimized GeoTIFF (COG)
- **Catalog**: STAC 1.0 compliant, hosted on S3

## Standards Used

- STAC 1.0
- OGC API — Features
- PMTiles for vector tile delivery
