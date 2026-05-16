import { render, screen } from '@testing-library/react';
import ServiceCard from '../components/ServiceCard';

const service = {
  title: 'Emergência 24h',
  description: 'Plantão veterinário preparado para urgências.',
  image: '/images/service-emergency.svg',
  alt: 'Veterinária acolhendo cachorro em atendimento de emergência'
};

describe('ServiceCard', () => {
  it('renders service information with accessible image alt text', () => {
    render(<ServiceCard service={service} />);

    expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument();
    expect(screen.getByText(service.description)).toBeInTheDocument();
    expect(screen.getByAltText(service.alt)).toBeInTheDocument();
  });
});
