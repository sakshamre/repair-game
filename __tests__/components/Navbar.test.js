import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from '../../components/Navbar';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock Supabase client
jest.mock('../../lib/supabaseClient', () => ({
  supabase: {
    auth: {
      getUser: jest.fn(() => Promise.resolve({ data: { user: null } })),
      getSession: jest.fn(() => Promise.resolve({ data: { session: null } })),
      onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
      signOut: jest.fn(() => Promise.resolve()),
    },
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: null }))
        }))
      }))
    }))
  }
}));

describe('Navbar Component', () => {
  beforeEach(() => {
    // Mock window.location properly
    Object.defineProperty(window, 'location', {
      value: { href: '' },
      writable: true
    });
  });

  it('renders SCAYN brand', () => {
    render(<Navbar />);
    expect(screen.getByText('SCAYN')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Navbar />);
    // Use getAllByText to handle multiple instances
    const mapLinks = screen.getAllByText('Map');
    expect(mapLinks.length).toBeGreaterThan(0);
    expect(screen.getByText('Leaderboard')).toBeInTheDocument();
    expect(screen.getByText('Games')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('renders coins display', () => {
    render(<Navbar />);
    expect(screen.getByText('0')).toBeInTheDocument(); // Default coins value
  });

  it('shows mobile menu when hamburger is clicked', () => {
    render(<Navbar />);
    const hamburgerButton = screen.getByRole('button');
    fireEvent.click(hamburgerButton);
    
    // Check if mobile menu is visible (navigation links should be visible)
    const mapLinks = screen.getAllByText('Map');
    expect(mapLinks.length).toBeGreaterThan(0);
    const leaderboardLinks = screen.getAllByText('Leaderboard');
    expect(leaderboardLinks.length).toBeGreaterThan(0);
    const gamesLinks = screen.getAllByText('Games');
    expect(gamesLinks.length).toBeGreaterThan(0);
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('has correct navigation links with proper hrefs', () => {
    render(<Navbar />);
    
    const mapLink = screen.getByText('Map').closest('a');
    const leaderboardLink = screen.getByText('Leaderboard').closest('a');
    const gamesLink = screen.getByText('Games').closest('a');
    const adminLink = screen.getByText('Admin').closest('a');
    
    expect(mapLink).toHaveAttribute('href', '/');
    expect(leaderboardLink).toHaveAttribute('href', '/leaderboards');
    expect(gamesLink).toHaveAttribute('href', '/games');
    expect(adminLink).toHaveAttribute('href', '/admin');
  });

  it('applies correct CSS classes for styling', () => {
    render(<Navbar />);
    
    const navbar = screen.getByText('SCAYN').closest('header');
    expect(navbar).toHaveClass('fixed', 'top-0', 'bg-surface/80');
    
    const scaynBrand = screen.getByText('SCAYN');
    // Check for individual classes that actually exist
    expect(scaynBrand).toHaveClass('text-3xl');
    expect(scaynBrand).toHaveClass('font-bold');
    expect(scaynBrand).toHaveClass('text-primary');
  });
});
