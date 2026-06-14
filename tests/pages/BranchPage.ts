import { Page } from '@playwright/test';

export class BranchPage {
    constructor(private page: Page) {}

    async selectBranch(branchCode: string): Promise<void> {
        // Wait for the modal to appear
        const modalTitle = this.page.locator('h4:has-text("Select Branch")');
        await modalTitle.waitFor({ state: 'visible', timeout: 15000 });

        // Branch rows
        const branchRow = this.page.locator(`tbody#tbdBranchProfiles tr`);
        
        // Wait for all rows to be rendered
        await branchRow.first().waitFor({ state: 'visible', timeout: 15000 });

        // Find row containing the branchCode text
        const targetRow = branchRow.filter({ hasText: branchCode });
        await targetRow.first().waitFor({ state: 'visible', timeout: 10000 });

        // Double click the branch code cell
        await targetRow.locator('td').first().dblclick();

        // Wait for modal to disappear
        await modalTitle.waitFor({ state: 'hidden', timeout: 15000 });
    }
}