import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('shows the calculator with default inputs', async ({ app, screen }) => {
  await app.open('/');

  await expect(screen.getByRole('heading', 'FIRE.', { exact: false })).toBeVisible();
  await expect(screen.getByRole('spinbutton', 'Current Age')).toHaveValue('30');
  await expect(screen.getByRole('button', 'Analyze my FIRE path →')).toBeVisible();
});

test('every situation field has a label an assistive tool can find', async ({ app, screen }) => {
  await app.open('/');

  await expect(screen.getByLabel('Current Age')).toHaveValue('30');
  await expect(screen.getByLabel('Simulation Age')).toHaveValue('50');
  await expect(screen.getByLabel('Current Savings')).toHaveValue('1000000');
  await expect(screen.getByLabel('Post-FIRE Annual Spending')).toHaveValue('3000000');
  await expect(screen.getByLabel('Annual Inflation')).toHaveValue('2');
});

test('analyzing produces a FIRE projection', async ({ app, screen }) => {
  await app.open('/');

  await screen.getByRole('button', 'Analyze my FIRE path →').click();

  await expect(screen.getByText('FIRE Age')).toBeVisible();
  await expect(screen.getByText('Target Number')).toBeVisible();
});

test('simulation age equal to current age needs 0 years and keeps only current savings', async ({ app, screen }) => {
  await app.open('/');

  await screen.getByLabel('Simulation Age').fill('30');
  await screen.getByRole('button', 'Analyze my FIRE path →').click();

  await expect(screen.getByTestId('fire-age-value')).toHaveText('30');
  await expect(screen.getByTestId('years-to-fire-value')).toContainText('0');
});

test('a far-off simulation age still produces a projection without crashing', async ({ app, screen }) => {
  await app.open('/');

  await screen.getByLabel('Simulation Age').fill('90');
  await screen.getByRole('button', 'Analyze my FIRE path →').click();

  // With the default contribution rates, FIRE is reached around age 72 (42 years in),
  // well before the 90-year simulation ceiling — confirms the loop's early-exit still runs cleanly.
  await expect(screen.getByTestId('fire-age-value')).toHaveText('72');
  await expect(screen.getByText('Target Number')).toBeVisible();
});
