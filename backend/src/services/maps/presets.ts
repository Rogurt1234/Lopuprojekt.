import type { BBox } from '../../api/v4-types.js';
export const mapPresets: {
  id: string;
  name_et: string;
  name_en: string;
  name_ru: string;
  bbox: BBox;
  zoom: number;
}[] = [
  {
    id: 'baltic',
    name_ru: 'Балтийское море',
    name_et: 'LÃ¤Ã¤nemeri',
    name_en: 'Baltic Sea',
    bbox: [9, 53, 32, 66],
    zoom: 4,
  },
  {
    id: 'europe',
    name_ru: 'Европа',
    name_et: 'Euroopa',
    name_en: 'Europe',
    bbox: [-25, 34, 45, 72],
    zoom: 3,
  },
  {
    id: 'middle-east',
    name_ru: 'Ближний Восток',
    name_et: 'LÃ¤his-Ida',
    name_en: 'Middle East',
    bbox: [25, 12, 65, 43],
    zoom: 4,
  },
  {
    id: 'east-asia',
    name_ru: 'Восточная Азия',
    name_et: 'Ida-Aasia',
    name_en: 'East Asia',
    bbox: [95, -12, 155, 55],
    zoom: 3,
  },
  {
    id: 'americas',
    name_ru: 'Америка',
    name_et: 'Ameerika',
    name_en: 'Americas',
    bbox: [-170, -60, -30, 75],
    zoom: 2,
  },
  {
    id: 'world',
    name_ru: 'Мир',
    name_et: 'Maailm',
    name_en: 'World',
    bbox: [-180, -90, 180, 90],
    zoom: 1,
  },
];
