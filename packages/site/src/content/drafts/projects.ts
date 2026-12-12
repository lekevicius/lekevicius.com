import { media, picture, story } from "./blocks";
import type { StrapiContentComponents } from "../../lib/strapiTypes";

interface Project {
  slug: string;
  title: string;
  description: string;
  active?: boolean;
  releasedAt?: string;
  note?: string;
  icon?: string;
  content: StrapiContentComponents;
}

const work: Project[] = [
  {
    slug: "silent",
    title: "Silent",
    active: true,
    description: "A private place for a team to talk about work.",
    content:
      story(`Most of the interesting conversations at work happen before anyone writes a document. People ask half-formed questions, send screenshots, disagree, and change their minds. Taken together those messages can tell you rather more about a company than the documents do.

I co-founded [Silent](https://silent.app/) to build an encrypted home for those conversations. My part of the job sits somewhere between product design and engineering, which is exactly where I like it.`),
  },
  {
    slug: "chat-to-markdown",
    title: "Chat to Markdown",
    icon: "chat-to-markdown.png",
    description: "A browser extension for keeping a copy of a conversation.",
    content:
      story(`Sometimes the useful part of a chat is the answer. Sometimes it’s the question you finally figured out how to ask, about fifteen messages in.

I built a browser extension that takes a conversation open in ChatGPT, Claude or Gemini and turns it into Markdown. Copy the whole thing, download one file, or get a ZIP with one file per message.

## Why split it up?

A folder of messages looks like this:

~~~
0001-01-you.md
0001-02-response.md
0002-01-you.md
0002-02-response.md
~~~

Sort by filename and you’re reading the conversation. Filter for \`-you.md\` and you’re reading a fairly good first draft of the brief.`),
  },
  {
    slug: "nicer-qr",
    title: "Nicer QR Codes",
    icon: "qr.webp",
    active: true,
    releasedAt: "2025-11-10",
    description: "Rounded QR codes you can take straight into a design file.",
    content: story(
      `Paste a link, pick a colour, download an SVG. [Try the generator](https://qr.jonas.zip/).`,
      picture(
        "qr-editor",
        "The QR editor with a sample code and colour palette",
        "Nicer QR Codes",
        "website",
        "https://qr.jonas.zip/",
      ),
      `Two details took a disproportionate amount of time. First, the shorter the encoded data, the fewer little squares you need. Parts of a URL can be written in uppercase without changing where it goes. That makes a more compact encoding possible for some links.

Second, I wanted neighbouring dots to flow into one another. Each connected shape needs a single outline or you can end up with [hairlines in the artwork](/2026/a-line-through-a-qr-code).`,
    ),
  },
  {
    slug: "ana",
    title: "Ana",
    note: "2024–25",
    description: "A personal news briefing you could ask follow-up questions.",
    content:
      story(`A newsletter is a slightly unfair medium. The writer picks the ten stories, decides which one deserves three paragraphs, and gives the one you’re interested in a sentence and a link.

From the middle of 2024 to early 2025 I helped build Ana. It read news from many sources and put together a daily edition for each reader. If a sentence caught your attention you could ask Ana about it, right there in the briefing.`),
  },
  {
    slug: "orb-land",
    title: "Orb Land",
    releasedAt: "2023-05-23",
    description:
      "An experiment with Eric Wall in putting a price on a question.",
    content:
      story(`Imagine there’s one person in the world who gets to ask you a question every week. That person has to name a price at which they’d give up the privilege. Anyone can pay it.

Why wouldn’t they just name an absurd price? Because they also have to pay a recurring fee based on the number they chose.

That was the idea behind the first Orb I built with Eric Wall. We turned the experiment into [Orb Land](https://orb.land/). I worked on the contracts, the interface and the art direction for the objects themselves. The mechanism behind the price is called a **Harberger tax**.`),
  },
  {
    slug: "problemathon",
    title: "Problemathon",
    note: "2023",
    description:
      "A weekend in Vilnius spent figuring out which problems to work on.",
    content:
      story(`The usual way to start a hackathon is to find somebody who can code, somebody who can design, and something you can finish by Sunday.

At [Problemathon](https://problemathon.org/) we invited people who might have very different ideas about what was worth doing in the first place. What happens when a philosopher, an engineer and an artist get the same brief?

I helped organise the event in Vilnius. Teams had to explain the problem they’d chosen, propose a solution, and make a case for why it could actually work. You could do all of that without opening a laptop.`),
  },
  {
    slug: "system-dynamic",
    title: "System Dynamic",
    note: "2022",
    description: "A name for my experiments in generative art.",
    content: story(
      picture(
        "system-dynamic",
        "Orange and navy generative patterns surrounding the System Dynamic monogram",
        "System Dynamic, 2022.",
        "full",
      ),
      `In 2022 I gave myself a separate name to learn generative art under. I kept the studies together at [@system.dynamic](https://www.instagram.com/system.dynamic/).`,
    ),
  },
  {
    slug: "du-bitai",
    title: "Du Bitai",
    active: true,
    releasedAt: "2021-09-01",
    description: "A weekly technology show in Lithuanian with Lukas Keraitis.",
    content:
      story(`Lukas Keraitis and I get together on Thursdays to talk about what happened in technology that week. In Lithuanian, *du bitai* means two bits. There are two of us. That’s about as technical as you need to be to listen.

[Pick an episode](https://dubitai.com/) or [read my introduction in Lithuanian](https://dubitai.com/jonas/).`),
  },
  {
    slug: "cryptoproof",
    title: "CryptoProof",
    description:
      "A way to timestamp a file without putting the file on Ethereum.",
    content: story(
      `Suppose you have a file today and a year from now you want to show somebody that you already had that exact file today. You’d rather keep its contents to yourself in the meantime.`,
      picture(
        "proof",
        "A dark form for entering a message or choosing a file to timestamp",
        "The submission form.",
        "boxed",
      ),
      `CryptoProof computed a fingerprint of the file. Once an hour it bundled the fingerprints people had submitted into a single release. Batching them meant I could cover the transaction cost and let people use the service for free.

One important distinction. A timestamp can help establish that the data existed. It can’t tell you who wrote it.`,
    ),
  },
  {
    slug: "arturka",
    title: "Arturka",
    description:
      "Two million Lithuanian news comments went in. Tadas picked out the funny ones.",
    content: story(
      `I was experimenting with generating text from chat logs when Tadas Vidmantas suggested a particularly awful source of training material. The comments section of Delfi.

I collected over two million comments in a couple of months. The model produced thousands more. Tadas did the part of the job we couldn’t automate and picked a few hundred that made him laugh.`,
      picture(
        "arturka",
        "Arturka’s masked yellow face above a generated comment and voting buttons",
        "Arturka",
        "website",
      ),
      `We gave the comments the same upvote and downvote buttons as the real thing. Over 20,000 people came by in the first couple of days. Arturka even made it onto national television.

The site is now offline.`,
    ),
  },
  {
    slug: "tipi",
    title: "Tipi",
    note: "2017–18",
    description:
      "Team discussions designed around the person coming back to work.",
    content:
      story(`If you close a team chat on Friday afternoon and reopen it on Monday, how do you tell which of the hundreds of messages actually need you?

At Tipi we worked on an alternative built around discussions. I interviewed more than thirty people about how their teams communicated, designed the web and mobile apps, and worked on everything from the identity to the ads.`),
  },
  {
    slug: "pokemon-go-maps",
    title: "Pokémon Go Maps",
    note: "2016",
    description:
      "A summer’s worth of sightings in Vilnius, London, New York and Tokyo.",
    content: story(
      picture(
        "london",
        "A heat map of Psyduck sightings along the Thames",
        "London, 2016.",
        "full",
      ),
      `I kept a record of where individual Pokémon appeared, then drew a map for each species in each city. Separating them made the strangest patterns visible. In Vilnius, for instance, Lickitung had a very specific interest in Gediminas Castle Hill.

[Three maps and a few observations](/2026/where-psyduck-lived)`,
    ),
  },
  {
    slug: "sama",
    title: "Sama",
    description: "An easier way to agree on a time to meet.",
    content:
      story(`“What time works for you?” is a very short question. The email thread that follows it can get surprisingly long.

Sama was a team effort to shorten that exchange. We kept [a small publication about building it](https://medium.com/sama-blog/about).`),
  },
  {
    slug: "loop",
    title: "Infinite Loop",
    releasedAt: "2015-03-24",
    description:
      "A puzzle with one move. Over 50 million people have played it.",
    content: story(
      picture(
        "devices",
        "Loop on iPhone and iPad, with a different puzzle on each screen",
        "Infinite Loop for iOS.",
        "full",
      ),
      `Tap a tile and it turns a quarter turn. Keep going until every loose end meets another one. The finished puzzle is a drawing.

I designed the game, made the music and wrote the iOS app. Balys Valentukevičius built the Android version. Justė Žiliūtė and I designed levels together. The original inspiration was Dr. Arend Hintze’s Flash game *Loops of Zen*.

We released Loop in 2015 and sold it the following year to the company that became [Infinity Games](https://www.infinitygames.io/).

[The story in slides](https://speakerdeck.com/lekevicius/loop-apie-begalini-zaidima-nuo-pradzios-iki-pabaigos) · [A note about level 34,461](/2026/level-34461)`,
    ),
  },
  {
    slug: "mr-word",
    title: "Mr. Word",
    description:
      "One phone, a room full of people and a word you’re forbidden to say.",
    content:
      story(`We made Mr. Word at Lemon Labs. If you’ve played Alias or Taboo, you know the idea. Get your teammates to guess the word on the screen without saying it yourself.

The most important bit of hardware was the person sitting next to you. At the end of your turn you handed them the phone.

We discontinued the game in 2015.`),
  },
  {
    slug: "vijual",
    title: "Vijual",
    note: "2014",
    description: "My graphic design thesis at Vilnius Academy of Arts.",
    content: story(
      picture(
        "vijual",
        "Faceted blue triangles forming the letter V on a dark background",
        "Vijual.",
        "full",
      ),
      `For my bachelor’s project I built a system for generating visuals in real time. I’d spent years jumping between drawing things and writing code. At the Academy I finally got to hand in a program as my graphic design thesis.`,
    ),
  },
  {
    slug: "postcards",
    title: "Christmas Postcards",
    note: "2013",
    description:
      "A drawing tool that made almost any scribble look like a snowflake.",
    content: story(
      picture(
        "postcards",
        "A stack of illustrated Christmas cards with a large white snowflake",
        "The family Christmas card, 2013.",
        "plain",
      ),
      `I used to design our family Christmas card every year. In 2011 I started putting the cards online, and in 2013 I left most of the drawing to the people receiving them.

The trick was six axes of symmetry. Draw a little hook and you get a very convincing snowflake. Draw a convincing snowflake and you get a very complicated snowflake.

You could email the result to a friend or put it in a public gallery. In the week leading up to New Year, more than 150,000 people tried it and about 5,000 cards were sent or posted. The site is long gone. I kept these.`,
      picture(
        "snowflakes",
        "Two columns of snowflakes drawn by visitors, each with a different pattern of branches",
        "A selection from the public gallery.",
        "full",
      ),
    ),
  },
  {
    slug: "amora",
    title: "Amora",
    description:
      "A slab serif with a slight taper, right down to the punctuation.",
    content: story(
      `The assignment at Vilnius Academy of Arts was to design a workhorse typeface. Something you could set an entire article in.

I drew a serif that gets narrower towards the end. Once I had it, I started looking for other places to put that little taper. It ended up in the stems, in the white spaces inside the letters and eventually in the punctuation.`,
      picture(
        "amora",
        "A Wolfgang Weingart quotation set in Amora with red annotations showing the type details",
        "The specimen sheet. Look at the vertical strokes in “relationship”.",
        "full",
      ),
      `I drew a single weight, Medium Roman, in Glyphs. It has tabular figures, ligatures and enough accents to set text in more than fifty languages. The kerning never got the same attention as the punctuation, so I’ve kept it as a student project.`,
      picture(
        "glyphs",
        "The Amora character set with accented letters highlighted in red",
        "The character set.",
        "plain",
      ),
    ),
  },
  {
    slug: "sound-shapes",
    title: "Sound Shapes",
    description: "A musical instrument played by moving pieces of glass.",
    content: story(
      picture(
        "sound-shapes",
        "The Sound Shapes wordmark surrounded by a circuit diagram",
        "Sound Shapes, Vilnius Academy of Arts.",
        "full",
      ),
      `The instrument was a cube. The controls were glass shapes you could pick up and move around on its top surface. The music changed depending on where you put them.

I built Sound Shapes while studying graphic design at Vilnius Academy of Arts.`,
    ),
  },
  {
    slug: "sugar-rush",
    title: "Sugar Rush",
    description: "My first game to find an audience, in Flash and on iOS.",
    content:
      story(`I learned to program in Flash because I wanted to animate a cartoon rooster. A few years later I was making games in it.

Sugar Rush was the first one that really took off. It had two lives, first as a browser game in Flash and then as an app on iOS. The grinning orange face survived the move.`),
  },
];

export const projects = work.map(({ icon, ...project }) => ({
  active: false,
  ...project,
  image: media("icons/" + (icon ?? project.slug + ".webp"), project.title),
}));
