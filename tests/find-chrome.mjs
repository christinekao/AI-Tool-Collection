// 找瀏覽器測試用的 Chrome／Chromium：先找 PATH 上的指令，再找 macOS 的 App。
// 直接執行時印出路徑，找不到就結束碼 1（scripts/check 用來決定要不要跑瀏覽器測試）。
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const COMMANDS=['google-chrome-stable','google-chrome','chromium','chromium-browser'];
const APPS=['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Chromium.app/Contents/MacOS/Chromium'];
const which=bin=>{const r=spawnSync('which',[bin],{encoding:'utf8'});return r.status===0?r.stdout.trim():null};

export const chromeBin=COMMANDS.map(which).find(Boolean)||APPS.find(app=>fs.existsSync(app));

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(!chromeBin)process.exit(1);
 console.log(chromeBin);
}
