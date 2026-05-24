import { Item } from './item';
import { isBackstagePass, isGoodWine, isLegendary, isSmellyItem } from './util';
import { BackstagePassStrategy, ItemStrategy, LegendaryStrategy, NormalStrategy, SmellyStrategy, WineStrategy } from './strategies';

export class GildedTros {

    constructor(public items: Array<Item>) {}

    public updateQuality(): void {
        for (const item of this.items) {
            this.resolveStrategy(item).update(item);
        }
    }

    private resolveStrategy(item: Item): ItemStrategy {
        if (isLegendary(item)) {
            return new LegendaryStrategy();
        }
        if (isGoodWine(item)) {
            return new WineStrategy();
        }
        if (isBackstagePass(item)) {
            return new BackstagePassStrategy();
        }
        if (isSmellyItem(item)) {
            return new SmellyStrategy();
        }
        return new NormalStrategy();
    }
}
