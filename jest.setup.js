// Learn more: https://github.com/testing-library/jest-dom
require("@testing-library/jest-dom");

// Mock react-router-dom
const mockNavigate = jest.fn();
const mockLocation = { pathname: "/", search: "", hash: "", state: null };
const mockParams = {};

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => mockParams,
  useLocation: () => mockLocation,
  useSearchParams: () => [new URLSearchParams()],
}));

// Mock crypto.randomUUID
Object.defineProperty(global, "crypto", {
  value: {
    randomUUID: () => "test-uuid",
  },
});

// Mock window.matchMedia
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
};

// Set test API key for process.env (used in test environment)
process.env.VITE_TMDB_API_KEY = process.env.VITE_TMDB_API_KEY || 'test-api-key';
