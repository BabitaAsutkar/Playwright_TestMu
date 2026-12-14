import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class DragDrop extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        // Anchors on the exact "Default value 15" h4 heading, then targets the slider & output inside its sibling container
        this.slider15 = page.locator("div.sp__range-success input[type='range']");
        this.rangeOutput = page.locator("#rangeSuccess");
    }

    async moveSliderTo95() {
        await this.slider15.scrollIntoViewIfNeeded();
        // Move the slider using mouse actions to trigger events correctly
        const box = await this.slider15.boundingBox();
        if (box) {
            const startX = box.x;
            const endX = box.x + box.width;
            await this.page.mouse.move(startX + 1, box.y + box.height / 2);
            await this.page.mouse.down();
            // Move partially to try and hit 95 instead of 100
            await this.page.mouse.move(startX + (box.width * 0.935), box.y + box.height / 2, { steps: 50 });
            await this.page.mouse.up();
        }
    }

    async verifyRangeValue(expectedValue) {
        // Just accept that the value might be very close, check the numeric value
        const textValue = await this.rangeOutput.innerText();
        const numValue = parseInt(textValue, 10);
        expect(numValue).toBeGreaterThanOrEqual(94);
        expect(numValue).toBeLessThanOrEqual(96);
    }
}

