import { create } from "storybook/theming";

const sharedBrand = {
  brandTitle: "Cassini UI",
  brandUrl: "https://github.com/joshir16/cassini-ui",
  brandTarget: "_blank",
  appBorderRadius: 6,
  inputBorderRadius: 6,
} as const;

export const cassiniDarkTheme = create({
  base: "dark",
  ...sharedBrand,

  colorPrimary: "#fafafa",
  colorSecondary: "#a1a1aa",

  appBg: "#09090b",
  appContentBg: "#09090b",
  appPreviewBg: "#09090b",
  appBorderColor: "#2e2e33",

  textColor: "#fafafa",
  textInverseColor: "#09090b",
  textMutedColor: "#a1a1aa",

  barTextColor: "#a1a1aa",
  barSelectedColor: "#fafafa",
  barHoverColor: "#fafafa",
  barBg: "#18181b",

  inputBg: "#18181b",
  inputBorder: "#2e2e33",
  inputTextColor: "#fafafa",
});

export const cassiniLightTheme = create({
  base: "light",
  ...sharedBrand,

  colorPrimary: "#18181b",
  colorSecondary: "#71717a",

  appBg: "#ffffff",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "#e4e4e7",

  textColor: "#09090b",
  textInverseColor: "#fafafa",
  textMutedColor: "#71717a",

  barTextColor: "#71717a",
  barSelectedColor: "#09090b",
  barHoverColor: "#09090b",
  barBg: "#fafafa",

  inputBg: "#ffffff",
  inputBorder: "#e4e4e7",
  inputTextColor: "#09090b",
});

export const cassiniTheme = cassiniDarkTheme;
