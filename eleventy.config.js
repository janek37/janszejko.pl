import { figure } from "@mdit/plugin-figure";

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (mdLib) => {
    mdLib.use(figure);
  });

  eleventyConfig.addPassthroughCopy("style.css");

  eleventyConfig.addPassthroughCopy("images");
}
