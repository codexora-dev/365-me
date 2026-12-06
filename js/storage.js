import {CONFIG} from './config.js';
let memory=null; export let persistent=true;
export function read(){try{const raw=localStorage.getItem(CONFIG.storageKey);if(!raw)return memory;const d=JSON.parse(raw);if(d.version!==CONFIG.version||!d.answers||typeof d.answers!=='object'||Array.isArray(d.answers))return null;return d;}catch{persistent=false;return memory;}}
export function save(d){memory={...d,version:CONFIG.version,updatedAt:new Date().toISOString()};try{localStorage.setItem(CONFIG.storageKey,JSON.stringify(memory));}catch{persistent=false;}return memory;}
export function clear(){memory=null;try{localStorage.removeItem(CONFIG.storageKey);}catch{persistent=false;}}
