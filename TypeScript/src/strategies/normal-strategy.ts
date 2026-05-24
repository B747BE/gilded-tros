import { Item } from '../item';
import { BASE_DEGRADATION, EXPIRED_DEGRADATION, MIN_QUALITY } from '../const';
import { ItemStrategy } from './item-strategy';

export class NormalStrategy implements ItemStrategy {
    update(item: Item): void {
        const degradation = item.sellIn <= 0 ? EXPIRED_DEGRADATION : BASE_DEGRADATION;
        item.quality = Math.max(item.quality + degradation, MIN_QUALITY);
        item.sellIn--;
    }
}
