/// <reference types="vite/client" />
import { useEffect, useState, type ComponentProps } from "react";
import type { Preview } from "@storybook/react-vite";
import { DocsContainer } from "@storybook/addon-docs/blocks";
import { cassiniDarkTheme, cassiniLightTheme } from "./theme";
import "../src/index.css";
import "./preview.css";

type DocsContainerProps = ComponentProps<typeof DocsContainer>;

function ThemedDocsContainer({
  children,
  context,
  ...props
}: DocsContainerProps) {
  const [themeMode, setThemeMode] = useState<string>(() => {
    const store = (
      context as unknown as {
        store?: { userGlobals?: { globals?: { theme?: string } } };
      }
    ).store;
    return store?.userGlobals?.globals?.theme ?? "dark";
  });

  useEffect(() => {
    const channel = context.channel;
    const handleGlobalsUpdated = ({
      globals,
    }: {
      globals?: { theme?: string };
    }) => {
      if (globals?.theme) {
        setThemeMode(globals.theme);
      }
    };

    channel.on("globalsUpdated", handleGlobalsUpdated);
    return () => {
      channel.off("globalsUpdated", handleGlobalsUpdated);
    };
  }, [context.channel]);

  const isDark = themeMode === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <DocsContainer
      {...props}
      context={context}
      theme={isDark ? cassiniDarkTheme : cassiniLightTheme}
    >
      {children}
    </DocsContainer>
  );
}

const preview: Preview = {
  tags: ["autodocs"],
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
    theme: "dark",
  },
  decorators: [
    (Story, context) => {
      const isDark = context.globals.theme === "dark";

      useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
      }, [isDark]);

      return Story();
    },
  ],
  parameters: {
    layout: "centered",
    backgrounds: { disable: true },
    docs: {
      container: ThemedDocsContainer,
    },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          "Getting Started",
          ["Introduction"],
          "Primitives",
          ["Button", "Badge", "Spinner", "Label"],
          "Forms",
          ["Input", "Textarea", "Checkbox", "FileInput", "Select"],
          "Overlays",
          ["Modal", "DropdownMenu"],
          "Data & Navigation",
          ["Table", "Pagination"],
        ],
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
