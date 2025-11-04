import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from '../pages/index';

describe('Auth flows', () => {
  beforeEach(() => { localStorage.clear(); });

  test('Sign-in stores user', async () => {
    render(<Home />);
    const email = screen.getByPlaceholderText('you@domain.com');
    const pwd = screen.getByPlaceholderText('Minimum 6 characters');
    const submit = screen.getByText('Sign In');
    fireEvent.change(email, { target: { value: 'me@test.com' }});
    fireEvent.change(pwd, { target: { value: 'secret123' }});
    fireEvent.click(submit);
    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('stackguard_user') || 'null');
      expect(stored.email).toBe('me@test.com');
    });
  });
});
