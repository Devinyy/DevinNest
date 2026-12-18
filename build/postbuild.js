import fs from "fs";
import path from "path";
import config from "../astro.config.mjs";

const mode = config.siteMode;
const indexHtmlPath = path.resolve("./dist/index.html");
const indexHtml = fs.readFileSync(indexHtmlPath, "utf-8");

// Astro emits root-relative asset URLs (/_astro/...). Keep them on the same
// origin so local previews and each deployment use the CSS generated beside
// the current HTML instead of a stale stylesheet from another deployment.
let updatedIndexHtml = indexHtml;

// change gtag by mode
const gtags = {
  moe: "EPS8XLSB6V",
  cn: "W8NZX8HDXQ",
  top: "K3RTHCN381",
};

updatedIndexHtml = updatedIndexHtml.replaceAll(gtags["moe"], gtags[mode]);

// 非cn场景删除备案信息
if (mode !== "cn") {
  const beian = /\<div class="beian".*?浙.*号.*浙.*号.*\<\/div\>/;
  updatedIndexHtml = updatedIndexHtml.replace(beian, "");
}

// Keep newlines intact: stripping `\n` globally breaks inline `<script type="module" is:inline>`
// blocks that contain `//` single-line comments or newline-delimited statements.
fs.writeFileSync(indexHtmlPath, updatedIndexHtml, "utf-8");
