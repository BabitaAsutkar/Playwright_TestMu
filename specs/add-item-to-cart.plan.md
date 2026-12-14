# Test Plan: Add an Item to the Cart

## Objective

Verify that a shopper can select a product, add it to the cart, and see the correct item and price in the cart.

## Preconditions

- Open `https://demoblaze.com/`.
- Start with a fresh browser context or clear the cart before the test.
- Use the available product **Samsung galaxy s6** at **$360**.

## Test Steps

1. Navigate to `https://demoblaze.com/`.
   - Expected: The Product Store home page loads and the product list is visible.
2. Select the **Samsung galaxy s6** product link.
   - Expected: The product detail page opens and shows the product name and price `$360`.
3. Click **Add to cart**.
   - Expected: A confirmation dialog appears stating that the product was added.
4. Accept the confirmation dialog.
   - Expected: The product remains available to review and no error is shown.
5. Click the **Cart** navigation link.
   - Expected: The Cart page opens and contains one row for **Samsung galaxy s6** with price `$360`.
6. Verify the cart total.
   - Expected: The total is `$360`, matching the single item price.

## Cleanup

- Remove the item from the cart, if supported, or use a new browser context for the next test.

## Acceptance Criteria

- The product detail page is reachable from the home page.
- The add-to-cart confirmation is displayed.
- The cart contains exactly one Samsung galaxy s6 item.
- The displayed item price and cart total are both `$360`.
- No unexpected error, duplicate item, or empty-cart state is displayed.
