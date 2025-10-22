import { render, screen, waitFor } from '@testing-library/react';
import GoogleMapView from '../../components/GoogleMapView';

// Mock Supabase client
jest.mock('../../lib/supabaseClient', () => ({
  supabase: {
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: null }))
        })),
        order: jest.fn(() => Promise.resolve({ data: [], error: null }))
      })),
      order: jest.fn(() => Promise.resolve({ data: [], error: null }))
    }))
  }
}));

// Mock ContributionModal
jest.mock('../../components/ContributionModal', () => {
  return function MockContributionModal({ isOpen, onClose, task, onContribute }) {
    return isOpen ? (
      <div data-testid="contribution-modal">
        <h3>Contribution Modal</h3>
        <p>Task: {task?.name}</p>
        <button onClick={onClose}>Close</button>
        <button onClick={() => onContribute(task?.id, 100)}>Contribute</button>
      </div>
    ) : null;
  };
});

// Mock Google Maps
global.google = {
  maps: {
    Map: jest.fn(() => ({
      setCenter: jest.fn(),
      setZoom: jest.fn(),
    })),
    Marker: jest.fn(() => ({
      setMap: jest.fn(),
    })),
    InfoWindow: jest.fn(() => ({
      setContent: jest.fn(),
      open: jest.fn(),
      close: jest.fn(),
    })),
    LatLng: jest.fn((lat, lng) => ({ lat, lng })),
    Size: jest.fn((width, height) => ({ width, height })),
    Point: jest.fn((x, y) => ({ x, y })),
  },
};

// Mock geolocation
global.navigator.geolocation = {
  getCurrentPosition: jest.fn((success, error) => {
    success({
      coords: {
        latitude: 40.7128,
        longitude: -74.0060,
      },
    });
  }),
};

describe('GoogleMapView Component', () => {
  beforeEach(() => {
    // Mock fetch for tasks
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([]),
      })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders map container', () => {
    render(<GoogleMapView />);
    // Look for the map container div with the class
    const mapContainer = screen.getByText('➕ Create Task').closest('div');
    expect(mapContainer).toBeInTheDocument();
  });

  it('renders create task button', () => {
    render(<GoogleMapView />);
    expect(screen.getByText('➕ Create Task')).toBeInTheDocument();
  });

  it('create task button links to admin page', () => {
    render(<GoogleMapView />);
    const createTaskButton = screen.getByText('➕ Create Task');
    expect(createTaskButton.closest('a')).toHaveAttribute('href', '/admin');
  });

  it('shows location permission request when needed', async () => {
    // Mock denied geolocation
    global.navigator.geolocation.getCurrentPosition = jest.fn((success, error) => {
      error({ code: 1, message: 'Permission denied' });
    });

    render(<GoogleMapView />);
    
    await waitFor(() => {
      expect(screen.getByText('Location Access Needed')).toBeInTheDocument();
    });
  });

  it('shows API key missing message when no key is provided', async () => {
    // Mock missing API key
    const originalEnv = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    delete process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    render(<GoogleMapView />);
    
    await waitFor(() => {
      expect(screen.getByText('Google Maps Setup Required')).toBeInTheDocument();
    });

    // Restore original env
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = originalEnv;
  });

  it('shows no tasks message when tasks array is empty', async () => {
    // Mock API key and empty tasks
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = 'test-key';
    
    render(<GoogleMapView />);
    
    await waitFor(() => {
      expect(screen.getByText('No Tasks Available')).toBeInTheDocument();
    });
  });

  it('applies correct CSS classes for styling', () => {
    render(<GoogleMapView />);
    
    const createTaskButton = screen.getByText('➕ Create Task');
    expect(createTaskButton).toHaveClass(
      'px-6',
      'py-3',
      'bg-gradient-to-r',
      'from-primary',
      'to-accent',
      'text-white',
      'rounded-lg',
      'font-semibold'
    );
  });

  it('handles geolocation success', async () => {
    render(<GoogleMapView />);
    
    await waitFor(() => {
      // Component should render without location error
      expect(screen.queryByText('Location Access Needed')).not.toBeInTheDocument();
    });
  });

  it('renders with proper container structure', () => {
    render(<GoogleMapView />);
    
    // Check if the main container exists and has the correct classes
    const container = screen.getByText('➕ Create Task').closest('div').parentElement;
    expect(container).toHaveClass('map-container');
    expect(container).toHaveClass('relative');
  });
});
