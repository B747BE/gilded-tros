import { Item } from './item';
import { BACKSTAGE_ITEMS, LEGENDARY_ITEMS, SMELLY_ITEMS, WINE_ITEMS } from './const';

export const isGoodWine = (item: Item): boolean =>
    WINE_ITEMS.includes(item.name);

export const isLegendary = (item: Item): boolean =>
    LEGENDARY_ITEMS.includes(item.name);

export const isBackstagePass = (item: Item): boolean =>
    BACKSTAGE_ITEMS.includes(item.name);

export const isSmellyItem = (item: Item): boolean =>
    SMELLY_ITEMS.includes(item.name);
