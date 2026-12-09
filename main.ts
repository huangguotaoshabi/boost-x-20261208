const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const postsPath = join(process.cwd(), "POSTS.json");
const postsData = JSON.parse(readFileSync(postsPath, "utf8"));
const postUrls = [];

function collectPostUrls(value) {
  if (typeof value === "string") {
    if (/^https?:\/\/(?:www\.)?(?:x|twitter)\.com\//i.test(value)) {
      postUrls.push(value);
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach(collectPostUrls);
    return;
  }

  if (value && typeof value === "object") {
    Object.values(value).forEach(collectPostUrls);
  }
}

collectPostUrls(postsData);

if (postUrls.length !== 4) {
  throw new Error("POSTS.json must contain exactly 4 post URLs.");
}

const invalidPostUrl = postUrls.find(
  (postUrl) => !postUrl.startsWith("https://x.com/"),
);

if (invalidPostUrl) {
  throw new Error(`Post URL must start with https://x.com/: ${invalidPostUrl}`);
}

console.log("OK: 4 post(s) in POSTS.json");
