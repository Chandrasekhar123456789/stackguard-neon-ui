import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ConfigPage from '../pages/config';

describe('Config flows', () => {
  beforeEach(() => { localStorage.clear(); localStorage.setItem('stackguard_user', JSON.stringify({ email: 'me@test.com' })); });

  test('short key shows error', async () => {
    render(<ConfigPage />);
    const input = screen.getByRole('textbox');
    const save = screen.getByText('Save & Continue');
    fireEvent.change(input, { target: { value: 'short' }});
    fireEvent.click(save);
    await waitFor(() => { expect(screen.getByText('Key length must be 100-1000')).toBeInTheDocument(); });
  });
});
