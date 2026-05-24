import { Item } from '../item';
import { BASE_DEGRADATION, EXPIRED_DEGRADATION, MIN_QUALITY, SMELLY_MULTIPLIER } from '../const';
import { ItemStrategy } from './item-strategy';

export class SmellyStrategy implements ItemStrategy {
    update(item: Item): void {
        const degradation = (item.sellIn <= 0 ? EXPIRED_DEGRADATION : BASE_DEGRADATION) * SMELLY_MULTIPLIER;
        item.quality = Math.max(item.quality + degradation, MIN_QUALITY);
        item.sellIn--;
    }
}
