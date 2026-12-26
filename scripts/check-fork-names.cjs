const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, file) => {
  const source = fs.readFileSync(file, "utf8");
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  module._compile(js, file);
};

const { cleanChannelName } = require("../src/lib/channel-name.ts");
const { poolEntry, suggest, matchChannels, GuideIndex } = require("../src/lib/epg/match.ts");

for (const [input, expected] of [
  ["US| GSN HD", "GSN HD"],
  ["US| FOX NEWS [BK]", "FOX NEWS Backup"],
  ["US: CNBC FHD", "CNBC FHD"],
  ["UK| BBC WORLD NEWS HD", "BBC WORLD NEWS HD"],
  ["AMC PRESENTS FHD", "AMC PRESENTS FHD"],
]) assert.equal(cleanChannelName(input), expected);

const us = poolEntry({ feedId: "us", xmltvId: "opaque", name: "US| FOX NEWS HD" }, null);
const uk = poolEntry({ feedId: "uk", xmltvId: "opaque2", name: "UK| FOX NEWS SD" }, null);
assert.deepEqual(suggest({ name: "US| FOX NEWS [BK]", categoryName: "AM | USA NEWS" }, [uk, us]).map((x) => x.feedId), ["us"]);

const header = { id: "1", name: "✦●✦USA| NEWS✦●✦", epgChannelId: null, epgOverride: null, categoryName: "AM | USA NEWS" };
assert.equal(matchChannels([header], new GuideIndex([], new Map()))[0].how, "separator");
console.log("channel naming and guide matching checks passed");
