import { Item } from '../item';
import { BACKSTAGE_BONUS_THRESHOLD, BACKSTAGE_SUPER_BONUS_THRESHOLD, MAX_QUALITY, MIN_QUALITY } from '../const';
import { ItemStrategy } from './item-strategy';

export class BackstagePassStrategy implements ItemStrategy {
    update(item: Item): void {
        if (item.sellIn <= 0) {
            item.quality = MIN_QUALITY;
        } else {
            item.quality = Math.min(item.quality + this.qualityIncrease(item.sellIn), MAX_QUALITY);
        }
        item.sellIn--;
    }

    private qualityIncrease(sellIn: number): number {
        if (sellIn <= BACKSTAGE_SUPER_BONUS_THRESHOLD) return 3;
        if (sellIn <= BACKSTAGE_BONUS_THRESHOLD) return 2;
        return 1;
    }
}
