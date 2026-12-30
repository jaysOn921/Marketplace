import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import i18n from '../i18n';
import { mockApi, renderApp } from '../test/utils';

afterEach(async () => {
  await i18n.changeLanguage('en');
  localStorage.clear();
});

describe('Language', () => {
  it('switches the whole page to Swahili and remembers the choice', async () => {
    mockApi({});
    renderApp('/');
    expect(
      await screen.findByRole('heading', { name: 'Buy and sell across Tanzania and Zambia' }),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Kiswahili' }));
    expect(
      await screen.findByRole('heading', { name: 'Nunua na uuze kati ya Tanzania na Zambia' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Vinjari' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Kiswahili' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(document.documentElement.lang).toBe('sw');
    expect(localStorage.getItem('tzed.lang')).toBe('sw');

    await userEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(await screen.findByRole('link', { name: 'Browse' })).toBeInTheDocument();
  });

  it('shows form errors in Swahili, before anything is sent to the server', async () => {
    mockApi({});
    await i18n.changeLanguage('sw');
    renderApp('/register');
    await userEvent.click(await screen.findByRole('button', { name: 'Fungua akaunti' }));
    expect(screen.getByText('Chagua Tanzania au Zambia.')).toBeInTheDocument();
    expect(screen.getByText('Weka jina lako.')).toBeInTheDocument();
    expect(screen.getByText('Tumia angalau herufi 8.')).toBeInTheDocument();
    expect(screen.getByText('Lazima uwe na miaka 18 au zaidi kutumia TZed.')).toBeInTheDocument();
    // The first field to fix is focused, so it's in view on a phone.
    await waitFor(() => expect(document.activeElement).toHaveAttribute('type', 'radio'));
  });
});
