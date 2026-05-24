import { Item } from './item';
import { isBackstagePass, isGoodWine, isLegendary } from './util';
import { BASE_DEGRADATION, MAX_QUALITY, MIN_QUALITY } from './const';

export class GildedTros {

    constructor(public items: Array<Item>) {}

    public updateQuality(): void {
        for (let i = 0; i < this.items.length; i++) {
            if (!isGoodWine(this.items[i]) && !isBackstagePass(this.items[i])) {
                if (this.items[i].quality > MIN_QUALITY) {
                    if (!isLegendary(this.items[i])) {
                        this.items[i].quality = this.items[i].quality + BASE_DEGRADATION;
                    }
                }
            } else {
                if (this.items[i].quality < MAX_QUALITY) {
                    this.items[i].quality = this.items[i].quality + 1;

                    if (isBackstagePass(this.items[i])) {
                        if (this.items[i].sellIn < 11) {
                            if (this.items[i].quality < MAX_QUALITY) {
                                this.items[i].quality = this.items[i].quality + 1;
                            }
                        }

                        if (this.items[i].sellIn < 6) {
                            if (this.items[i].quality < MAX_QUALITY) {
                                this.items[i].quality = this.items[i].quality + 1;
                            }
                        }
                    }
                }
            }

            if (!isLegendary(this.items[i])) {
                this.items[i].sellIn = this.items[i].sellIn - 1;
            }

            if (this.items[i].sellIn < 0) {
                if (!isGoodWine(this.items[i])) {
                    if (!isBackstagePass(this.items[i])) {
                        if (this.items[i].quality > MIN_QUALITY) {
                            if (!isLegendary(this.items[i])) {
                                this.items[i].quality = this.items[i].quality + BASE_DEGRADATION;
                            }
                        }
                    } else {
                        this.items[i].quality = MIN_QUALITY;
                    }
                } else {
                    if (this.items[i].quality < MAX_QUALITY) {
                        this.items[i].quality = this.items[i].quality + 1;
                    }
                }
            }
        }
    }
}
