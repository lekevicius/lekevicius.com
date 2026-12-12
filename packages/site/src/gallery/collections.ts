// Design studies only. The three entries marked "original" retain the wording
// in Strapi. All other selections and annotations are illustrative.
import artwork from "./artwork.json";

const local = import.meta.glob<string>("../../.gallery-art/*", {
  query: "?url",
  import: "default",
  eager: true,
});
const images = Object.fromEntries(
  Object.entries(artwork).map(([name, url]) => [
    name.split(".")[0],
    local[`../../.gallery-art/${name}`] ?? url,
  ]),
);

function entry(
  id: string,
  title: string,
  credit: string,
  note: string,
  href: string,
  original = false,
) {
  if (!images[id]) throw new Error(`Missing study artwork for ${id}`);
  return { id, title, credit, note, href, original, src: images[id] };
}
export type Item = ReturnType<typeof entry>;

export const collections = {
  people: {
    title: "People",
    description: "Wonderful makers and thinkers to follow.",
    variants: ["Portraits", "Directory", "Profiles"],
    groups: [
      {
        title: "YouTube",
        items: [
          entry(
            "alec",
            "Technology Connections",
            "Alec Watson",
            "Alec makes the most boring technology, the most interesting technology.",
            "https://www.youtube.com/@TechnologyConnections",
            true,
          ),
          entry(
            "sebastian",
            "Sebastian Lague",
            "Coding Adventure",
            "Watch him build a flight simulator from a sphere, a handful of triangles and a lot of terrain data.",
            "https://www.youtube.com/@SebastianLague",
          ),
          entry(
            "tom",
            "Tom Scott",
            "Things You Might Not Know",
            "A good starting point is the library that straddles the border between Canada and the United States.",
            "https://www.youtube.com/@TomScottGo",
          ),
          entry(
            "marques",
            "Marques Brownlee",
            "MKBHD",
            "His blind camera tests let you vote for a photo before you know which phone took it.",
            "https://www.youtube.com/@mkbhd",
          ),
        ],
      },
      {
        title: "Programming",
        items: [
          entry(
            "simonw",
            "Simon Willison",
            "Datasette",
            "He publishes the tiny scripts, prompts and odd discoveries that rarely make it into a project README.",
            "https://simonwillison.net/",
          ),
          entry(
            "Rich-Harris",
            "Rich Harris",
            "Svelte",
            "Watch his talk Rethinking Reactivity for a tour of what a compiler can do for a web interface.",
            "https://github.com/Rich-Harris",
          ),
          entry(
            "gaearon",
            "Dan Abramov",
            "Overreacted",
            "His best essays start with a line of JavaScript that looks obvious until you have to explain it.",
            "https://overreacted.io/",
          ),
          entry(
            "karpathy",
            "Andrej Karpathy",
            "Neural networks",
            "In his Zero to Hero series you can build a language model alongside him, beginning with a blank file.",
            "https://karpathy.ai/",
          ),
        ],
      },
      {
        title: "Design tools",
        items: [
          entry(
            "LeaVerou",
            "Lea Verou",
            "CSS and colour",
            "Follow the journey of a feature from a clever CSS experiment to a browser standard.",
            "https://lea.verou.me/",
          ),
          entry(
            "steveruizok",
            "Steve Ruiz",
            "tldraw",
            "Small drawing-tool experiments reveal just how much geometry goes into moving a box around a canvas.",
            "https://www.steveruiz.me/",
          ),
          entry(
            "brianlovin",
            "Brian Lovin",
            "Interface design",
            "His Design Details archive is a good place to hear other designers talk through decisions at work.",
            "https://brianlovin.com/",
          ),
          entry(
            "antfu",
            "Anthony Fu",
            "Slidev and UnoCSS",
            "Take a look at Slidev if you’ve ever wanted to run real code inside presentation slides.",
            "https://antfu.me/",
          ),
        ],
      },
    ],
  },
  media: {
    title: "Media",
    description: "Movies, games and more I recommend to everyone.",
    variants: ["Shelves", "Notes", "Cover wall"],
    groups: [
      {
        title: "Movies",
        items: [
          entry(
            "bugonia",
            "Bugonia",
            "Yorgos Lanthimos · 2025",
            "Yorgos Lanthimos once again takes on a very unexpected story.",
            "https://www.imdb.com/title/tt12300742/",
            true,
          ),
          entry(
            "arrival",
            "Arrival",
            "Denis Villeneuve · 2016",
            "The first contact problem, handed to a linguist. The writing system alone is worth a second look.",
            "https://www.imdb.com/title/tt2543164/",
          ),
          entry(
            "afteryang",
            "After Yang",
            "Kogonada · 2021",
            "A family tries to repair a robot. In the process they get a glimpse of what he chose to remember.",
            "https://a24films.com/films/after-yang",
          ),
          entry(
            "dune",
            "Dune: Part Two",
            "Denis Villeneuve · 2024",
            "Listen to how long the soundtrack lets you hear the sand before you see what’s moving underneath it.",
            "https://www.imdb.com/title/tt15239678/",
          ),
        ],
      },
      {
        title: "TV shows",
        items: [
          entry(
            "pantheon",
            "Pantheon",
            "Craig Silverstein · 2022",
            "If a person can be uploaded, who owns the computer they live on? Two seasons to follow that question.",
            "https://www.imdb.com/title/tt11680642/",
          ),
          entry(
            "severance",
            "Severance",
            "Dan Erickson · 2022",
            "An entire corporate culture told through carpets, keyboards, fluorescent lights and a very odd handbook.",
            "https://www.imdb.com/title/tt11280740/",
          ),
          entry(
            "scavengers-reign",
            "Scavengers Reign",
            "Joseph Bennett & Charles Huettner · 2023",
            "Look away from the humans for a moment. Every creature in the background seems to have a job in this ecosystem.",
            "https://www.imdb.com/title/tt21056886/",
          ),
          entry(
            "devs",
            "Devs",
            "Alex Garland · 2020",
            "An eight-episode thought experiment about determinism, set in a very expensive computer lab.",
            "https://www.imdb.com/title/tt8134186/",
          ),
        ],
      },
      {
        title: "Games",
        items: [
          entry(
            "inside",
            "INSIDE",
            "Playdead · 2016",
            "Two buttons, an ominous forest and no instructions. The lighting does a remarkable amount of teaching.",
            "https://store.steampowered.com/app/304430/",
          ),
          entry(
            "outerwilds",
            "Outer Wilds",
            "Mobius Digital · 2019",
            "Everything you need is there from the beginning. The thing you take from one loop to the next is knowledge.",
            "https://store.steampowered.com/app/753640/",
          ),
          entry(
            "balatro",
            "Balatro",
            "LocalThunk · 2024",
            "One joker changes a rule. The next one changes what you thought the first rule was for.",
            "https://store.steampowered.com/app/2379780/",
          ),
          entry(
            "tunic",
            "TUNIC",
            "Andrew Shouldice · 2022",
            "The instruction manual is scattered across the world, one beautifully illustrated page at a time.",
            "https://store.steampowered.com/app/553420/",
          ),
        ],
      },
      {
        title: "Books",
        items: [
          entry(
            "geb",
            "Gödel, Escher, Bach",
            "Douglas Hofstadter · 1979",
            "The dialogues often demonstrate the very thing the next chapter is going to explain.",
            "https://en.wikipedia.org/wiki/G%C3%B6del,_Escher,_Bach",
          ),
          entry(
            "understanding",
            "Understanding Comics",
            "Scott McCloud · 1993",
            "A comic about comics. The most interesting action sometimes happens in the white space between panels.",
            "https://scottmccloud.com/2-print/1-uc/",
          ),
          entry(
            "invisible",
            "Invisible Cities",
            "Italo Calvino · 1972",
            "A traveller describes dozens of impossible cities to an emperor. Read one city at a time.",
            "https://openlibrary.org/isbn/9780156453806",
          ),
          entry(
            "design",
            "The Design of Everyday Things",
            "Don Norman · 1988",
            "Start with the doors. Once you’ve noticed a handle that asks to be pulled on a door that opens outwards, you’ll see them everywhere.",
            "https://openlibrary.org/isbn/9780465050659",
          ),
        ],
      },
    ],
  },
  gear: {
    title: "Gear",
    description: "My favorite brands, gear, apps and tools.",
    variants: ["By use", "Masonry", "Kit"],
    groups: [
      {
        title: "Home",
        items: [
          entry(
            "ha",
            "Home Assistant",
            "Automation",
            "my smart home central nervous system",
            "https://www.home-assistant.io/",
            true,
          ),
          entry(
            "mini",
            "HomePod mini",
            "Audio",
            "A small speaker that also acts as a home hub for automations.",
            "https://www.apple.com/homepod-mini/",
          ),
          entry(
            "tablet",
            "iPad Pro",
            "Tablet",
            "A portable screen for a floor plan, a reference image or a dashboard of all the lights.",
            "https://www.apple.com/ipad-pro/",
          ),
          entry(
            "earbuds",
            "AirPods Pro",
            "Headphones",
            "Useful for checking how a podcast mix sounds away from the desk.",
            "https://www.apple.com/airpods-pro/",
          ),
        ],
      },
      {
        title: "Desk",
        items: [
          entry(
            "mac",
            "MacBook Pro",
            "Computer",
            "A laptop that can run the app, the simulator and the design file side by side.",
            "https://www.apple.com/macbook-pro/",
          ),
          entry(
            "display",
            "Studio Display",
            "Monitor",
            "A 5K canvas for comparing a page at several browser widths.",
            "https://www.apple.com/studio-display/",
          ),
          entry(
            "tp",
            "Magic Trackpad",
            "Input",
            "Pinch to zoom straight into a curve and pan across a large artboard without switching tools.",
            "https://www.apple.com/shop/product/MXK93AM/A",
          ),
          entry(
            "raycast",
            "Raycast",
            "Launcher",
            "A keyboard shortcut for finding files, pasting snippets and looking up clipboard history.",
            "https://www.raycast.com/",
          ),
        ],
      },
      {
        title: "Making",
        items: [
          entry(
            "figma",
            "Figma",
            "Design",
            "A place to put sixty little project icons next to each other and see what’s missing.",
            "https://www.figma.com/",
          ),
          entry(
            "blender",
            "Blender",
            "3D",
            "Try an orthographic camera for an architectural view that feels like an illustration.",
            "https://www.blender.org/",
          ),
          entry(
            "vscode",
            "Visual Studio Code",
            "Editor",
            "Handy for comparing an old Markdown file with the version about to go online.",
            "https://code.visualstudio.com/",
          ),
          entry(
            "bun",
            "Bun",
            "Runtime",
            "The same tool can install the dependencies, run the tests and turn Markdown into HTML.",
            "https://bun.com/",
          ),
        ],
      },
    ],
  },
};

export type Topic = keyof typeof collections;
export const topics = Object.keys(collections) as Topic[];
export const hardware = new Set([
  "mini",
  "tablet",
  "earbuds",
  "mac",
  "display",
  "tp",
]);
