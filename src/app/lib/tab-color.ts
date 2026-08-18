// A small, fixed palette of "index tab" colors. Each person is assigned one
// deterministically (by id) so the same person always gets the same tab
// color across the grid and their detail card — like a real card catalog.
export const TAB_COLORS = [
  { name: "teal", bg: "#1F6F5C", tint: "#E7F1EE" },
  { name: "indigo", bg: "#3B4C8C", tint: "#EAECF6" },
  { name: "rust", bg: "#B0532A", tint: "#F5E9E2" },
  { name: "plum", bg: "#6B3F69", tint: "#F0E7F0" },
  { name: "mustard", bg: "#A67C1E", tint: "#F5EEDD" },
  { name: "slate", bg: "#4A5568", tint: "#EAECEF" },
] as const;

export function tabColorFor(id: number) {
  return TAB_COLORS[id % TAB_COLORS.length];
}

export function initialsFor(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}
