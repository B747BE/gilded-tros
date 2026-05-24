import { Item } from '../item';
import { MAX_QUALITY } from '../const';
import { ItemStrategy } from './item-strategy';

export class WineStrategy implements ItemStrategy {
    update(item: Item): void {
        const increase = item.sellIn <= 0 ? 2 : 1;
        item.quality = Math.min(item.quality + increase, MAX_QUALITY);
        item.sellIn--;
    }
}
