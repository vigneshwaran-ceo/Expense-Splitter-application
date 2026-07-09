import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Expense Splitter header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Expense Splitter/i);
  expect(headerElement).toBeInTheDocument();
});
