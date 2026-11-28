const test = require("node:test");
const assert = require("node:assert/strict");
const Lib = require("../lib.js");

test("youtubeId accepts bare id", () => {
  assert.equal(Lib.youtubeId("abc123XYZ00"), "abc123XYZ00");
});

test("youtubeId accepts youtu.be url", () => {
  assert.equal(Lib.youtubeId("https://youtu.be/abc123XYZ00"), "abc123XYZ00");
});

test("youtubeId accepts watch url with extra params", () => {
  assert.equal(Lib.youtubeId("https://www.youtube.com/watch?v=abc123XYZ00&t=10"), "abc123XYZ00");
});

test("youtubeId accepts shorts url", () => {
  assert.equal(Lib.youtubeId("https://youtube.com/shorts/abc123XYZ00"), "abc123XYZ00");
});

test("youtubeId rejects junk and empty", () => {
  assert.equal(Lib.youtubeId("not a video"), null);
  assert.equal(Lib.youtubeId(""), null);
  assert.equal(Lib.youtubeId(undefined), null);
});

test("youtubeId accepts links pasted without https://", () => {
  assert.equal(Lib.youtubeId("youtube.com/watch?v=abc123XYZ00"), "abc123XYZ00");
  assert.equal(Lib.youtubeId("www.youtube.com/watch?v=abc123XYZ00"), "abc123XYZ00");
  assert.equal(Lib.youtubeId("youtu.be/abc123XYZ00"), "abc123XYZ00");
  assert.equal(Lib.youtubeId("https://music.youtube.com/watch?v=abc123XYZ00"), "abc123XYZ00");
});

test("waLink drops a leading 00 international prefix", () => {
  assert.equal(Lib.waLink("00880 1712-345678"), "https://wa.me/8801712345678");
});

test("waLink strips non-digits", () => {
  assert.equal(Lib.waLink("+880 17-1234-5678"), "https://wa.me/8801712345678");
});

test("mailLink builds mailto", () => {
  assert.equal(Lib.mailLink("a@b.com"), "mailto:a@b.com");
});

test("hasItems true only for non-empty arrays", () => {
  assert.equal(Lib.hasItems([]), false);
  assert.equal(Lib.hasItems(undefined), false);
  assert.equal(Lib.hasItems([1]), true);
});

test("ytThumb and ytEmbed build urls", () => {
  assert.equal(Lib.ytThumb("abc123XYZ00"), "https://i.ytimg.com/vi/abc123XYZ00/hqdefault.jpg");
  assert.equal(Lib.ytEmbed("abc123XYZ00"), "https://www.youtube-nocookie.com/embed/abc123XYZ00?autoplay=1&rel=0");
});
