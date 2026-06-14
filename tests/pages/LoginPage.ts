import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    async goto(): Promise<void> {

        await this.page.goto(
            'https://dev-hospital.shampanlab.com/'
        );
    }

    async login(
        username: string,
        password: string
    ): Promise<void> {

        await this.goto();

        await this.page.fill(
            '#UserName',
            username
        );

        await this.page.fill(
            '#Password',
            password
        );

        await this.page.click(
            'button[type="submit"]'
        );
    }

    async logout(): Promise<void> {

        await this.page.click(
            '#userMenu'
        );

        await this.page.click(
            'text=Logout'
        );
    }
}