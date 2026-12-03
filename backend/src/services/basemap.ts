import { open } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PMTiles } from 'pmtiles';
import metadata from '../../assets/basemap.json' with { type: 'json' };
const sourceFile = fileURLToPath(new URL('../../assets/world.pmtiles', import.meta.url));
export const basemapFile = existsSync(sourceFile)
  ? sourceFile
  : fileURLToPath(new URL('../../../assets/world.pmtiles', import.meta.url));
export const basemapInfo = {
  id: 'natural-earth',
  format: 'pmtiles',
  url: '/api/v1/map/world.pmtiles',
  styleUrl: '/api/v1/map/style.json',
  minZoom: 0,
  maxZoom: 5,
  bounds: [-180, -85, 180, 85],
  attribution: metadata.attribution,
  licenseUrl: metadata.licenseUrl,
  updatedAt: metadata.updatedAt,
  stale: false,
};
export const basemapStyle = {
  version: 8,
  name: 'Hommik offline world',
  sources: {
    countries: {
      type: 'vector',
      tiles: ['/api/v1/map/tiles/{z}/{x}/{y}.mvt'],
      minzoom: 0,
      maxzoom: 5,
      attribution: metadata.attribution,
    },
  },
  layers: [
    { id: 'ocean', type: 'background', paint: { 'background-color': '#dce8ee' } },
    {
      id: 'land',
      type: 'fill',
      source: 'countries',
      'source-layer': 'countries',
      paint: { 'fill-color': '#edf0e7' },
    },
    {
      id: 'borders',
      type: 'line',
      source: 'countries',
      'source-layer': 'countries',
      paint: { 'line-color': '#9aa99e', 'line-width': 0.6 },
    },
  ],
};
export const basemapArchive = new PMTiles({
  getKey: () => metadata.archiveSha256,
  async getBytes(offset, length, signal) {
    signal?.throwIfAborted();
    const handle = await open(basemapFile, 'r');
    try {
      const buffer = new Uint8Array(length);
      const { bytesRead } = await handle.read(buffer, 0, length, offset);
      return { data: buffer.slice(0, bytesRead).buffer };
    } finally {
      await handle.close();
    }
  },
});
