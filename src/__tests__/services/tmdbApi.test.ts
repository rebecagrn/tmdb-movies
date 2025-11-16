// Mock axios module
jest.mock('axios', () => {
  const mockAxiosInstance = {
    get: jest.fn(),
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
  };

  return {
    default: {
      create: jest.fn(() => mockAxiosInstance),
    },
    create: jest.fn(() => mockAxiosInstance),
  };
});

import { getImageUrl } from '@/services/tmdbApi';

describe('tmdbApi - getImageUrl', () => {
  describe('getImageUrl', () => {
    it('should return full image URL', () => {
      const url = getImageUrl('/test.jpg', 'w500');
      expect(url).toBe('https://image.tmdb.org/t/p/w500/test.jpg');
    });

    it('should return placeholder when path is null', () => {
      const url = getImageUrl(null, 'w500');
      expect(url).toBe('https://via.placeholder.com/500x750?text=No+Image');
    });

    it('should use default size when not specified', () => {
      const url = getImageUrl('/test.jpg');
      expect(url).toBe('https://image.tmdb.org/t/p/w500/test.jpg');
    });

    it('should handle different image sizes', () => {
      expect(getImageUrl('/test.jpg', 'w200')).toBe('https://image.tmdb.org/t/p/w200/test.jpg');
      expect(getImageUrl('/test.jpg', 'w300')).toBe('https://image.tmdb.org/t/p/w300/test.jpg');
      expect(getImageUrl('/test.jpg', 'original')).toBe('https://image.tmdb.org/t/p/original/test.jpg');
    });
  });
});

