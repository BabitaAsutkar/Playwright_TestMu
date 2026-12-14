import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class SimpleFormDemo extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        // Using user-facing locators matching the Simple Form Demo page snapshot
        this.UserMSg = page.getByPlaceholder("Please enter your Message");
        this.GetCheckedValue = page.getByRole("button", { name: "Get Checked Value" });
        this.Message = page.locator("#message");
       
    }

    async clickOnUserMSG(message) {
        await this.UserMSg.fill(message);
    }

    async ClickOnGCV() {
        await this.GetCheckedValue.click();
    }

    async ConfirmMessage(expectedMessage) {
       
        await expect(this.Message).toHaveText(expectedMessage);
         await expect(this.Message).toBeVisible();
    }
}
