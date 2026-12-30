/** Named paints used by drawings: main colour and a darker shade for depth. */
export const tints: Record<string, { main: string; shade: string }> = {
  red: { main: '#E5352F', shade: '#B7211F' },
  blue: { main: '#2468DB', shade: '#174BA6' },
  green: { main: '#33A648', shade: '#217A33' },
  yellow: { main: '#FFD230', shade: '#E0A800' },
  orange: { main: '#FF8A1C', shade: '#D96A05' },
  purple: { main: '#8A45CC', shade: '#66299F' },
  white: { main: '#FFFFFF', shade: '#C3D3DA' },
  black: { main: '#2A2A30', shade: '#0E0E12' },
  // Everyday coats, for animals shown without a colour word.
  tabby: { main: '#A9998A', shade: '#75675B' },
  brown: { main: '#A9683A', shade: '#754321' },
  dark: { main: '#6B4733', shade: '#45291B' },
  grey: { main: '#A3AFB8', shade: '#74828D' },
  spotted: { main: '#FFFFFF', shade: '#A9B7BE' },
  bright: { main: '#E5352F', shade: '#A81F1D' },
}
export const tint = (name?: string) => tints[name ?? 'blue'] ?? tints.blue
