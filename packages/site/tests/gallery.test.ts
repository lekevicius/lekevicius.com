import { expect, test } from "bun:test";
import { gallerySections } from "../src/lib/gallery";
import { markdownToHtml } from "../src/lib/markdown";

const slide = (text: string) => ({
  id: 1,
  __component: "shared.slide" as const,
  text,
});

test("directory preserves headings, bylines, links and marked text", () => {
  const sections = gallerySections([
    { id: 1, __component: "shared.rich-text", body: "## Movies" },
    slide(
      "[An Example](https://example.org/)\nDirector · 2025\n\n*AI draft · A note.*",
    ),
    { id: 2, __component: "shared.rich-text", body: "## Books" },
    slide("A book\n\nA note."),
  ]);
  expect(sections.map((s) => s.title)).toEqual(["Movies", "Books"]);
  const item = sections[0].items[0];
  expect(item.title).toBe("An Example");
  expect(item.href).toBe("https://example.org/");
  expect(item.byline).toBe("Director · 2025");
  expect(markdownToHtml(item.note)).toContain("<em>AI draft · A note.</em>");
  expect(sections[1].items[0].note).toBe("A note.");
});

test("gear keeps hardware and software in editorial order and rejects unsafe links", () => {
  const [section] = gallerySections([
    slide(
      "[Tool](https://example.org/)\r\nSoftware · Editor\r\n\r\nOne.\r\n\r\nTwo.",
    ),
    slide("[Device](javascript:alert(1))\nHardware · Camera"),
  ]);
  const [app, device] = section.items;
  expect(app.software).toBe(true);
  expect(app.byline).toBe("Editor");
  expect(app.note).toBe("One.\n\nTwo.");
  expect(device.software).toBe(false);
  expect(device.byline).toBe("Camera");
  expect(device.href).toBeUndefined();
});
