import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

afterEach(() => cleanup());
beforeEach(() => window.history.replaceState(null, '', '/'));

Object.defineProperty(window, 'scrollTo', { writable: true, value: vi.fn() });
