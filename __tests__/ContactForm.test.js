import { render, screen } from '@testing-library/react';
import ContactForm from '../components/ContactForm';

describe('ContactForm', () => {
  it('renders accessible required fields and submit button', () => {
    render(<ContactForm />);

    expect(screen.getByLabelText(/nome/i)).toBeRequired();
    expect(screen.getByLabelText(/e-mail/i)).toBeRequired();
    expect(screen.getByLabelText(/telefone/i)).toBeRequired();
    expect(screen.getByLabelText(/mensagem/i)).toBeRequired();
    expect(screen.getByRole('button', { name: /enviar mensagem/i })).toBeInTheDocument();
  });
});
