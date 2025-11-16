import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';

// Mock useNavigate
const mockNavigate = jest.fn();
const mockLocation = { pathname: '/', search: '', hash: '', state: null };

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useLocation: () => mockLocation,
}));

describe('Navbar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render logo and navigation links', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    expect(screen.getAllByText('MovieDB').length).toBeGreaterThan(0);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Favoritos')).toBeInTheDocument();
  });

  it('should render search bar', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const searchInput = screen.getByPlaceholderText('Buscar filmes...');
    expect(searchInput).toBeInTheDocument();
  });

  it('should navigate to search page on form submit', async () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const searchInput = screen.getByPlaceholderText('Buscar filmes...');
    const form = searchInput.closest('form');

    fireEvent.change(searchInput, { target: { value: 'aventura' } });
    fireEvent.submit(form!);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/search?q=aventura');
    });
  });

  it('should not navigate if search query is empty', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const searchInput = screen.getByPlaceholderText('Buscar filmes...');
    const form = searchInput.closest('form');

    fireEvent.submit(form!);

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});

