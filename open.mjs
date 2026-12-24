import {readFileSync,writeFileSync} from 'node:fs';
import {createDecipheriv} from 'node:crypto';
const key=Buffer.from(readFileSync('key.txt','utf8').trim().replaceAll('-',''),'hex');
const bytes=Buffer.from(readFileSync('index.html','utf8').match(/const sealed='([^']+)'/)[1],'base64');
const decipher=createDecipheriv('aes-128-gcm',key,bytes.subarray(0,12));
decipher.setAuthTag(bytes.subarray(-16));
writeFileSync('private.json',Buffer.concat([decipher.update(bytes.subarray(12,-16)),decipher.final()]),{flag:'wx',mode:0o600});
