import { Item } from './item';
import { isBackstagePass, isGoodWine, isLegendary, isSmellyItem } from './util';
import { BACKSTAGE_BONUS_THRESHOLD, BACKSTAGE_SUPER_BONUS_THRESHOLD, BASE_DEGRADATION, EXPIRED_DEGRADATION, MAX_QUALITY, MIN_QUALITY, SMELLY_MULTIPLIER } from './const';

export class GildedTros {

    constructor(public items: Array<Item>) {}

    public updateQuality(): void {
        for (const item of this.items) {
            if (isLegendary(item)) {
                continue;
            }
            this.updateItem(item);
        }
    }

    private updateItem(item: Item): void {
        if (isBackstagePass(item) && item.sellIn <= 0) {
            item.quality = MIN_QUALITY;
        } else {
            this.updateQualityValue(item, this.getQualityChange(item));
        }
        item.sellIn--;
    }

    private getQualityChange(item: Item): number {
        if (isGoodWine(item)) {
            return item.sellIn <= 0 ? 2 : 1;
        }

        if (isBackstagePass(item)) {
            return this.getBackstageQualityIncrease(item);
        }

        if (isSmellyItem(item)) {
            return item.sellIn <= 0
                ? EXPIRED_DEGRADATION * SMELLY_MULTIPLIER
                : BASE_DEGRADATION * SMELLY_MULTIPLIER;
        }

        return item.sellIn <= 0
            ? EXPIRED_DEGRADATION
            : BASE_DEGRADATION;
    }

    private getBackstageQualityIncrease(item: Item): number {
        let increase = 1;

        if (item.sellIn <= BACKSTAGE_BONUS_THRESHOLD) {
            increase++;
        }

        if (item.sellIn <= BACKSTAGE_SUPER_BONUS_THRESHOLD) {
            increase++;
        }

        return increase;
    }

    private updateQualityValue(item: Item, amount: number): void {
        item.quality = Math.min(Math.max(item.quality + amount, MIN_QUALITY), MAX_QUALITY);
    }
}
