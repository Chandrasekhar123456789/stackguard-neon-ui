import React from 'react';
import { render, screen } from '@testing-library/react';

test('sample passes', () => {
  render(<div>hello test</div>);
  expect(screen.getByText('hello test')).toBeInTheDocument();
});
