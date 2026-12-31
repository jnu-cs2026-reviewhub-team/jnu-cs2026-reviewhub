import fs from 'node:fs';

// Windows检出时行尾可能是CRLF。内容一致就保留原文件。
export function syncText(file, content, errorIfChanged) {
  if (fs.existsSync(file) && fs.readFileSync(file,'utf8').replaceAll('\r\n','\n') === content) return;
  if (errorIfChanged) throw Error(errorIfChanged);
  fs.writeFileSync(file, content);
}
