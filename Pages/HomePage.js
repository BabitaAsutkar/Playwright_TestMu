import { BasePage } from "./BasePage.js";

export class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.SimpleFormDemo = page.getByText('Simple Form Demo');
             this.dragDropSlidersLink = page.getByRole("link", {
            name: "Drag & Drop Sliders",
            exact: true
        });
    }

    async gotoApp() {
        await this.page.goto('https://www.testmuai.com/selenium-playground/ ');
    }

    async ClickOnSDM() {
        await this.SimpleFormDemo.click();
    }
    async clickOnDragDrp(){
        await this.dragDropSlidersLink.click();
    }
}



