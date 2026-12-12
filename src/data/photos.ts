import type { Photo } from "@/types";

// All images: Unsplash License (https://unsplash.com/license).
const p = (id: string, credit: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}`,
  credit,
  alt,
});

export const photos = {
  vegas: [
    p("1581351721010-8cf859cb14a4", "Julian Paefgen", "Las Vegas lit up at night"),
    p("1600616366660-ba86bf0b3dfc", "David Vives", "Light trails through Las Vegas after dark"),
    p("1577334928618-2ff2bf09e827", "Sung Shin", "Signs along the Las Vegas Strip"),
  ],
  mexico: [
    p("1574493131943-c6d54b915170", "Luis Domínguez", "People standing beneath a monumental arch in Mexico City"),
    p("1739224739514-f8456bb4f709", "Owen Roth", "A grand building in Mexico City"),
    p("1739224739508-858899e29a35", "Owen Roth", "A tree-lined street in Mexico City"),
  ],
  cancun: [
    p("1602088113235-229c19758e9f", "David Vives", "Straw umbrellas on a Cancun beach"),
    p("1711220465753-2450b31ea318", "Jan Bachor", "Aerial view of a beachfront in Cancun"),
    p("1676074841885-98294f273ddb", "Hongbin", "A person standing by the ocean"),
  ],
  costa: [
    p("1776192030922-f0d342487045", "Kevin Calvo", "Tiered waterfall falling into a turquoise pool"),
    p("1580259679654-9276b39fd2d5", "Etienne Delorieux", "Forested mountain under clouds"),
    p("1592593210599-492c25d93ef9", "Christina Victoria Craft", "Hanging bridge over green mountains"),
  ],
  lisbon: [
    p("1585208798174-6cedd86e019a", "Aayush Gupta", "Yellow tram on a historic Lisbon street"),
    p("1776187007773-aa0f3e56ef4a", "Mehmet Bozgedik", "Tram running down a cobbled street"),
    p("1599069158346-684fee0e414a", "André Lergier", "Yellow and white tram in Lisbon"),
  ],
  ireland: [
    p("1591387091135-1bd5a83d27ab", "Federico Beccari", "Green cliffs beside the sea at sunset"),
    p("1570875450638-044bca38ec92", "Saad Chaudhry", "Sea cliffs in daylight"),
    p("1500456759136-362ab38eec6d", "Vincent Guth", "Rock formation by the sea"),
  ],
  iceland: [
    p("1476610182048-b716b8518aae", "Robert Lukeman", "Wide Icelandic waterfall"),
    p("1760311174612-4cc057f93e2c", "Joseph Corl", "Green mountain laced with waterfalls"),
    p("1773514752099-ff60f031fedd", "Shannon Kunkle", "Turquoise river through a rocky landscape"),
  ],
  sicily: [
    p("1524942434100-2b3f200f5b40", "Jacek Dylag", "Aerial view of an old town by the sea"),
    p("1598717475893-e4d14de42bca", "Henrique Ferreira", "Stone houses at the water's edge"),
    p("1558652361-3d3b72a5dc79", "Luca N", "White boat moored at a beach"),
  ],
  kauai: [
    p("1598135753163-6167c1a1ad65", "Karsten Winegeart", "Green Hawaiian coastline and reef"),
    p("1553301139-3c610dd5b1cb", "Roberto Nickson", "Mountain ridge beside the ocean"),
    p("1573325216298-f8d47669eee3", "Jason Weingardt", "Deep blue ocean"),
  ],
  canaria: [
    p("1787487847641-bdc630bffe8f", "Angela Van Oosten", "Dirt path through agave toward a rocky mountain"),
    p("1570460148084-3dfb1059b4fe", "Miltiadis Fragkidis", "Coastline of Gran Canaria"),
    p("1706722533137-dd3c3f06c624", "Robin Heymans", "Sunny view over mountains and trees"),
  ],
  travelers: [
    p("1551632811-561732d1e306", "Toomas Tartes", "Two hikers on a trail toward the mountains"),
    p("1539635278303-d4002c07eae3", "Felix Rostig", "Friends playing outdoors"),
    p("1627289496743-8a9a08bb228a", "nika tchokhonelidze", "Group hiking across a green field"),
    p("1519309621146-2a47d1f7103a", "Tobias Mrzyk", "Hikers silhouetted on a grassy hill"),
    p("1611223157314-18a252c20228", "Fabio Fistarol", "Traveler on a hanging bridge"),
  ],
  portraits: [
    p("1636624498233-0c3c5ab4186e", "Anna Barabanova", "Portrait of Maya"),
    p("1598966739654-5e9a252d8c32", "Ali Kazal", "Portrait of Jonas"),
    p("1615717108468-eac48e85381b", "Abbat", "Portrait of Priya"),
    p("1688398171825-b9fd03b5d062", "engin akyurt", "Portrait of Elena"),
  ],
  coast: p("1664565251448-db0491e6d4f3", "Daniel Perez", "A town rising from the water"),
};
