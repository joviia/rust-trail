const paths={
 compass:'<circle cx="12" cy="12" r="9.7"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
 route:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M9 18h9a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h9"/>',
 chart:'<path d="M4 20V11m7 9V4m7 16v-7" stroke-width="2.6"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 bookmark:'<path d="M5.5 20.8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v15.8L12 16.3Z"/>',
 moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 spark:'<path d="M10 3c1.3 7.3 2.3 8.6 8 10-5.7 1.5-6.8 2.9-8 9-1.5-6.1-2.1-7.5-8-9 5.9-1.4 6.5-2.7 8-10Zm8-2v6m-3-3h6m-1 13v4m-2-2h4"/>',
 code:'<path d="m6.5 6-5 6 5 6M17.5 6l5 6-5 6M14 4l-4 16"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5" stroke-width="2.2"/>',
 bars:'<path d="M4 20v-3m5 3v-7m5 7V9m5 11V4" stroke-width="2.4"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 sort:'<path d="M4 6h16M4 12h11M4 18h6"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm9 5-9 5-9-5m9 5v10m-4.5-17.5 9 5"/>',
 terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 12h18"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c1 4 15 4 16 0V5M4 12c1 4 15 4 16 0"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .7A11.6 11.6 0 0 0 8.34 23.3c.58.1.8-.25.8-.56v-2.16c-3.26.7-3.94-1.39-3.94-1.39-.54-1.35-1.3-1.71-1.3-1.71-1.06-.73.09-.72.09-.72 1.17.08 1.79 1.21 1.79 1.21 1.05 1.79 2.74 1.27 3.41.97.1-.76.4-1.27.74-1.56-2.59-.29-5.31-1.29-5.31-5.75 0-1.27.45-2.31 1.2-3.13-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19A11.3 11.3 0 0 1 12 6.22c.99 0 1.98.14 2.91.39 2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.86 1.2 3.13 0 4.47-2.73 5.45-5.33 5.74.42.36.79 1.07.79 2.16v3.21c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 check:'<path d="m4 12 5 5L20 6" stroke-width="2.4"/>',
 plus:'<path d="M12 4v16m8-8H4"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
 reset:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
 file:'<path d="M6 2h8l5 5v15H5V2Zm8 0v6h5M9 12h6m-6 4h4"/>',
 flag:'<path d="M5 22V4c6-4 9 3 15-1v11c-6 4-9-3-15 1"/>',
 pin:'<path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>'
}
export function icon(name,size=18){return `<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.box}</svg>`}
const marks={
 ripgrep:['#e5f1ff','#367bea','<path d="M25 26l9 9" stroke="#234371" stroke-linecap="round" stroke-width="5.5"/><circle cx="16.7" cy="16.7" r="11.3" fill="#fff" stroke="#3282e7" stroke-width="4.5"/><path d="M11 13h10m-10 4h7m-7 4h11" stroke="#3282e7" stroke-width="2.3" stroke-linecap="round"/>'],
 fd:['#fff4cf','#efa91e','<path d="M3 30V10q0-3 3-3h9l4 4h14q4 0 4 4v15Z"/><rect x="6" y="14" width="28" height="12" fill="#fff8df"/><path d="M3 18q0-2 3-2h29q3 0 3 3l-2 12q0 3-4 3H7q-3 0-3-3Z" fill="#ffbe2f"/><path d="m13 21 4 4-4 4m8 0h6" stroke="#704419" stroke-width="2.3" fill="none" stroke-linecap="round"/>'],
 bat:['#f1eaff','#7046b9','<path d="M1 9q7-3 14 7l1-6 3 3h3l3-3 1 6Q32 6 39 9q-4 2-2 9-6-1-6 6-7-1-11 10-4-11-11-10 0-7-6-6 2-7-2-9Z"/><path d="m16 18 3 1m5-1-3 1" stroke="#fff" stroke-width="1.5"/>'],
 'mini-redis':['#ffebea','#cb3937','<path d="m2 24 18-7 18 7v5l-18 8-18-8Z"/><path d="m2 17 18-7 18 7v5l-18 8-18-8Z" fill="#ed5548" stroke="#ffebea"/><path d="m2 11 18-7 18 7v5l-18 7-18-7Z" stroke="#ffebea"/><path d="m2 11 18-7 18 7-18 7Z" fill="#ff6655"/><ellipse cx="14" cy="11" rx="4" ry="1.5" fill="white"/><path d="m20 12 4-4 7 3Z" fill="white"/>'],
 axum:['#dff6ef','#128372','<path d="M1 34 19 4l5 8-13 22Zm14 0 11-19 12 19H28l-2-4-2 4Z"/>'],
 clap:['#e7ecff','#4c64ce','<rect x="2" y="6" width="36" height="28" rx="5"/><path d="m10 14 6 6-6 6m10 0h9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'],
 json:['#fff2d8','#c77c10','{ }'],tokei:['#ffede1','#de6e2e','clock'],ratatui:['#ececfa','#6064b4','terminal'],reqwest:['#e1f3ff','#357ab9','globe'],mdbook:['#f6eada','#96622c','book'],rayon:['#ffeccd','#eb8e15','sun'],sqlx:['#e2efff','#3976bf','database'],bevy:['#ededf2','#464656','box'],polars:['#dff3f7','#0086a2','chart'],zoxide:['#f4eaff','#8453b4','Z'],yew:['#e1f5e5','#238a4e','Y'],egui:['#ffefeb','#d65841','monitor'],bottom:['#e1f5f3','#118477','bars'],tokio:['#e4ecff','#3455b7','layers']
}
export function mark(p){
 const [bg,color,art]=marks[p.id]||['#ffede3','#ec5921','']
 const inner=p.i===0?'<img src="crab.svg" alt="">':art[0]==='<'?`<svg width="70%" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">${art}</svg>`:paths[art]?icon(art,27):art
 return `<span class="mark" aria-hidden="true" style="--tint:${bg};--ink:${color}">${inner}</span>`
}
