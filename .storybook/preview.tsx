/// <reference types="vite/client" />
import type { Preview } from "@storybook/react-vite";
import "./preview.css";
import "../src/index.css"; // keep your existing CSS import

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Color theme for components",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (Story, context) => {
      const isDark = context.globals.theme === "dark";
      const root = document.documentElement;

      root.classList.toggle("dark", isDark);
      root.style.colorScheme = isDark ? "dark" : "light";

      return Story();
    },
  ],
  parameters: {
    // 1. THIS is where layout goes (outside of controls!)
    layout: "centered",

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
