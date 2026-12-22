import { expect } from "@playwright/test";
import { runComponentSuite } from "../harness";
runComponentSuite("data-table", {
  async interact(root) {
    const sites = root.locator('[data-example="0"]'),
      books = root.locator('[data-example="1"]');
    const page = sites.getByLabel("Select current page");
    await sites.getByLabel("Select Saddle").check();
    await expect(page).toHaveJSProperty("indeterminate", true);
    await page.check();
    await expect(sites.locator("output")).toHaveText("4 results · 2 selected");
    await sites.getByText("Next").click();
    await expect(page).not.toBeChecked();
    await expect(sites.locator("tbody")).toContainText("Pine");
    await sites.getByText("Select all 4 matching").click();
    await expect(sites.locator("output")).toContainText("4 selected");
    await sites.getByText("Columns", { exact: true }).click();
    await sites.getByLabel("Km", { exact: true }).uncheck();
    await expect(sites.locator("thead th")).toHaveCount(2);
    await sites.getByLabel("Filter sites").fill("sad");
    await expect(sites.getByLabel("Select Saddle")).toBeChecked();
    await expect(sites.locator("output")).toHaveText("1 result · 4 selected");
    await sites.getByLabel("Filter sites").fill("16");
    await expect(sites.getByText("No sites")).toBeVisible();
    await expect(books.getByLabel("Select B2")).toBeChecked();
    await books.getByLabel("Select B2").uncheck();
    await books.getByLabel("Search books").fill("2016");
    await expect(books.locator("tbody")).toContainText("Tide Atlas");
    await expect(books.locator("output")).toHaveText("1 result · 0 selected");
    await expect(
      root.locator('[data-example="2"]').getByText("No books"),
    ).toBeVisible();
  },
  async keyboard(root) {
    const sites = root.locator('[data-example="0"]');
    const sort = sites.getByRole("button", { name: /Sort by Visits/ });
    await sort.focus();
    await sort.press("Enter");
    await expect(sort).toHaveAccessibleName("Sort by Visits, descending");
    await expect(sites.locator('th[aria-sort="ascending"]')).toContainText(
      "Visits",
    );
    await expect(sites.locator("tbody tr").first()).toContainText("Bay");
    await sort.press("Space");
    await expect(sites.locator("tbody tr").first()).toContainText("Pine");
    await expect(sort).toBeFocused();
    const books = root.locator('[data-example="1"]');
    await sites
      .getByRole("button", { name: "Sort by Km, ascending" })
      .press("Enter");
    await expect(sites.locator("tbody tr").first()).toContainText("Ledge");
    await expect(sites.locator("tbody tr").last()).toContainText("Pine");
    const year = books.getByRole("button", { name: /Sort by Published/ });
    await year.press("Enter");
    await year.press("Enter");
    await expect(books.locator("tbody tr").first()).toContainText(
      "Cold Rivers",
    );
  },
});
