import { test, expect } from "@playwright/test";
import { HomePage } from "../Pages/HomePage.js";
import { SimpleFormDemo } from "../Pages/SimpleFormDemo.js";

test.describe("Simple Form Demo", () => {
    test("Simple Form Demo message", async ({ page }) => {
        const HP = new HomePage(page);
        const SFD = new SimpleFormDemo(page);
        const message = "Welcome to TestMu AI";
        await HP.gotoApp();
        await HP.ClickOnSDM();
       // String message="Welcome to TestMu A";
       await page.waitForTimeout(3000);
        await SFD.clickOnUserMSG(message);
        await SFD.ClickOnGCV();
        await SFD.ConfirmMessage(message);


    })
})