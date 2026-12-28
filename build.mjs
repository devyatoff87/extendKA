import esbuild from "esbuild";

const isWatch = process.argv.includes("--watch");

const options = {
  entryPoints: ["src/main.ts"],
  bundle: true,
  platform: "browser",
  format: "iife",
  outfile: "dist/bundle.js",
};

if (isWatch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log("watch: dist/bundle.js");
} else {
  await esbuild.build(options);
  console.log("dist/bundle.js is build");
}
