import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Reset jsdom after every test so rendered components don't leak into the next test
afterEach(() => {
  cleanup();
});
