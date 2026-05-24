import { Item } from '../item';
import { LEGENDARY_QUALITY } from '../const';
import { ItemStrategy } from './item-strategy';

export class LegendaryStrategy implements ItemStrategy {
    update(item: Item): void {
        item.quality = LEGENDARY_QUALITY;
    }
}
