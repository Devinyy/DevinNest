export interface SheetCell {
  x: number;
  y: number;
  w: number;
  h: number;
  spine: string;
}

export const SHEET_A_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_003447_7862e2d0-751c-4d7c-9c8a-e682415d908f.png&w=2336&q=90";

export const SHEET_B_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_003448_95f1eed5-2ae5-4736-a53c-f3b3f87acd3b.png&w=2336&q=90";

export const SHEET_A_CELLS: SheetCell[] = [
  { x: 6, y: 0, w: 386, h: 575, spine: "#2c4f63" },
  { x: 401, y: 0, w: 376, h: 575, spine: "#195433" },
  { x: 787, y: 0, w: 377, h: 575, spine: "#c62420" },
  { x: 1175, y: 0, w: 379, h: 575, spine: "#f4f3ef" },
  { x: 1564, y: 0, w: 377, h: 575, spine: "#2d86cf" },
  { x: 1949, y: 0, w: 383, h: 575, spine: "#f7d547" },
  { x: 6, y: 583, w: 386, h: 573, spine: "#494e68" },
  { x: 401, y: 583, w: 376, h: 573, spine: "#f2ecde" },
  { x: 787, y: 583, w: 377, h: 573, spine: "#7893a3" },
  { x: 1175, y: 583, w: 379, h: 573, spine: "#0c0b0b" },
  { x: 1564, y: 583, w: 377, h: 573, spine: "#ddd0c1" },
  { x: 1949, y: 583, w: 383, h: 573, spine: "#013eb0" },
  { x: 6, y: 1164, w: 386, h: 578, spine: "#f2f1ed" },
  { x: 401, y: 1164, w: 376, h: 578, spine: "#0a291c" },
  { x: 787, y: 1164, w: 377, h: 578, spine: "#c61111" },
  { x: 1175, y: 1164, w: 379, h: 578, spine: "#7f7263" },
  { x: 1564, y: 1164, w: 377, h: 578, spine: "#ae4716" },
  { x: 1949, y: 1164, w: 383, h: 578, spine: "#021f42" },
];

export const SHEET_B_CELLS: SheetCell[] = [
  { x: 3, y: 2, w: 383, h: 574, spine: "#d1cd8c" },
  { x: 394, y: 2, w: 381, h: 574, spine: "#000621" },
  { x: 784, y: 2, w: 381, h: 574, spine: "#b8acd3" },
  { x: 1172, y: 2, w: 381, h: 574, spine: "#e6bd7e" },
  { x: 1562, y: 2, w: 381, h: 574, spine: "#076368" },
  { x: 1952, y: 2, w: 382, h: 574, spine: "#ad8357" },
  { x: 3, y: 586, w: 383, h: 572, spine: "#cfa94d" },
  { x: 394, y: 586, w: 381, h: 572, spine: "#497f9d" },
  { x: 784, y: 586, w: 381, h: 572, spine: "#02878a" },
  { x: 1172, y: 586, w: 381, h: 572, spine: "#170402" },
  { x: 1562, y: 586, w: 381, h: 572, spine: "#09150b" },
  { x: 1952, y: 586, w: 382, h: 572, spine: "#f57664" },
  { x: 3, y: 1167, w: 383, h: 574, spine: "#f3f3f3" },
  { x: 394, y: 1167, w: 381, h: 574, spine: "#2a2929" },
  { x: 784, y: 1167, w: 381, h: 574, spine: "#3fb1b9" },
  { x: 1172, y: 1167, w: 381, h: 574, spine: "#6b1405" },
  { x: 1562, y: 1167, w: 381, h: 574, spine: "#ceba9f" },
  { x: 1952, y: 1167, w: 382, h: 574, spine: "#1c565e" },
];

export const BOOK_ORDER: number[] = [
  0, 22, 5, 30, 9, 13, 26, 2, 19, 11, 33, 7, 15, 24, 4, 28,
  17, 21, 1, 31, 14, 8, 25, 35, 3, 18, 10, 29, 16, 23, 6, 34,
];
