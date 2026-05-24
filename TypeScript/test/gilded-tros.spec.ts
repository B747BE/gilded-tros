import { Item } from '../src/item';
import { GildedTros } from '../src/gilded-tros';
import { SMELLY_ITEMS } from '../src/const';

describe('Normal items', () => {
    it('decreases quality and sellIn by 1 before sell date', () => {
        const items = [new Item('Ring of Cleansening Code', 10, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(19);
        expect(items[0].sellIn).toBe(9);
    });

    it('decreases sellIn by 1 after sell date', () => {
        const items = [new Item('Ring of Cleansening Code', 0, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].sellIn).toBe(-1);
    });

    it('decreases quality by 2 after sell date', () => {
        const items = [new Item('Ring of Cleansening Code', 0, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(18);
    });

    it('never has negative quality', () => {
        const items = [new Item('Ring of Cleansening Code', 10, 0)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(0);
    });

    it('correctly updates a normal item over multiple days', () => {
        const items = [new Item('Ring of Cleansening Code', 2, 10)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality(); // day 1
        gildedTros.updateQuality(); // day 2
        gildedTros.updateQuality(); // day 3

        expect(items[0].sellIn).toBe(-1);
        expect(items[0].quality).toBe(6);
    });
});

describe('Wine items', () => {
    it('increases quality by 1 before sell date', () => {
        const items = [new Item('Good Wine', 10, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(21);
    });

    it('increases quality by 2 after sell date', () => {
        const items = [new Item('Good Wine', 0, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(22);
    });

    it('never increases quality above 50', () => {
        const items = [new Item('Good Wine', 10, 50)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(50);
    });

    it('decreases sellIn by 1', () => {
        const items = [new Item('Good Wine', 10, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].sellIn).toBe(9);
    });
});

describe('Backstage passes', () => {
    it('increases quality by 1 when more than 10 days left', () => {
        const items = [new Item('Backstage passes for Re:Factor', 15, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(21);
    });

    it('increases quality by 2 when 10 days or less left', () => {
        const items = [new Item('Backstage passes for Re:Factor', 10, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(22);
    });

    it('increases quality by 3 when 5 days or less left', () => {
        const items = [new Item('Backstage passes for Re:Factor', 5, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(23);
    });

    it('drops quality to 0 after the conference', () => {
        const items = [new Item('Backstage passes for Re:Factor', 0, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(0);
    });

    it('never increases quality above 50', () => {
        const items = [new Item('Backstage passes for Re:Factor', 5, 50)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(50);
    });

    it('decreases sellIn by 1', () => {
        const items = [new Item('Backstage passes for Re:Factor', 15, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].sellIn).toBe(14);
    });
});

describe('Legendary item(s) - B-DAWG Keychain', () => {
    it('does not decrease quality', () => {
        const items = [new Item('B-DAWG Keychain', 10, 80)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(80);
    });

    it('does not decrease sellIn', () => {
        const items = [new Item('B-DAWG Keychain', 10, 80)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].sellIn).toBe(10);
    });

    it('always has quality 80', () => {
        const items = [new Item('B-DAWG Keychain', 0, 80)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(80);
    });

    it('corrects quality to 80 if initialized incorrectly', () => {
        const items = [new Item('B-DAWG Keychain', 10, 50)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(80);
    });

    it('keeps legendary item unchanged over multiple days', () => {
        const items = [new Item('B-DAWG Keychain', 5, 80)];
        const gildedTros = new GildedTros(items);

        for (let i = 0; i < 10; i++) {
            gildedTros.updateQuality();
        }

        expect(items[0].sellIn).toBe(5);
        expect(items[0].quality).toBe(80);
    });
});

describe('Smelly items', () => {
    it('decreases quality by 2 before sell date', () => {
        const items = [new Item('Duplicate Code', 10, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(18);
        expect(items[0].sellIn).toBe(9);
    });

    it('decreases quality by 4 after sell date', () => {
        const items = [new Item('Duplicate Code', 0, 20)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(16);
        expect(items[0].sellIn).toBe(-1);
    });

    it('never has negative quality', () => {
        const items = [new Item('Duplicate Code', 10, 1)];
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        expect(items[0].quality).toBe(0);
    });

    it('applies smelly behavior to all smelly item names', () => {
        const items = SMELLY_ITEMS.map(itemName => new Item(itemName, 10, 20));
        const gildedTros = new GildedTros(items);

        gildedTros.updateQuality();

        items.forEach(item => {
            expect(item.quality).toBe(18);
        });
    });
});
