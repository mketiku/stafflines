import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, provide) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));
    await provide(page);
    expect(
      pageErrors.map((e) => e.message),
      'Unexpected uncaught page errors'
    ).toEqual([]);
  },
});

export { expect };
