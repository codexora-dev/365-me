import {CONFIG} from './config.js';
export function download(blob){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`365-ME-${CONFIG.year}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
export async function copyLink(){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(CONFIG.url);return;}const input=document.createElement('textarea');input.value=CONFIG.url;document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();if(!ok)throw Error('copy');}
export function shareFile(blob){return new File([blob],`365-ME-${CONFIG.year}.png`,{type:'image/png'});}
