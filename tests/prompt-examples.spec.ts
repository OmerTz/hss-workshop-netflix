import { test, expect } from '@playwright/test';

test.describe('Prompt Engineering Examples', () => {
  test('should render all 5 examples on the prompt examples screen', async ({ page }) => {
    // Navigate to the app
    await page.goto('/');

    // Wait for app to load and select a profile if needed
    await page.waitForTimeout(2000);

    // Check if we need to select a profile
    const profileSelector = await page.locator('text=Who is watching?').isVisible({ timeout: 3000 }).catch(() => false);
    if (profileSelector) {
      // Click first profile
      await page.click('[data-testid="profile-option"]').catch(() => {
        // If no testid, try clicking any visible profile
        page.click('text=/User|Profile/i').catch(() => {});
      });
      await page.waitForTimeout(1000);
    }

    // Navigate to profile tab
    await page.click('text=My Netflix').catch(() => {
      // Alternative navigation if text doesn't work
      page.click('[aria-label="My Netflix"]').catch(() => {});
    });

    await page.waitForTimeout(1000);

    // Click on Prompt Engineering Examples menu item
    await page.click('text=Prompt Engineering Examples');

    // Wait for examples screen to load
    await page.waitForTimeout(1000);

    // Verify we're on the examples screen
    await expect(page.locator('text=Prompt Engineering Examples')).toBeVisible();
    await expect(page.locator('text=How Context & MCPs Prevent Hallucinations')).toBeVisible();

    // Verify all 5 examples are rendered
    await expect(page.locator('text=Example 1: Finding Confusing Assets')).toBeVisible();
    await expect(page.locator('text=Example 2: Context-Aware Code Navigation')).toBeVisible();
    await expect(page.locator('text=Example 3: Supervised Task Execution')).toBeVisible();
    await expect(page.locator('text=Example 4: MCP-Enhanced vs Plain Operations')).toBeVisible();
    await expect(page.locator('text=Example 5: Hallucination Prevention via Explicit Validation')).toBeVisible();
  });

  test('should expand Example 1 and show plain vs engineered scenarios', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2000);

    // Navigate through profile selection if needed
    const profileSelector = await page.locator('text=Who is watching?').isVisible({ timeout: 3000 }).catch(() => false);
    if (profileSelector) {
      await page.click('[data-testid="profile-option"]').catch(() => {
        page.click('text=/User|Profile/i').catch(() => {});
      });
      await page.waitForTimeout(1000);
    }

    await page.click('text=My Netflix').catch(() => {
      page.click('[aria-label="My Netflix"]').catch(() => {});
    });
    await page.waitForTimeout(1000);

    await page.click('text=Prompt Engineering Examples');
    await page.waitForTimeout(1000);

    // Click on Example 1 to expand it
    await page.click('text=Example 1: Finding Confusing Assets');
    await page.waitForTimeout(500);

    // Verify plain scenario is visible
    await expect(page.locator('text=Plain Prompt Scenario:')).toBeVisible();
    await expect(page.locator('text=❌ PLAIN PROMPT APPROACH:')).toBeVisible();

    // Verify engineered scenario is visible
    await expect(page.locator('text=Engineered Prompt Scenario:')).toBeVisible();
    await expect(page.locator('text=✅ ENGINEERED PROMPT APPROACH:')).toBeVisible();

    // Verify key techniques are listed
    await expect(page.locator('text=Key Techniques:')).toBeVisible();
    await expect(page.locator('text=Glob MCP')).toBeVisible();
  });

  test('should show all examples with correct techniques', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2000);

    const profileSelector = await page.locator('text=Who is watching?').isVisible({ timeout: 3000 }).catch(() => false);
    if (profileSelector) {
      await page.click('[data-testid="profile-option"]').catch(() => {
        page.click('text=/User|Profile/i').catch(() => {});
      });
      await page.waitForTimeout(1000);
    }

    await page.click('text=My Netflix').catch(() => {
      page.click('[aria-label="My Netflix"]').catch(() => {});
    });
    await page.waitForTimeout(1000);

    await page.click('text=Prompt Engineering Examples');
    await page.waitForTimeout(1000);

    // Test each example
    const examples = [
      { title: 'Example 1: Finding Confusing Assets', technique: 'Glob MCP' },
      { title: 'Example 2: Context-Aware Code Navigation', technique: 'Grep MCP' },
      { title: 'Example 3: Supervised Task Execution', technique: 'TodoWrite MCP' },
      { title: 'Example 4: MCP-Enhanced vs Plain Operations', technique: 'Read MCP' },
      { title: 'Example 5: Hallucination Prevention via Explicit Validation', technique: 'Multi-source Validation' },
    ];

    for (const example of examples) {
      // Click to expand
      await page.click(`text=${example.title}`);
      await page.waitForTimeout(300);

      // Verify technique is mentioned
      await expect(page.locator(`text=${example.technique}`)).toBeVisible();

      // Click again to collapse
      await page.click(`text=${example.title}`);
      await page.waitForTimeout(300);
    }
  });

  test('should display key takeaways section', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2000);

    const profileSelector = await page.locator('text=Who is watching?').isVisible({ timeout: 3000 }).catch(() => false);
    if (profileSelector) {
      await page.click('[data-testid="profile-option"]').catch(() => {
        page.click('text=/User|Profile/i').catch(() => {});
      });
      await page.waitForTimeout(1000);
    }

    await page.click('text=My Netflix').catch(() => {
      page.click('[aria-label="My Netflix"]').catch(() => {});
    });
    await page.waitForTimeout(1000);

    await page.click('text=Prompt Engineering Examples');
    await page.waitForTimeout(1000);

    // Scroll to bottom to see key takeaways
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    // Verify key takeaways section
    await expect(page.locator('text=Key Takeaways')).toBeVisible();
    await expect(page.locator('text=/Always use MCPs/i')).toBeVisible();
    await expect(page.locator('text=/Never hallucinate/i')).toBeVisible();
  });

  test('should navigate back from examples screen', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2000);

    const profileSelector = await page.locator('text=Who is watching?').isVisible({ timeout: 3000 }).catch(() => false);
    if (profileSelector) {
      await page.click('[data-testid="profile-option"]').catch(() => {
        page.click('text=/User|Profile/i').catch(() => {});
      });
      await page.waitForTimeout(1000);
    }

    await page.click('text=My Netflix').catch(() => {
      page.click('[aria-label="My Netflix"]').catch(() => {});
    });
    await page.waitForTimeout(1000);

    await page.click('text=Prompt Engineering Examples');
    await page.waitForTimeout(1000);

    // Verify we're on examples screen
    await expect(page.locator('text=How Context & MCPs Prevent Hallucinations')).toBeVisible();

    // Click back button
    await page.click('text=← Back');
    await page.waitForTimeout(1000);

    // Verify we're back on profile screen
    await expect(page.locator('text=My Netflix')).toBeVisible();
  });
});
