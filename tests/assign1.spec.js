import { test, expect } from '@playwright/test';

test('assignment1', async ({ page }) => {
    const email = 'asss292@yopmail.com';
    const password = 'Password@188';
    const eventTitle = 'Test Event4';
  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await page.getByPlaceholder('you@email.com').fill(email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();


  await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
  await page.locator('#event-title-input').fill(eventTitle);
  await page.locator('#admin-event-form textarea').fill('First booking for the day');
  await page.getByLabel('Category*').selectOption('Concert');
  await page.getByRole('textbox', { name: 'City*' }).click();
  await page.getByRole('textbox', { name: 'City*' }).fill('oyo');
  //await page.getByRole('textbox', { name: 'Venue*' }).fill('88 ');
  //await page.getByRole('textbox', { name: 'Venue*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Venue*' }).fill('88 Afolabi Bodija Ibadan');
  await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('100');
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('64');
  await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2027-12-12T12:00');
  await page.getByTestId('add-event-btn').click();
  await page.getByTestId('nav-events').click();
  await page.locator('div').filter({ hasText: 'FestivalFeaturedDilli Diwali' }).nth(1).click();
  await expect(page.getByRole('link', { name: 'Dilli Diwali Mela' })).toBeVisible();
 await page.locator('div').filter({ hasText: eventTitle});
 await expect(page.getByRole('link', { name: eventTitle })).toBeVisible({timeout: 10000});
  await page.getByRole('link', { name: eventTitle }).getByText('64 seats available').toBeVisible();

});
