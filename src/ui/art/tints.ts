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
}
export const tint = (name?: string) => tints[name ?? 'blue'] ?? tints.blue
