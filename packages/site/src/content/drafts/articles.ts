import { picture, story } from "./blocks";

export const articles = [
  {
    slug: "level-34461",
    title: "Somebody got to level 34,461",
    description: "A number I found in an old slide deck about Infinite Loop.",
    content: story(
      `I went looking for the date we released [Loop](/loop) and found out somebody had finished at least 34,460 levels of it.

I know this because in March 2016 I gave a talk about the game. Towards the end of the talk I put a very large number on a slide, and underneath it, in much smaller type, the words *highest level reached*.

There’s a much bigger number a slide earlier. 640 million levels played. I have absolutely no intuition for how much that is. But I can picture one person, on one phone, tapping the little arrow to go on to the next level. And doing it again.`,
      picture(
        "devices",
        "Three Loop puzzles in different colours on a phone and tablet",
        "The same pieces make both the puzzle and the picture you get to keep.",
        "full",
      ),
      `## What’s on level 34,461?

I have no idea.

We made some levels by hand. Justė Žiliūtė and I could make a particular shape, take it apart, and give it to you to put back together. Most of the levels, though, were generated. That’s how you get to put an infinity sign on your game without having to spend the rest of your life making levels.

It also means that quite early on, people started seeing things in the game that I’d never seen. They would finish a level, take a screenshot and share it. A screenshot of a solved puzzle is a very strange thing to share. It spoils the entire puzzle.

Unless what you’ve made is a picture.

## A little arithmetic

Suppose you’re very good at Loop and can do a level in ten seconds. No breaks, no getting stuck, no time spent admiring your handiwork.

| Time per level | Time to reach 34,461 |
| --- | ---: |
| 10 seconds | 96 hours |
| 30 seconds | 287 hours |
| A minute | 574 hours |

Those are guesses about the speed of play. The only thing the slide actually tells me is where somebody got to, on the day I looked.

[Here’s the deck](https://speakerdeck.com/lekevicius/loop-apie-begalini-zaidima-nuo-pradzios-iki-pabaigos). The number is on slide 30. I wish I’d gone back the following day to see if it had changed.`,
    ),
  },
  {
    slug: "a-line-through-a-qr-code",
    title: "The hairline through a QR code",
    description:
      "How I ended up writing far more code to draw a QR code than to generate one.",
    content: story(
      `To make a QR code you need a small library. I used [uqr](https://github.com/unjs/uqr). It gives you a grid of light and dark squares. At this point the QR code works, and for most purposes you can go home.

I wanted to draw the squares.

For a start I wanted them to be round. Two round dots next to each other can either stay two dots or join up into a little sausage. Four in a square can make a larger rounded square. Three make an elbow, with a much smaller curve on the inside than on the outside. I wanted some of these shapes to join up and some to stay apart.`,
      picture(
        "qr-editor",
        "A rounded purple QR code above colour swatches and an SVG download button",
        "Nicer QR Codes",
        "website",
        "https://qr.jonas.zip/",
      ),
      `## Two squares

Take two black squares. Put the right edge of the first one exactly on the left edge of the second. Zoom in a bit. Depending on the renderer and the zoom level, you might see a fine white line right down the middle.

Check the coordinates. They’re correct.

Imagine that the joint falls halfway across a pixel. Draw the first square on white and that pixel goes halfway to black. Draw the other square and it goes halfway to black *again*. You end up with a dark grey pixel. You wanted black.

In an SVG you can stare at the coordinates for as long as you like and never find the gap. It isn’t there.

## Get rid of the edge

If the two squares are supposed to be connected, there’s no reason for the renderer to know where one ends and the other begins. Give it the outline of a rectangle.

Now try that with the elbow. Then with a shape that loops back on itself, with a hole in the middle. Now let two corners touch without joining them. By this point the QR encoder is a very small part of the project.

The button I wanted at the bottom of [the page](https://qr.jonas.zip/) was **Download SVG**. That one decision made all the difference. If you drop the result into a poster and send it off to print, I don’t get to pick the size, the background, or the renderer. I do get to decide how many edges there are.`,
    ),
  },
  {
    slug: "where-psyduck-lived",
    title: "Where Psyduck lived",
    description: "Three maps left over from the summer of Pokémon Go.",
    content: story(
      `In the summer of 2016, if you wanted to find a particular Pokémon, you could open a map and see where one had just appeared. You had to hurry. In a few minutes it would be gone.

I was interested in the map you’d get if you never erased anything.

I collected sightings in London, New York, Tokyo and Vilnius and separated them by species. By the time I was done I had millions of points and over a hundred maps. Here are three of them.`,
      picture(
        "london",
        "Orange sightings tracing the bends of the Thames across London",
        "Psyduck, London. Follow the river west until you get to the conspicuous orange patch in Battersea Park.",
        "full",
      ),
      `The river makes sense. Psyduck is a duck. The park is more interesting. How does a duck know where a park ends?`,
      picture(
        "newyork",
        "Purple points fill the long rectangle of Central Park in Manhattan",
        "Pinsir, New York. You could almost draw the outline of Central Park with the street layer turned off.",
        "full",
      ),
      `Once you’ve seen one of these, it’s tempting to start guessing what the game knows about a city. Water, certainly. Parks, too. And then you get to Vilnius.`,
      picture(
        "vilnius",
        "A single bright concentration of sightings at a bend in the Neris",
        "Lickitung, Vilnius. Gediminas Castle Hill.",
        "full",
      ),
      `I can offer no theory as to why a large pink tongue should have such an affinity for a medieval Lithuanian fortification.

These are maps of what I managed to observe that summer. There’s a lot you can’t read from them, including whether a dark patch means an absence of Pokémon or an absence of observations. If you’re in Vilnius today, I’d still recommend the walk up the hill.`,
    ),
  },
  {
    slug: "app-clip-codes",
    title: "Eight characters for the price of one bit",
    description: "A small discovery inside Apple’s circular App Clip Codes.",
    content:
      story(`In 2021 somebody posted an explanation of how Spotify Codes work. I had a [question about a different code](https://news.ycombinator.com/item?id=29214386).

Apple had introduced these lovely little circular barcodes for [App Clips](https://developer.apple.com/design/human-interface-guidelines/app-clips). Five concentric rings of dashes. How do you get a URL into so few dashes?

I have an answer now, and my favourite part of it is two lines in [Olivier Poitrey’s test suite](https://github.com/rs/appclipcode/blob/main/appclipcode_test.go).

~~~
https://example.com
https://appclip.example.com
~~~

Here are the last four bytes of each address after compression. Everything to the left is zero.

~~~
8e 33 db 36
ae 33 db 36
~~~

If you’re a little rusty on your hexadecimal, as I am, here’s the first byte in binary.

~~~
10001110
10101110
~~~

That third bit is the entire difference.

There’s a [special rule in the encoder](https://github.com/rs/appclipcode/blob/main/doc/SPEC.md) that looks for the word \`appclip\` followed by a full stop at the very beginning of the host name. If it’s there, remove it and set a bit. If it isn’t, clear the bit.

Which means I’ve slightly overcharged you in the title. You pay for that bit either way. The eight characters are free.`),
  },
];
