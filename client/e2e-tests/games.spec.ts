import { test, expect } from '@playwright/test';

test.describe('Game Listing and Navigation', () => {
  test('should display games with titles on index page', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the games to load using a more specific locator
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Check that games are displayed
    const gameCards = page.getByTestId('game-card');
    
    // Wait for at least one game card to be visible
    await expect(gameCards.first()).toBeVisible();
    
    // Check that we have at least one game
    expect(await gameCards.count()).toBeGreaterThan(0);
    
    // Check that each game card has a title
    await expect(gameCards.first().getByTestId('game-title')).toBeVisible();
    
    // Verify that game titles are not empty
    await expect(gameCards.first().getByTestId('game-title')).not.toBeEmpty();
  });

  test('should navigate to correct game details page when clicking on a game', async ({ page }) => {
    await page.goto('/');
    
    // Wait for games to load
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Get the first game card and its data attributes
    const firstGameCard = page.getByTestId('game-card').first();
    const gameId = await firstGameCard.getAttribute('data-game-id');
    const gameTitle = await firstGameCard.getAttribute('data-game-title');
    
    // Click on the first game
    await firstGameCard.click();
    
    // Verify we're on the correct game details page
    await expect(page).toHaveURL(`/game/${gameId}`);
    
    // Verify the game details page loads
    await expect(page.getByTestId('game-details')).toBeVisible();
    
    // Verify the title matches what we clicked on
    if (gameTitle) {
      await expect(page.getByTestId('game-details-title')).toHaveText(gameTitle);
    }
  });

  test('should display game details with all required information', async ({ page }) => {
    // Navigate to a specific game (we'll use game ID 1 as an example)
    await page.goto('/game/1');
    
    // Wait for game details to load
    await expect(page.getByTestId('game-details')).toBeVisible();
    
    // Check that the game title is present and not empty
    const gameTitle = page.getByTestId('game-details-title');
    await expect(gameTitle).toBeVisible();
    await expect(gameTitle).not.toBeEmpty();
    
    // Check that the game description is present and not empty
    const gameDescription = page.getByTestId('game-details-description');
    await expect(gameDescription).toBeVisible();
    await expect(gameDescription).not.toBeEmpty();
    
    // Check that either publisher or category (or both) are present
    const publisherExists = await page.getByTestId('game-details-publisher').isVisible();
    const categoryExists = await page.getByTestId('game-details-category').isVisible();
    expect(publisherExists || categoryExists).toBeTruthy();
    
    // If publisher exists, check it has content
    if (publisherExists) {
      await expect(page.getByTestId('game-details-publisher')).not.toBeEmpty();
    }
    
    // If category exists, check it has content
    if (categoryExists) {
      await expect(page.getByTestId('game-details-category')).not.toBeEmpty();
    }
  });

  test('should display a button to back the game', async ({ page }) => {
    await page.goto('/game/1');
    
    // Wait for game details to load
    await expect(page.getByTestId('game-details')).toBeVisible();
    
    // Check that the back game button is present
    const backButton = page.getByTestId('back-game-button');
    await expect(backButton).toBeVisible();
    await expect(backButton).toContainText('Support This Game');
    
    // Verify the button is clickable
    await expect(backButton).toBeEnabled();
  });

  test('should be able to navigate back to home from game details', async ({ page }) => {
    await page.goto('/game/1');
    
    // Wait for the page to load
    await expect(page.getByTestId('game-details')).toBeVisible();
    
    // Find and click the back to all games link using a more semantic locator
    const backLink = page.getByRole('link', { name: /back to all games/i });
    await expect(backLink).toBeVisible();
    await backLink.click();
    
    // Verify we're back on the home page
    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('games-grid')).toBeVisible();
  });

  test('should handle navigation to non-existent game gracefully', async ({ page }) => {
    // Navigate to a game that doesn't exist
    const response = await page.goto('/game/99999');
    
    // Check the response status or ensure the page loads without crashing
    expect(response?.status()).toBeLessThan(500);
    
    // The page should either show an error or handle it gracefully
    // We expect the page to not crash and still have a valid title
    await expect(page).toHaveTitle(/Game Details - Tailspin Toys/);
  });

  test('should display category and publisher filters', async ({ page }) => {
    await page.goto('/');
    
    // Wait for games to load
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Check that filter dropdowns are present
    const categoryFilter = page.getByTestId('category-filter');
    const publisherFilter = page.getByTestId('publisher-filter');
    
    await expect(categoryFilter).toBeVisible();
    await expect(publisherFilter).toBeVisible();
    
    // Verify filters have options
    expect(await categoryFilter.locator('option').count()).toBeGreaterThan(1);
    expect(await publisherFilter.locator('option').count()).toBeGreaterThan(1);
  });

  test('should filter games by category', async ({ page }) => {
    await page.goto('/');
    
    // Wait for games to load
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Get initial game count
    const initialCount = await page.getByTestId('game-card').count();
    expect(initialCount).toBeGreaterThan(0);
    
    // Select a category (not "All Categories")
    const categoryFilter = page.getByTestId('category-filter');
    await categoryFilter.selectOption({ index: 1 });
    
    // Wait for the games to update
    await page.waitForTimeout(500);
    
    // Get filtered game count
    const filteredCount = await page.getByTestId('game-card').count();
    
    // Verify games are displayed after filtering
    expect(filteredCount).toBeGreaterThan(0);
    
    // Verify clear filters button appears
    const clearButton = page.getByTestId('clear-filters');
    await expect(clearButton).toBeVisible();
  });

  test('should filter games by publisher', async ({ page }) => {
    await page.goto('/');
    
    // Wait for games to load
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Get initial game count
    const initialCount = await page.getByTestId('game-card').count();
    expect(initialCount).toBeGreaterThan(0);
    
    // Select a publisher (not "All Publishers")
    const publisherFilter = page.getByTestId('publisher-filter');
    await publisherFilter.selectOption({ index: 1 });
    
    // Wait for the games to update
    await page.waitForTimeout(500);
    
    // Get filtered game count
    const filteredCount = await page.getByTestId('game-card').count();
    
    // Verify games are displayed after filtering
    expect(filteredCount).toBeGreaterThan(0);
    
    // Verify clear filters button appears
    const clearButton = page.getByTestId('clear-filters');
    await expect(clearButton).toBeVisible();
  });

  test('should clear filters when clicking clear button', async ({ page }) => {
    await page.goto('/');
    
    // Wait for games to load
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Get initial game count
    const initialCount = await page.getByTestId('game-card').count();
    
    // Apply a category filter
    const categoryFilter = page.getByTestId('category-filter');
    await categoryFilter.selectOption({ index: 1 });
    
    // Wait for filtering
    await page.waitForTimeout(500);
    
    // Click clear filters
    const clearButton = page.getByTestId('clear-filters');
    await expect(clearButton).toBeVisible();
    await clearButton.click();
    
    // Wait for games to reload
    await page.waitForTimeout(500);
    
    // Verify we're back to the initial count
    const finalCount = await page.getByTestId('game-card').count();
    expect(finalCount).toBe(initialCount);
    
    // Verify clear button is no longer visible
    await expect(clearButton).not.toBeVisible();
  });

  test('should preserve filters in URL parameters', async ({ page }) => {
    await page.goto('/');
    
    // Wait for games to load
    const gamesGrid = page.getByTestId('games-grid');
    await expect(gamesGrid).toBeVisible();
    
    // Select a category
    const categoryFilter = page.getByTestId('category-filter');
    const categoryValue = await categoryFilter.locator('option').nth(1).getAttribute('value');
    await categoryFilter.selectOption({ index: 1 });
    
    // Wait for URL to update
    await page.waitForTimeout(500);
    
    // Verify URL contains category parameter
    expect(page.url()).toContain(`category=${categoryValue}`);
    
    // Select a publisher
    const publisherFilter = page.getByTestId('publisher-filter');
    const publisherValue = await publisherFilter.locator('option').nth(1).getAttribute('value');
    await publisherFilter.selectOption({ index: 1 });
    
    // Wait for URL to update
    await page.waitForTimeout(500);
    
    // Verify URL contains both parameters
    expect(page.url()).toContain(`category=${categoryValue}`);
    expect(page.url()).toContain(`publisher=${publisherValue}`);
  });
});
