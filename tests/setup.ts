// Jest setup file
import '@testing-library/jest-dom';

// Mock blessed for testing
jest.mock('blessed', () => ({
    screen: jest.fn(() => ({
        key: jest.fn(),
        render: jest.fn(),
        destroy: jest.fn()
    }))
}));
