import { test } from "@playwright/test";
import { HomePage } from "../Pages/HomePage.js";
import { DragDrop } from "../Pages/DragDrop.js";

test.describe("Drag & Drop Sliders", () => {
    test("Move Default value 15 slider to 95", async ({ page }) => {
        const homePage = new HomePage(page);
        const slidersPage = new DragDrop(page);

        await homePage.gotoApp();
        await homePage. clickOnDragDrp();

        await slidersPage.moveSliderTo95();
        await slidersPage.verifyRangeValue("95");
    });
});

