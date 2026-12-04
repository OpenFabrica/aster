// 从正式版更新清单同步官网版本与安装包，避免插件发行或手工版本号导致下载入口过期。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appcast = fs.readFileSync(path.join(root, "appcast.xml"), "utf8");
const item = appcast.match(/<item>[\s\S]*?<\/item>/)?.[0];
const version = item?.match(/<sparkle:shortVersionString>([^<]+)<\//)?.[1];
const download = item?.match(/<enclosure\s+url="([^"]+)"/)?.[1];
const published = item?.match(/<pubDate>([^<]+)<\//)?.[1];
if (!/^\d+\.\d+\.\d+$/.test(version ?? "") ||
    download !== `https://github.com/OpenFabrica/aster/releases/download/v${version}/Aster-${version}.dmg` ||
    !Number.isFinite(Date.parse(published ?? ""))) {
  throw new Error("appcast.xml 缺少可发布的正式版、官方下载地址或发布日期");
}

const release = `https://github.com/OpenFabrica/aster/releases/tag/v${version}`;
const metadataPath = path.join(root, "site/assets/jsonld.json");
const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf8"));
const software = metadata["@graph"].find((node) => node["@type"] === "SoftwareApplication");
if (!software?.softwareVersion) throw new Error("官网缺少软件版本元数据");
const previous = software.softwareVersion;
software.softwareVersion = version;
software.releaseNotes = release;
software.downloadUrl = download;
software.installUrl = download;
software.offers.url = release;

const pagePath = path.join(root, "site/index.html");
let page = fs.readFileSync(pagePath, "utf8").replaceAll(`v${previous}`, `v${version}`);
// 仅修改下载按钮与下载导航，保留指向源码和更新日志的链接。
page = page.replace(/href="https:\/\/github\.com\/OpenFabrica\/aster\/releases\/(?:latest|download\/[^" ]+)"/g,
  `href="${download}"`);
const summaryPath = path.join(root, "site/llms.txt");
const date = new Date(published).toISOString().slice(0, 10);
const summary = fs.readFileSync(summaryPath, "utf8")
  .replace(/当前发布版本：[^\n]+/, `当前发布版本：${version}（${date}）。`);

fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2) + "\n");
fs.writeFileSync(pagePath, page);
fs.writeFileSync(summaryPath, summary);
console.log(`官网版本已同步：v${version}`);
