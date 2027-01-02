'use strict';
/* ================= Muzrix web player ================= */
/* UI Muzrix di atas API YT-Music-Mod: semua request /api/* ke origin sendiri,
   alur API (server.js) tidak diubah sama sekali. */
const API = location.origin;
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

/* ikon SVG inline */
const I = {
  note:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.719 6.279v1.17c0 .98-.39 1.82-1.08 2.31-.43.32-.96.47-1.51.47-.34 0-.68-.05-1.03-.17l-5.38-1.79v9.73c0 2.62-2.13 4.75-4.75 4.75s-4.75-2.13-4.75-4.75 2.13-4.75 4.75-4.75c1.26 0 2.4.5 3.25 1.3V3.999c0-.97.4-1.81 1.09-2.31.69-.49 1.61-.6 2.53-.3l4.42 1.48c1.36.45 2.46 1.98 2.46 3.41Z"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m20.04 6.822-5.76-4.03c-1.57-1.1-3.98-1.04-5.49.13l-5.01 3.91c-1 .78-1.79 2.38-1.79 3.64v6.9c0 2.55 2.07 4.63 4.62 4.63h10.78c2.55 0 4.62-2.07 4.62-4.62v-6.78c0-1.35-.87-3.01-1.97-3.78Zm-7.29 11.18c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-3c0-.41.34-.75.75-.75s.75.34.75.75v3Z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.01 20.02a9.01 9.01 0 1 0 0-18.02 9.01 9.01 0 0 0 0 18.02ZM21.99 18.95c-.33-.61-1.03-.95-1.97-.95-.71 0-1.32.29-1.68.79-.36.5-.44 1.17-.22 1.84.43 1.3 1.18 1.59 1.59 1.64.06.01.12.01.19.01.44 0 1.12-.19 1.78-1.18.53-.77.63-1.54.31-2.15Z"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 22.75H3c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h18c.41 0 .75.34.75.75s-.34.75-.75.75ZM5.6 8.379H4c-.55 0-1 .45-1 1v8.62c0 .55.45 1 1 1h1.6c.55 0 1-.45 1-1v-8.62c0-.56-.45-1-1-1ZM12.8 5.191h-1.6c-.55 0-1 .45-1 1v11.81c0 .55.45 1 1 1h1.6c.55 0 1-.45 1-1V6.191c0-.55-.45-1-1-1ZM20 2h-1.6c-.55 0-1 .45-1 1v15c0 .55.45 1 1 1H20c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1Z"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.24 2h-1.9C3.15 2 2 3.15 2 5.33v1.9c0 2.18 1.15 3.33 3.33 3.33h1.9c2.18 0 3.33-1.15 3.33-3.33v-1.9C10.57 3.15 9.42 2 7.24 2ZM18.67 2h-1.9c-2.18 0-3.33 1.15-3.33 3.33v1.9c0 2.18 1.15 3.33 3.33 3.33h1.9c2.18 0 3.33-1.15 3.33-3.33v-1.9C22 3.15 20.85 2 18.67 2ZM18.67 13.43h-1.9c-2.18 0-3.33 1.15-3.33 3.33v1.9c0 2.18 1.15 3.33 3.33 3.33h1.9c2.18 0 3.33-1.15 3.33-3.33v-1.9c0-2.18-1.15-3.33-3.33-3.33ZM7.24 13.43h-1.9C3.15 13.43 2 14.58 2 16.76v1.9C2 20.85 3.15 22 5.33 22h1.9c2.18 0 3.33-1.15 3.33-3.33v-1.9c.01-2.19-1.14-3.34-3.32-3.34Z"/></svg>',
  koleksiMobile:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 5.25H6C5.59 5.25 5.25 4.91 5.25 4.5C5.25 4.09 5.59 3.75 6 3.75H18C18.41 3.75 18.75 4.09 18.75 4.5C18.75 4.91 18.41 5.25 18 5.25Z"/><path d="M15 2.75H9C8.59 2.75 8.25 2.41 8.25 2C8.25 1.59 8.59 1.25 9 1.25H15C15.41 1.25 15.75 1.59 15.75 2C15.75 2.41 15.41 2.75 15 2.75Z"/><path d="M13.9091 16.2109C13.5691 16.2109 13.2891 16.4909 13.2891 16.8309C13.2891 17.1709 13.5691 17.4509 13.9091 17.4509C14.2491 17.4509 14.5291 17.1709 14.5291 16.8309C14.5291 16.2109 13.9091 16.2109Z"/><path d="M9.50953 17.7389C9.50953 17.3989 9.22953 17.1289 8.88953 17.1289C8.54953 17.1289 8.26953 17.4089 8.26953 17.7489C8.26953 18.0889 8.54953 18.3689 8.88953 18.3689C9.22953 18.3589 9.50953 18.0789 9.50953 17.7389Z"/><path d="M18 7H6C3.8 7 2 8.8 2 11V18C2 20.2 3.8 22 6 22H18C20.2 22 22 20.2 22 18V11C22 8.8 20.2 7 18 7ZM16.03 12.46V16.83C16.03 16.85 16.02 16.86 16.02 16.88C15.99 18.02 15.06 18.95 13.91 18.95C12.74 18.95 11.79 18 11.79 16.83C11.79 15.66 12.74 14.71 13.91 14.71C14.13 14.71 14.33 14.75 14.53 14.81V13.44L11.01 14.4V17.73V17.74C11.01 18.91 10.06 19.86 8.89 19.86C7.72 19.86 6.77 18.91 6.77 17.74C6.77 16.57 7.72 15.62 8.89 15.62C9.11 15.62 9.31 15.66 9.51 15.72V13.82V12.22C9.51 11.33 10.06 10.61 10.91 10.39L13.64 9.64C14.52 9.41 15.06 9.64 15.37 9.88C15.67 10.11 16.03 10.58 16.03 11.47V12.46Z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.44 3.102c-1.81 0-3.43.88-4.44 2.23a5.549 5.549 0 0 0-4.44-2.23c-3.07 0-5.56 2.5-5.56 5.59 0 1.19.19 2.29.52 3.31 1.58 5 6.45 7.99 8.86 8.81.34.12.9.12 1.24 0 2.41-.82 7.28-3.81 8.86-8.81.33-1.02.52-2.12.52-3.31 0-3.09-2.49-5.59-5.56-5.59Z"/></svg>',
  heartFill:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.44 3.102c-1.81 0-3.43.88-4.44 2.23a5.549 5.549 0 0 0-4.44-2.23c-3.07 0-5.56 2.5-5.56 5.59 0 1.19.19 2.29.52 3.31 1.58 5 6.45 7.99 8.86 8.81.34.12.9.12 1.24 0 2.41-.82 7.28-3.81 8.86-8.81.33-1.02.52-2.12.52-3.31 0-3.09-2.49-5.59-5.56-5.59Z"/></svg>',
  history:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2Zm4.35 13.57a.746.746 0 0 1-1.03.26l-3.1-1.85c-.77-.46-1.34-1.47-1.34-2.36v-4.1c0-.41.34-.75.75-.75s.75.34.75.75v4.1c0 .36.3.89.61 1.07l3.1 1.85c.36.21.48.67.26 1.03Z"/></svg>',
  play:'<svg viewBox="7.5 3640.5 13 17" fill="currentColor" aria-hidden="true"><path d="M18.074,3650.7335 L12.308,3654.6315 C10.903,3655.5815 9,3654.5835 9,3652.8985 L9,3645.1015 C9,3643.4155 10.903,3642.4185 12.308,3643.3685 L18.074,3647.2665 C19.306,3648.0995 19.306,3649.9005 18.074,3650.7335"/></svg>',
  pause:'<svg viewBox="169.8 3603.8 8.4 10.4" fill="currentColor" aria-hidden="true"><path d="M172,3605 C171.448,3605 171,3605.448 171,3606 L171,3612 C171,3612.552 171.448,3613 172,3613 C172.552,3613 173,3612.552 173,3612 L173,3606 C173,3605.448 172.552,3605 172,3605 M177,3606 L177,3612 C177,3612.552 176.552,3613 176,3613 C175.448,3613 175,3612.552 175,3612 L175,3606 C175,3605.448 175.448,3605 176,3605 C176.552,3605 177,3605.448 177,3606"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 8.34032V15.6603C2 17.1603 3.63 18.1003 4.93 17.3503L8.1 15.5203L11.27 13.6903L11.76 13.4103V10.5903L11.27 10.3103L8.1 8.48032L4.93 6.65032C3.63 5.90032 2 6.84032 2 8.34032Z"/><path d="M11.7617 8.34032V15.6603C11.7617 17.1603 13.3917 18.1003 14.6817 17.3503L17.8617 15.5203L21.0317 13.6903C22.3217 12.9403 22.3217 11.0603 21.0317 10.3103L17.8617 8.48032L14.6817 6.65032C13.3917 5.90032 11.7617 6.84032 11.7617 8.34032Z"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9983 8.34032V15.6603C21.9983 17.1603 20.3683 18.1003 19.0683 17.3503L15.8983 15.5203L12.7283 13.6903L12.2383 13.4103V10.5903L12.7283 10.3103L15.8983 8.48032L19.0683 6.65032C20.3683 5.90032 21.9983 6.84032 21.9983 8.34032Z"/><path d="M12.2414 8.34032V15.6603C12.2414 17.1603 10.6114 18.1003 9.32141 17.3503L6.14141 15.5203L2.97141 13.6903C1.68141 12.9403 1.68141 11.0603 2.97141 10.3103L6.14141 8.48032L9.32141 6.65032C10.6114 5.90032 12.2414 6.84032 12.2414 8.34032Z"/></svg>',
  shuffle:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.75 17.98c0-.02-.01-.04-.01-.06-.01-.08-.02-.16-.05-.23a.913.913 0 0 0-.15-.23s0-.01-.01-.01a.776.776 0 0 0-.53-.22l-4.67.02h-.01c-.6 0-1.18-.28-1.54-.76l-1.22-1.57a.738.738 0 0 0-1.05-.13.74.74 0 0 0-.13 1.05l1.22 1.57c.65.84 1.67 1.34 2.73 1.34h.01l2.85-.01-.71.71c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l2-2c.07-.07.12-.15.16-.24.03-.1.05-.2.05-.29ZM8.42 6.692a3.45 3.45 0 0 0-2.8-1.43H5.6l-2.6.01c-.41 0-.75.34-.75.75s.34.75.75.75l2.61-.01h.01c.63 0 1.22.3 1.58.81l1.08 1.5c.15.2.38.31.61.31.15 0 .31-.05.44-.14.34-.25.41-.72.17-1.05l-1.08-1.5ZM21.74 6.079c0-.02.01-.04.01-.05a.776.776 0 0 0-.22-.53l-2-2a.754.754 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l.71.71-2.73-.01h-.02c-1.15 0-2.23.57-2.87 1.54l-6.39 9.58c-.36.54-.97.87-1.62.87h-.01L3 17.229a.749.749 0 1 0 0 1.5l2.55.01h.02c1.16 0 2.23-.57 2.87-1.54l6.39-9.58c.36-.54.97-.87 1.62-.87h.01l4.54.02a.753.753 0 0 0 .53-.22s0-.01.01-.01a.704.704 0 0 0 .2-.46Z"/></svg>',
  repeat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3L16.44 5.34003L8.48999 5.32001C4.91999 5.32001 1.98999 8.25003 1.98999 11.84C1.98999 13.63 2.71998 15.26 3.89998 16.44"/><path d="M10.0001 21.0001L7.56006 18.66L15.5101 18.6801C19.0801 18.6801 22.0101 15.75 22.0101 12.16C22.0101 10.37 21.2801 8.74006 20.1001 7.56006"/><path d="M9 12H15"/></svg>',
  repeatOne:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3L16.44 5.34003L8.48999 5.32001C4.91999 5.32001 1.98999 8.25003 1.98999 11.84C1.98999 13.63 2.71999 15.26 3.89999 16.44"/><path d="M10.0001 21.0001L7.56006 18.66L15.5101 18.6801C19.0801 18.6801 22.0101 15.75 22.0101 12.16C22.0101 10.37 21.2801 8.74006 20.1001 7.56006"/><path d="M12.25 14.67V9.33008L10.75 11.0001"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.54 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM6.46 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM17.54 21.111a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM6.46 21.111a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Z"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.12 9.12c-.39 0-.7.31-.7.7v1.58c0 3.54-2.88 6.42-6.42 6.42s-6.42-2.88-6.42-6.42V9.81c0-.39-.31-.7-.7-.7-.39 0-.7.31-.7.7v1.58c0 4.07 3.13 7.42 7.12 7.78v2.13c0 .39.31.7.7.7.39 0 .7-.31.7-.7v-2.13c3.98-.35 7.12-3.71 7.12-7.78V9.81a.707.707 0 0 0-.7-.69Z"/><path d="M11.998 2c-2.44 0-4.42 1.98-4.42 4.42v5.12c0 2.44 1.98 4.42 4.42 4.42s4.42-1.98 4.42-4.42V6.42c0-2.44-1.98-4.42-4.42-4.42Zm1.31 6.95c-.07.26-.3.43-.56.43-.05 0-.1-.01-.15-.02-.39-.11-.8-.11-1.19 0-.32.09-.63-.1-.71-.41-.09-.31.1-.63.41-.71.59-.16 1.21-.16 1.8 0 .3.08.48.4.4.71Zm.53-1.94a.58.58 0 0 1-.55.38c-.07 0-.13-.01-.2-.03-.7-.26-1.48-.26-2.18 0a.59.59 0 0 1-.75-.35c-.11-.3.05-.64.35-.74a4.36 4.36 0 0 1 2.98 0c.3.11.46.44.35.74Z"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 10.19h-2.89c-2.37 0-4.3-1.93-4.3-4.3V3c0-.55-.45-1-1-1H8.07C4.99 2 2.5 4 2.5 7.57v8.86C2.5 20 4.99 22 8.07 22h7.86c3.08 0 5.57-2 5.57-5.57v-5.24c0-.55-.45-1-1-1Zm-8.22 5.59-2 2c-.07.07-.16.13-.25.16a.671.671 0 0 1-.56 0 .662.662 0 0 1-.22-.15c-.01-.01-.02-.01-.02-.02l-2-2a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l.71.73v-4.19c0-.41.34-.75.75-.75s.75.34.75.75v4.19l.72-.72c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06Z"/><path d="M17.43 8.81c.95.01 2.27.01 3.4.01.57 0 .87-.67.47-1.07-1.44-1.45-4.02-4.06-5.5-5.54-.41-.41-1.12-.13-1.12.44v3.49c0 1.46 1.24 2.67 2.75 2.67Z"/></svg>',
  vol:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 16.75a.75.75 0 0 1-.6-1.2 5.94 5.94 0 0 0 0-7.1.75.75 0 0 1 1.2-.9c1.96 2.62 1.96 6.28 0 8.9-.15.2-.37.3-.6.3Z"/><path d="M19.828 19.25a.75.75 0 0 1-.6-1.2c2.67-3.56 2.67-8.54 0-12.1a.75.75 0 0 1 1.2-.9c3.07 4.09 3.07 9.81 0 13.9-.14.2-.37.3-.6.3ZM14.02 3.782c-1.12-.62-2.55-.46-4.01.45l-2.92 1.83c-.2.12-.43.19-.66.19H5c-2.42 0-3.75 1.33-3.75 3.75v4c0 2.42 1.33 3.75 3.75 3.75H6.43c.23 0 .46.07.66.19l2.92 1.83c.88.55 1.74.82 2.54.82a3 3 0 0 0 1.47-.37c1.11-.62 1.73-1.91 1.73-3.63v-9.18c0-1.72-.62-3.01-1.73-3.63Z"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 16.75a.75.75 0 0 1-.6-1.2 5.926 5.926 0 0 0 .72-5.84.75.75 0 0 1 .4-.98c.38-.16.82.02.98.4 1.02 2.42.67 5.23-.9 7.33-.15.19-.37.29-.6.29Z"/><path d="M19.828 19.25a.75.75 0 0 1-.6-1.2c2.14-2.85 2.61-6.67 1.23-9.96a.75.75 0 0 1 .4-.98c.38-.16.82.02.98.4 1.59 3.78 1.05 8.16-1.41 11.44-.14.2-.37.3-.6.3ZM14.04 12.958c.63-.63 1.71-.18 1.71.71v2.93c0 1.72-.62 3.01-1.73 3.63a3 3 0 0 1-1.47.37c-.8 0-1.66-.27-2.54-.82l-.64-.4c-.54-.34-.63-1.1-.18-1.55l4.85-4.87ZM21.77 2.229c-.3-.3-.79-.3-1.09 0l-4.95 4.95c-.06-1.6-.66-2.8-1.72-3.39-1.12-.62-2.55-.46-4.01.45l-2.91 1.82c-.2.12-.43.19-.66.19H5c-2.42 0-3.75 1.33-3.75 3.75v4c0 2.42 1.33 3.75 3.75 3.75h.16l-2.94 2.94c-.3.3-.3.79 0 1.09.16.14.35.22.55.22.2 0 .39-.08.54-.23l18.46-18.46c.31-.3.31-.78 0-1.08Z"/></svg>',
  chevL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 19.9201L8.47997 13.4001C7.70997 12.6301 7.70997 11.3701 8.47997 10.6001L15 4.08008"/></svg>',
  expand:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm2.56 8c0 .41-.34.75-.75.75s-.75-.34-.75-.75V7.81l-9.44 9.44H10c.41 0 .75.34.75.75s-.34.75-.75.75H6c-.1 0-.2-.02-.29-.06a.782.782 0 0 1-.41-.41.868.868 0 0 1-.05-.28v-4c0-.41.34-.75.75-.75s.75.34.75.75v2.19l9.44-9.44H14c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.1 0 .19.02.29.06.18.08.33.22.41.41.03.09.05.18.05.28v4Z"/></svg>',
  compress:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm2.56 12c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-1.25h-4.5v4.5H14c.41 0 .75.34.75.75s-.34.75-.75.75h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.25v-4.5h-4.5V14c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-4c0-.41.34-.75.75-.75s.75.34.75.75v1.25h4.5v-4.5H10c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75h-1.25v4.5h4.5V10c0-.41.34-.75.75-.75s.75.34.75.75v4Z"/></svg>',
  panelRight:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.81 2c-1.49 0-2.73.36-3.68 1.05-.42.29-.79.66-1.08 1.08C2.36 5.08 2 6.32 2 7.81v8.38C2 19.83 4.17 22 7.81 22h7.47V2H7.81Zm4.31 10.53-2.56 2.56c-.15.15-.34.22-.53.22s-.38-.07-.53-.22a.754.754 0 0 1 0-1.06L10.52 12 8.5 9.97c-.3-.29-.3-.77 0-1.06.3-.29.77-.29 1.06 0l2.56 2.56c.29.29.29.77 0 1.06ZM16.78 2.031v19.95c1.23-.08 2.27-.43 3.09-1.03.42-.29.79-.66 1.08-1.08.69-.95 1.05-2.19 1.05-3.68v-8.38c0-3.44-1.94-5.57-5.22-5.78Z"/></svg>',
  chevR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.91003 19.9201L15.43 13.4001C16.2 12.6301 16.2 11.3701 15.43 10.6001L8.91003 4.08008"/></svg>',
  chevD:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.9201 8.94995L13.4001 15.47C12.6301 16.24 11.3701 16.24 10.6001 15.47L4.08008 8.94995"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.1 9.221c-1.81 0-2.55-1.28-1.65-2.85.52-.91.21-2.07-.7-2.59l-1.73-.99c-.79-.47-1.81-.19-2.28.6l-.11.19c-.9 1.57-2.38 1.57-3.29 0l-.11-.19a1.641 1.641 0 0 0-2.26-.6l-1.73.99c-.91.52-1.22 1.69-.7 2.6.91 1.56.17 2.84-1.64 2.84-1.04 0-1.9.85-1.9 1.9v1.76c0 1.04.85 1.9 1.9 1.9 1.81 0 2.55 1.28 1.64 2.85-.52.91-.21 2.07.7 2.59l1.73.99c.79.47 1.81.19 2.28-.6l.11-.19c.9-1.57 2.38-1.57 3.29 0l.11.19c.47.79 1.49 1.07 2.28.6l1.73-.99c.91-.52 1.22-1.69.7-2.59-.91-1.57-.17-2.85 1.64-2.85 1.04 0 1.9-.85 1.9-1.9v-1.76a1.92 1.92 0 0 0-1.91-1.9Zm-8.1 6.03c-1.79 0-3.25-1.46-3.25-3.25s1.46-3.25 3.25-3.25 3.25 1.46 3.25 3.25-1.46 3.25-3.25 3.25Z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12H18"/><path d="M12 18V6"/></svg>',
  listPlus:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 5.25H6c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h12c.41 0 .75.34.75.75s-.34.75-.75.75ZM15 2.75H9c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75ZM13.91 16.21c-.34 0-.62.28-.62.62 0 .34.28.62.62.62.34 0 .62-.28.62-.62 0-.34-.28-.62-.62-.62ZM9.51 17.739c0-.34-.28-.61-.62-.61-.34 0-.62.28-.62.62 0 .34.28.62.62.62.34-.01.62-.29.62-.63Z"/><path d="M18 7H6c-2.2 0-4 1.8-4 4v7c0 2.2 1.8 4 4 4h12c2.2 0 4-1.8 4-4v-7c0-2.2-1.8-4-4-4Zm-1.97 5.46v4.37c0 .02-.01.03-.01.05a2.122 2.122 0 0 1-2.11 2.07 2.121 2.121 0 0 1 0-4.24c.22 0 .42.04.62.1v-1.37l-3.52.96v3.34a2.121 2.121 0 0 1-4.24 0c0-1.17.95-2.12 2.12-2.12.22 0 .42.04.62.1v-3.5c0-.89.55-1.61 1.4-1.83l2.73-.75c.88-.23 1.42 0 1.73.24.3.23.66.7.66 1.59v.99Z"/></svg>',
  pip:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm2.31 14.4c0 1.5-.6 2.1-2.1 2.1h-3.8c-1.5 0-2.1-.6-2.1-2.1v-1.8c0-1.5.6-2.1 2.1-2.1h3.8c1.5 0 2.1.6 2.1 2.1v1.8Z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM12 22.96c-.55 0-1-.41-1-.96v-.08c0-.55.45-1 1-1s1 .45 1 1-.45 1.04-1 1.04Zm7.14-2.82c-.26 0-.51-.1-.71-.29l-.13-.13a.996.996 0 1 1 1.41-1.41l.13.13a.996.996 0 0 1-.7 1.7Zm-14.28 0c-.26 0-.51-.1-.71-.29a.996.996 0 0 1 0-1.41l.13-.13a.996.996 0 1 1 1.41 1.41l-.13.13c-.19.19-.45.29-.7.29ZM22 13h-.08c-.55 0-1-.45-1-1s.45-1 1-1 1.04.45 1.04 1-.41 1-.96 1ZM2.08 13H2c-.55 0-1-.45-1-1s.45-1 1-1 1.04.45 1.04 1-.41 1-.96 1Zm16.93-7.01c-.26 0-.51-.1-.71-.29a.996.996 0 0 1 0-1.41l.13-.13a.996.996 0 1 1 1.41 1.41l-.13.13c-.19.19-.44.29-.7.29Zm-14.02 0c-.26 0-.51-.1-.71-.29l-.13-.14a.996.996 0 1 1 1.41-1.41l.13.13c.39.39.39 1.02 0 1.41-.19.2-.45.3-.7.3ZM12 3.04c-.55 0-1-.41-1-.96V2c0-.55.45-1 1-1s1 .45 1 1-.45 1.04-1 1.04Z"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.529 15.93c-.16-.27-.61-.69-1.73-.49-.62.11-1.25.16-1.88.13a8.41 8.41 0 0 1-5.91-2.82c-1.3-1.45-2.1-3.34-2.11-5.38 0-1.14.22-2.24.67-3.28.44-1.01.13-1.54-.09-1.76-.23-.23-.77-.55-1.83-.11-4.09 1.72-6.62 5.82-6.32 10.21.3 4.13 3.2 7.66 7.04 8.99a10 10 0 0 0 2.89.55c.16.01.32.02.48.02 3.35 0 6.49-1.58 8.47-4.27.67-.93.49-1.52.32-1.79Z"/></svg>',
  dots:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.75 5C13.75 5.9665 12.9665 6.75 12 6.75C11.0335 6.75 10.25 5.9665 10.25 5C10.25 4.0335 11.0335 3.25 12 3.25C12.9665 3.25 13.75 4.0335 13.75 5ZM13.75 19C13.75 19.9665 12.9665 20.75 12 20.75C11.0335 20.75 10.25 19.9665 10.25 19C10.25 18.0335 11.0335 17.25 12 17.25C12.9665 17.25 13.75 18.0335 13.75 19ZM12 13.75C12.9665 13.75 13.75 12.9665 13.75 12C13.75 11.0335 12.9665 10.25 12 10.25C11.0335 10.25 10.25 11.0335 10.25 12C10.25 12.9665 11.0335 13.75 12 13.75Z"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.36 12.732c-.37 0-.68-.28-.72-.65a7.614 7.614 0 0 0-3.24-5.44.723.723 0 0 1-.18-1.01c.23-.33.68-.41 1.01-.18a9.115 9.115 0 0 1 3.86 6.48c.04.4-.25.76-.65.8h-.08ZM3.74 12.781h-.07a.73.73 0 0 1-.65-.8 9.083 9.083 0 0 1 3.8-6.49c.32-.23.78-.15 1.01.17.23.33.15.78-.17 1.01a7.632 7.632 0 0 0-3.19 5.45c-.04.38-.36.66-.73.66ZM15.99 21.1c-1.23.59-2.55.89-3.93.89-1.44 0-2.81-.32-4.09-.97a.715.715 0 0 1-.32-.97c.17-.36.61-.5.97-.33.63.32 1.3.54 1.98.67.92.18 1.86.19 2.78.03.68-.12 1.35-.33 1.97-.63.37-.17.81-.03.97.34.18.36.04.8-.33.97ZM12.05 2.012c-1.55 0-2.82 1.26-2.82 2.82 0 1.56 1.26 2.82 2.82 2.82 1.56 0 2.82-1.26 2.82-2.82 0-1.56-1.26-2.82-2.82-2.82ZM5.05 13.871c-1.55 0-2.82 1.26-2.82 2.82 0 1.56 1.26 2.82 2.82 2.82 1.56 0 2.82-1.26 2.82-2.82 0-1.56-1.27-2.82-2.82-2.82ZM18.95 13.871c-1.55 0-2.82 1.26-2.82 2.82 0 1.56 1.26 2.82 2.82 2.82 1.56 0 2.82-1.26 2.82-2.82 0-1.56-1.26-2.82-2.82-2.82Z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.07 5.23c-1.61-.16-3.22-.28-4.84-.37v-.01l-.22-1.3c-.15-.92-.37-2.3-2.71-2.3h-2.62c-2.33 0-2.55 1.32-2.71 2.29l-.21 1.28c-.93.06-1.86.12-2.79.21l-2.04.2c-.42.04-.72.41-.68.82.04.41.4.71.82.67l2.04-.2c5.24-.52 10.52-.32 15.82.21h.08c.38 0 .71-.29.75-.68a.766.766 0 0 0-.69-.82ZM19.23 8.14c-.24-.25-.57-.39-.91-.39H5.68c-.34 0-.68.14-.91.39-.23.25-.36.59-.34.94l.62 10.26c.11 1.52.25 3.42 3.74 3.42h6.42c3.49 0 3.63-1.89 3.74-3.42l.62-10.25c.02-.36-.11-.7-.34-.95Zm-5.57 9.61h-3.33c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3.33c.41 0 .75.34.75.75s-.34.75-.75.75Zm.84-4h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Z"/></svg>',
  pencil:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 22H3c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h18c.41 0 .75.34.75.75s-.34.75-.75.75ZM19.02 3.482c-1.94-1.94-3.84-1.99-5.83 0l-1.21 1.21c-.1.1-.14.26-.1.4a8.129 8.129 0 0 0 5.53 5.53.4.4 0 0 0 .41-.1l1.2-1.21c.99-.98 1.47-1.93 1.47-2.89.01-.99-.47-1.95-1.47-2.94ZM15.61 11.53c-.29-.14-.57-.28-.84-.44a8.8 8.8 0 0 1-.64-.42c-.17-.11-.37-.27-.56-.43a1.22 1.22 0 0 1-.17-.15c-.33-.28-.7-.64-1.03-1.04-.03-.02-.08-.09-.15-.18-.1-.12-.27-.32-.42-.55a5.49 5.49 0 0 1-.39-.59c-.16-.27-.3-.54-.44-.82a6.88 6.88 0 0 1-.061-.135c-.148-.333-.583-.43-.84-.173L4.34 12.331c-.13.13-.25.38-.28.55l-.54 3.83c-.1.68.09 1.32.51 1.75.36.35.86.54 1.4.54.12 0 .24-.01.36-.03l3.84-.54c.18-.03.43-.15.55-.28l5.722-5.721c.26-.26.161-.705-.176-.85a26.852 26.852 0 0 1-.116-.05Z"/></svg>',
  library:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 16v2.5c0 1.93-1.57 3.5-3.5 3.5H7c-1.93 0-3.5-1.57-3.5-3.5v-.65C3.5 16.28 4.78 15 6.35 15H19.5c.55 0 1 .45 1 1ZM15.5 2h-7c-4 0-5 1-5 5v7.58c.76-.67 1.76-1.08 2.85-1.08H19.5c.55 0 1-.45 1-1V7c0-4-1-5-5-5ZM13 10.75H8c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Zm3-3.5H8c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h8c.41 0 .75.34.75.75s-.34.75-.75.75Z"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C9.38 2 7.25 4.13 7.25 6.75c0 2.57 2.01 4.65 4.63 4.74.08-.01.16-.01.22 0h.07a4.738 4.738 0 0 0 4.58-4.74C16.75 4.13 14.62 2 12 2ZM17.08 14.149c-2.79-1.86-7.34-1.86-10.15 0-1.27.85-1.97 2-1.97 3.23s.7 2.37 1.96 3.21c1.4.94 3.24 1.41 5.08 1.41 1.84 0 3.68-.47 5.08-1.41 1.26-.85 1.96-1.99 1.96-3.23-.01-1.23-.7-2.37-1.96-3.21Z"/></svg>',
};

/* ---------- state ---------- */
try{
  for (const k of Object.keys(localStorage)){
    if (k.startsWith('rich' + 'music.')){
      const nk = 'muzrixstream.' + k.slice(10);
      if (localStorage.getItem(nk) === null) localStorage.setItem(nk, localStorage.getItem(k));
      localStorage.removeItem(k);
    }
  }
}catch{}
const store = {
  get(k, d){ try{ const v = JSON.parse(localStorage.getItem('muzrixstream.'+k)); return v ?? d; }catch{ return d; } },
  set(k, v){ try{ localStorage.setItem('muzrixstream.'+k, JSON.stringify(v)); }catch{}
    if (typeof scheduleSync === 'function' && !['authToken','authEmail','authApi'].includes(k)) scheduleSync(); },
};
/* ---------- akun: mode tamu (localStorage) / login (D1 via Worker) ---------- */
const SYNC_KEYS = ['favorites','played','playlists','imported','searchHistory','stats','volume','theme','hq','sponsorblock','autoplay','speed','profile','followedArtists','savedAlbums','followedPlaylists'];
let syncTimer = null;
const AUTH_API = 'https://muzrix-auth.iqjnyjtnw-b23.workers.dev';
const ANALYTICS_API = 'https://muzrix-analistik.iqjnyjtnw-b23.workers.dev';
const authApi = () => AUTH_API;
const authToken = () => store.get('authToken', '');
let currentProfile = null;
try{ localStorage.removeItem('muzrixstream.profile'); }catch{}
const getProfile = () => (authToken() && currentProfile) ? currentProfile : {};
function collectData(){
  const d = {};
  for (const k of SYNC_KEYS) d[k] = k === 'profile' ? currentProfile : store.get(k, null);
  return d;
}
function unionBy(local, remote, keyFn){
  const seen = new Set(), out = [];
  for (const item of [...(Array.isArray(local) ? local : []), ...(Array.isArray(remote) ? remote : [])]){
    const k = keyFn(item);
    if (k === undefined || k === null || seen.has(k)) continue;
    seen.add(k); out.push(item);
  }
  return out;
}
function mergeData(remote, local){
  remote = remote || {}; local = local || {};
  const d = {};
  d.favorites = unionBy(local.favorites, remote.favorites, t => t && t.videoId);
  d.played = unionBy(local.played, remote.played, t => t && t.videoId).slice(0, 50);
  const plById = new Map();
  for (const pl of [...(Array.isArray(remote.playlists) ? remote.playlists : []),
                    ...(Array.isArray(local.playlists) ? local.playlists : [])]){
    if (!pl || !pl.id) continue;
    const prev = plById.get(pl.id);
    const score = x => (x.updatedAt || 0) * 10000 + ((x.tracks || []).length);
    if (!prev || score(pl) >= score(prev)) plById.set(pl.id, pl);
  }
  d.playlists = [...plById.values()];
  d.imported = unionBy(local.imported, remote.imported, x => x && x.id).slice(0, 50);
  d.followedArtists = unionBy(local.followedArtists, remote.followedArtists, x => x && x.id);
  d.searchHistory = unionBy(local.searchHistory, remote.searchHistory, x => x).slice(0, 7);
  d.stats = { ...(remote.stats || {}) };
  for (const [id, st] of Object.entries(local.stats || {})){
    const r = d.stats[id];
    d.stats[id] = r ? { ...r, ...st, plays: Math.max(r.plays || 0, st.plays || 0),
      secs: Math.max(r.secs || 0, st.secs || 0), last: Math.max(r.last || 0, st.last || 0) } : st;
  }
  d.profile = (remote.profile && (remote.profile.username || remote.profile.avatar)) ? remote.profile : (local.profile || null);
  for (const k of ['volume','theme','hq','sponsorblock','autoplay','speed'])
    d[k] = (remote[k] !== null && remote[k] !== undefined) ? remote[k] : local[k];
  return d;
}
function applyData(d){
  if (!d) return;
  currentProfile = d.profile || null;
  try{ localStorage.removeItem('muzrixstream.profile'); }catch{}
  const defaults = { favorites: [], played: [], playlists: [], imported: [], searchHistory: [], stats: {}, followedArtists: [], savedAlbums: [], followedPlaylists: [] };
  for (const k of SYNC_KEYS){
    if (k === 'profile') continue;
    const v = (d[k] !== null && d[k] !== undefined) ? d[k] : defaults[k];
    try{
      if (v === undefined) localStorage.removeItem('muzrixstream.'+k);
      else localStorage.setItem('muzrixstream.'+k, JSON.stringify(v));
    }catch{}
  }
  S.favorites = store.get('favorites', []); S.played = store.get('played', []);
  S.followedArtists = store.get('followedArtists', []); S.savedAlbums = store.get('savedAlbums', []); S.followedPlaylists = store.get('followedPlaylists', []);
  S.playlists = store.get('playlists', []); S.stats = store.get('stats', {});
  S.volume = store.get('volume', S.volume); S.theme = store.get('theme', S.theme);
  S.hq = store.get('hq', S.hq); S.sponsorblock = store.get('sponsorblock', S.sponsorblock);
  S.autoplay = store.get('autoplay', S.autoplay); S.speed = store.get('speed', S.speed);
  if (typeof applyTheme === 'function') applyTheme();
  if (typeof syncSettingsUI === 'function') syncSettingsUI();
  if (typeof syncLikeUI === 'function') syncLikeUI();
  const vol = document.querySelector('#volRange');
  if (vol){ vol.value = S.volume; if (typeof paintRange === 'function') paintRange(vol); }
  renderNav();
}
async function authFetch(path, opts = {}){
  const base = authApi();
  if (!base) throw new Error('Server akun belum terhubung.');
  const r = await fetch(base + path, { ...opts,
    headers: { 'Content-Type': 'application/json',
      ...(authToken() ? { Authorization: 'Bearer ' + authToken() } : {}), ...(opts.headers || {}) } });
  const d = await r.json().catch(() => ({}));
  if (!r.ok){
    if (r.status === 401 && path === '/data' && authToken()){
      currentProfile = null; try{ localStorage.removeItem('muzrixstream.authToken'); localStorage.removeItem('muzrixstream.authEmail'); localStorage.removeItem('muzrixstream.profile'); }catch{}
      toast('Sesi login habis. Masuk lagi di Pengaturan > Akun agar data tersinkron.', true);
      if (S.view === 'settings') renderView('settings', {});
    }
    throw new Error(d.error || ('HTTP ' + r.status));
  }
  return d;
}
function syncNow(){
  if (!authToken() || !authApi()) return;
  clearTimeout(syncTimer);
  authFetch('/data', { method: 'PUT', body: JSON.stringify(collectData()) }).catch(() => {});
}
function scheduleSync(){
  if (!authToken() || !authApi()) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    authFetch('/data', { method: 'PUT', body: JSON.stringify(collectData()) }).catch(() => {});
  }, 1500);
}
async function doAuth(mode){
  const email = ($('#authEmail') || {}).value || '';
  const password = ($('#authPassword') || {}).value || '';
  const btn = document.querySelector('.btn-auth');
  if (btn && btn.disabled) return;
  const btnLabel = btn ? btn.innerHTML : '';
  if (btn){
    btn.disabled = true;
    btn.classList.add('loading');
    btn.innerHTML = '<span class="btn-spinner"></span>' + (mode === 'register' ? 'Mendaftar...' : 'Masuk...');
  }
  try{
    const d = await authFetch(mode === 'register' ? '/register' : '/login',
      { method: 'POST', body: JSON.stringify({ email, password }) });
    store.set('authToken', d.token); store.set('authEmail', d.email);
    const uname = ($('#authUsername') || {}).value || '';
    if (uname.trim()) currentProfile = { ...(currentProfile || {}), username: uname.trim() };
    const remote = await authFetch('/data');
    applyData(remote.data || {});
    toast('Masuk sebagai ' + d.email + '. Data akun dimuat.');
    renderNav();
    if (window.muzrixTrack) window.muzrixTrack('visit');
    showSplash(() => navigate('home'));
  }catch(e){
    toast(e.message, true);
    if (btn){ btn.disabled = false; btn.classList.remove('loading'); btn.innerHTML = btnLabel; }
  }
}
/* splash screen 5 detik setelah masuk/daftar berhasil:
   detik 0-2 animasi logo, lalu logo hilang diganti slideshow teks */
function showSplash(done){
  document.getElementById('splashScreen')?.remove();
  const el = document.createElement('div');
  el.id = 'splashScreen';
  el.innerHTML = `
    <div class="splash-logo"><img src="/logo.svg" alt="Muzrix"><span class="splash-ring"></span><span class="splash-ring r2"></span></div>
    <div class="splash-brand">Muzrix</div>
    <div class="splash-text" id="splashText"></div>
    <div class="splash-skip">Ketuk untuk lewati</div>`;
  document.body.appendChild(el);
  // sekalian muat data di belakang splash: sampai Home langsung tampil, tanpa loading lagi
  ['/api/home', '/api/charts', '/api/moods'].forEach(path => apiCached(path).catch(() => {}));
  const texts = ['Menyimpan musik kamu', 'Menyiapkan rekomendasi musik', 'Menyinkronkan playlist & favorit'];
  const timers = [];
  texts.forEach((t, i) => {
    timers.push(setTimeout(() => {
      el.classList.add('splash-textmode');
      const tx = el.querySelector('#splashText');
      tx.textContent = t;
      tx.classList.remove('splash-pop'); void tx.offsetWidth; tx.classList.add('splash-pop');
    }, 2000 + i * 1000));
  });
  let finished = false;
  const finish = () => {
    if (finished) return; finished = true;
    timers.forEach(clearTimeout);
    el.classList.add('splash-out');
    setTimeout(() => { el.remove(); done && done(); }, 350);
  };
  timers.push(setTimeout(finish, 5000));
  el.addEventListener('click', finish);
}
function authPageHTML(mode){
  const register = mode === 'register';
  return `<div class="auth-page">
    <img class="auth-logo" src="/logo.svg" alt="Muzrix">
    <h1>${register ? 'Daftar untuk mulai mendengarkan' : 'Masuk ke Muzrix'}</h1>
    ${register ? `<label for="authUsername">Username</label>
    <input type="text" id="authUsername" placeholder="Nama tampilanmu" autocomplete="username">` : ''}
    <label for="authEmail">Email</label>
    <input type="text" id="authEmail" placeholder="email@kamu.com" autocomplete="email">
    <label for="authPassword">Password</label>
    <input type="password" id="authPassword" placeholder="Minimal 6 karakter" autocomplete="${register ? 'new-password' : 'current-password'}">
    <button class="btn-auth" data-action="auth-submit" data-mode="${mode}">${register ? 'Daftar' : 'Masuk'}</button>
    <p class="auth-switch">${register ? 'Sudah punya akun?' : 'Belum punya akun?'}
      <button data-action="auth-open" data-mode="${register ? 'login' : 'register'}">${register ? 'Masuk di sini' : 'Daftar di Muzrix'}</button></p>
    <p class="auth-switch"><button data-action="nav" data-view="home">Lanjut sebagai tamu</button></p>
  </div>`;
}
function bindAuthPage(mode){
  const pw = $('#authPassword');
  if (pw) pw.addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(mode); });
}
const S = {
  stack: [], stackIdx: -1, view: 'home',
  queue: [], qIndex: -1, current: null, playing: false, wantPlaying: false,
  shuffle: false, repeat: 0, // 0 mati, 1 semua, 2 satu lagu
  panelTab: 'detail', fpTab: 'lyrics', detailShown: false, lyricsExpanded: false, lyricIdx: -1, coverColors: {}, related: [],
  lyrics: { forId:null, lines:[], plain:null, source:null, loading:false },
  segments: [], lyricsBrowseId: null,
  favorites: store.get('favorites', []),
  followedArtists: store.get('followedArtists', []), savedAlbums: store.get('savedAlbums', []), followedPlaylists: store.get('followedPlaylists', []),
  played: store.get('played', []),
  volume: (window.innerWidth<=760?100:store.get('volume', 100)), muted: false,
  downloading: false,
  playlists: store.get('playlists', []),
  stats: store.get('stats', {}),
  theme: store.get('theme', 'dark'),
  hq: store.get('hq', false),
  sponsorblock: store.get('sponsorblock', true),
  autoplay: store.get('autoplay', true),
  speed: store.get('speed', 1),
  sleep: store.get('sleep', null),
};
let yt = null, ytReady = false, pendingPlay = null, seekDrag = false, toastTimer = null, sleepTimeout = null;

/* ---------- util ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = sec => { sec = Math.max(0, Math.floor(sec || 0)); const m = Math.floor(sec/60), s = sec%60; return m + ':' + String(s).padStart(2,'0'); };
function parseDur(d){
  if (!d) return 0;
  const p = String(d).split(':').map(Number);
  if (p.some(isNaN)) return 0;
  return p.reduce((a,b) => a*60 + b, 0);
}
function artistName(item){
  if (!item) return '';
  if (item.artist) return item.artist;
  if (Array.isArray(item.artists) && item.artists.length) return item.artists.map(a => a.name).filter(Boolean).join(', ');
  if (item.subtitle) return item.subtitle.split('•')[0].trim();
  return '';
}
function trackDuration(item){
  if (item.duration) return item.duration;
  const m = String(item.subtitle || '').match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/);
  return m ? m[1] : '';
}
function toTrack(item, fallbackThumb){
  return {
    videoId: item.videoId, title: item.title || 'Tanpa judul',
    artist: artistName(item), artists: item.artists || [],
    thumbnail: item.thumbnail || fallbackThumb || '',
    duration: trackDuration(item),
    album: typeof item.album === 'string' ? item.album : (item.album && item.album.name ? item.album.name : ''),
    albumId: item.albumId || (item.album && item.album.browseId ? item.album.browseId : ''),
  };
}
const isLiked = id => S.favorites.some(f => f.videoId === id);

async function api(path){
  const r = await fetch(API + path, { headers: { 'Accept':'application/json' } });
  let j = null;
  try{ j = await r.json(); }catch{}
  if (!r.ok) throw new Error((j && j.error) || ('API menjawab ' + r.status));
  return j;
}
/* cache data Beranda/Charts/Mood: diisi saat splash, dipakai tanpa fetch ulang */
const apiCache = new Map();
function apiCached(path){
  const hit = apiCache.get(path);
  if (hit && hit.data){
    if (Date.now() - hit.at >= 120000 && !hit.refreshing){
      hit.refreshing = true;
      api(path).then(data => { apiCache.set(path, { at: Date.now(), promise: Promise.resolve(data), data }); })
        .catch(() => { hit.refreshing = false; });
    }
    return Promise.resolve(hit.data);
  }
  if (hit) return hit.promise;
  const promise = api(path).then(data => { apiCache.set(path, { at: Date.now(), promise: Promise.resolve(data), data }); return data; })
    .catch(e => { apiCache.delete(path); throw e; });
  apiCache.set(path, { at: Date.now(), promise, data: null });
  return promise;
}
const peekCached = path => {
  const hit = apiCache.get(path);
  return hit && hit.data ? hit.data : null;
};
function toast(msg, isError=false, sticky=false){
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'show' + (isError ? ' error' : '');
  clearTimeout(toastTimer);
  if (!sticky) toastTimer = setTimeout(() => { t.className = ''; }, 3400);
}
function hideToast(){ $('#toast').className = ''; }

/* registry item yang sedang dirender (untuk klik) */
let regSeq = 0; const REG = new Map();
function reg(data){ const id = ++regSeq; REG.set(id, data); if (REG.size > 600) REG.delete(REG.keys().next().value); return id; }

/* ---------- potongan UI ---------- */
function coverImg(src, alt){
  return `<img src="${esc(src || '')}" alt="${esc(alt || '')}" loading="lazy" onerror="this.style.visibility='hidden'">`;
}
function cardHTML(item){
  const id = reg({ item });
  const typeLabel = { song:'Lagu', video:'Video', album:'Album', artist:'Artis', playlist:'Playlist' }[item.type] || '';
  return `<button class="card ${item.type === 'artist' ? 'artist' : ''}" data-action="open-item" data-reg="${id}" aria-label="${esc(item.title)}">
    <div class="cover">${coverImg(item.thumbnail, item.title)}
      ${item.videoId ? `<span class="play-badge">${I.play}</span>` : ''}
    </div>
    ${typeLabel ? `<span class="type-tag">${typeLabel}</span>` : ''}
    <h3>${esc(item.title)}</h3>
    <p>${esc(item.subtitle || artistName(item))}</p>
  </button>`;
}
function rowHTML(item, idx, ctxTracks, fallbackThumb, opts = {}){
  const track = toTrack(item, fallbackThumb);
  const id = reg({ track, ctx: ctxTracks });
  const playing = S.current && S.current.videoId === track.videoId;
  return `<div class="row ${playing ? 'playing' : ''}" data-action="play-row" data-vid="${esc(track.videoId)}" data-num="${idx + 1}" data-reg="${id}" role="button" tabindex="0" aria-label="Putar ${esc(track.title)}">
    <span class="num">${playing ? '<span class="eq"><i></i><i></i><i></i></span>' : (idx + 1)}</span>
    <span class="row-main">${coverImg(track.thumbnail, track.title)}
      <span style="min-width:0"><span class="row-title" style="display:block">${esc(track.title)}</span>
      <span class="row-artist" style="display:block">${esc(track.artist)}</span></span>
    </span>
    <span class="row-album">${esc(track.album || (item.album && item.album.name) || '')}</span>
    <span class="row-dur">${esc(track.duration || '')}</span>
    <button class="heart-btn ${isLiked(track.videoId) ? 'liked' : ''}" data-action="like" data-reg="${id}" aria-label="Sukai ${esc(track.title)}" title="Sukai">${isLiked(track.videoId) ? I.heartFill : I.heart}</button>
    <button class="icon-btn" data-action="track-menu" data-reg="${id}" aria-label="Menu lagu ${esc(track.title)}" title="Menu">${I.dots}</button>
  </div>`;
}
function sectionHTML(sec, fallbackThumb){
  if (!sec || !Array.isArray(sec.items) || !sec.items.length) return '';
  if (sec.list){
    const songs = sec.items.filter(i => i.videoId);
    const ctx = songs.map(i => toTrack(i, fallbackThumb));
    return `<section class="section"><div class="section-head"><h2>${esc(sec.title)}</h2></div>
      <div class="rows">${sec.items.map((it, i) => it.videoId ? rowHTML(it, i, ctx, fallbackThumb) : '').join('')}</div></section>`;
  }
  return `<section class="section"><div class="section-head"><h2>${esc(sec.title)}</h2>
    <span class="section-nav">
      <button class="section-nav-btn" data-action="scroll-prev" aria-label="Geser ke kiri">${I.chevL}</button>
      <button class="section-nav-btn" data-action="scroll-next" aria-label="Geser ke kanan">${I.chevR}</button>
    </span></div>
    <div class="hscroll">${sec.items.map(cardHTML).join('')}</div></section>`;
}
function skeletonHTML(){
  const cards = Array.from({length:6}, () =>
    `<div class="skel"><div class="b" style="aspect-ratio:1;margin-bottom:14px"></div><div class="b" style="height:15px;width:80%;margin-bottom:8px"></div><div class="b" style="height:13px;width:55%"></div></div>`).join('');
  return `<div class="section"><div class="skel b" style="height:26px;width:220px;margin-bottom:16px"></div><div class="skel-grid">${cards}</div></div>
          <div class="section"><div class="skel b" style="height:26px;width:180px;margin-bottom:16px"></div><div class="skel-grid">${cards}</div></div>`;
}
function errorHTML(msg){
  return `<div class="state-box"><h2>Tidak bisa memuat</h2><p>${esc(msg)}</p>
    <button class="btn-white" data-action="retry">Coba lagi</button></div>`;
}
function emptyHTML(title, msg){
  return `<div class="state-box"><h2>${esc(title)}</h2><p>${esc(msg)}</p></div>`;
}

/* ---------- router / view ---------- */
const NAV = [
  { view:'home', label:'Beranda', icon:I.home },
  { view:'search', label:'Cari', icon:I.search },
  { view:'charts', label:'Charts', icon:I.chart },
  { view:'moods', label:'Mood & Genre', icon:I.grid },
];
const LIB = [
  { view:'liked', label:'Lagu Disukai', icon:I.heart },
  { view:'artists', label:'Artis Diikuti', icon:I.mic },
  { view:'history', label:'Terakhir Diputar', icon:I.history },
  { view:'stats', label:'Statistik', icon:I.chart },
  { view:'settings', label:'Pengaturan', icon:I.gear },
];
function syncProfileBtn(){
  const b = $('#btnProfile'); if (!b) return;
  const prof = getProfile();
  if (!authToken()){ b.hidden = false; b.innerHTML = I.user; return; }
  b.hidden = false;
  b.innerHTML = prof.avatar ? `<img src="${esc(prof.avatar)}" alt="">`
    : esc((prof.username || store.get('authEmail','M') || 'M').charAt(0).toUpperCase());
}
function renderNav(){
  syncProfileBtn();
  const mainNav = [
    { view:'home', label:'Beranda', icon:I.home },
    { view:'liked', label:'Koleksi', icon:I.grid },
    { view:'artists', label:'Artis', icon:I.mic },
    { view:'search', label:'Cari', icon:I.search },
  ];
  $('#sideNav').innerHTML = mainNav.map(n =>
    `<button class="nav-btn ${S.view === n.view ? 'active' : ''}" data-action="nav" data-view="${n.view}">${n.icon}${n.label}</button>`).join('');
  const moreNav = [
    { view:'charts', label:'Charts', icon:I.chart },
    { view:'moods', label:'Mood & Genre', icon:I.note },
    { view:'history', label:'Terakhir Diputar', icon:I.history },
    { view:'stats', label:'Statistik', icon:I.chart },
    { view:'settings', label:'Pengaturan', icon:I.gear },
  ];
  $('#sideLib').innerHTML = moreNav.map(n =>
    `<button class="nav-btn nav-small ${S.view === n.view ? 'active' : ''}" data-action="nav" data-view="${n.view}">${n.icon}${n.label}</button>`).join('');
  const sideCard = $('#sideCard');
  if (sideCard){
    const prof = getProfile();
    const akun = store.get('authEmail', '');
    const uname = prof.username || (akun ? akun.split('@')[0] : 'Tamu');
    sideCard.innerHTML = `<span class="side-ava">${prof.avatar ? `<img src="${esc(prof.avatar)}" alt="">` : esc(uname.slice(0, 1).toUpperCase())}</span><span class="side-who"><b>${esc(uname)}</b><small>${akun ? esc(akun) : 'Masuk ke akun'}</small></span>`;
    if (akun){ sideCard.dataset.action = 'nav'; sideCard.dataset.view = 'settings'; }
    else { sideCard.dataset.action = 'auth-open'; sideCard.dataset.mode = 'login'; }
  }
  const sideItems = [
    ...S.playlists.map(pl => `<button class="side-pl ${S.view === 'playlist' && S.viewPlaylistId === pl.id ? 'active' : ''}" data-action="open-playlist" data-pid="${esc(pl.id)}">${I.library}<span>${esc(pl.name)}</span><span class="side-count">${pl.tracks.length || ''}</span></button>`),
    ...S.followedPlaylists.map(pl => `<button class="side-pl" data-action="open-imported" data-id="${esc(pl.id)}" data-kind="Playlist" data-title="${esc(pl.title)}">${I.library}<span>${esc(pl.title)}</span></button>`),
    ...store.get('imported', []).map(pl => `<button class="side-pl" data-action="open-imported" data-id="${esc(pl.id)}" data-kind="${esc(pl.kind)}" data-title="${esc(pl.title)}">${I.library}<span>${esc(pl.title)}</span></button>`)
  ];
  $('#sidePlaylists').innerHTML = sideItems.slice(0, 4).join('') +
    (sideItems.length > 4 ? `<button class="side-pl" data-action="nav" data-view="playlists">${I.chevR}<span>Lihat semua playlist</span></button>` : '') +
    `<button class="side-pl" data-action="create-playlist">${I.plus}<span>Buat Playlist</span></button>`;
  const mobile = [mainNav[0], mainNav[3], mainNav[2], { ...mainNav[1], icon:I.koleksiMobile }];
  $('#bottomNav').innerHTML = mobile.map(n =>
    `<button class="${S.view === n.view ? 'active' : ''}" data-action="nav" data-view="${n.view}">${n.icon}${n.label}</button>`).join('');
  $('#btnBack').disabled = S.stackIdx <= 0;
  $('#btnFwd').disabled = S.stackIdx >= S.stack.length - 1;
}
const ROUTES = { home:'/home', search:'/search', moods:'/explore', charts:'/charts',
  liked:'/collection', playlists:'/playlist', playlist:'/myplaylist', history:'/history',
  stats:'/stats', artists:'/artists', settings:'/settings', auth:'/login', browse:'/browse' };
function routeFor(view, params = {}){
  let path = ROUTES[view] || '/home';
  const q = new URLSearchParams();
  if (view === 'search' && params.q) q.set('q', params.q);
  if (view === 'search' && params.filter) q.set('filter', params.filter);
  if (view === 'playlist' && params.id) q.set('id', params.id);
  if (view === 'browse' && params.id){ q.set('id', params.id); if (params.kind) q.set('kind', params.kind); if (params.title) q.set('title', params.title); if (params.params) q.set('params', params.params); }
  if (view === 'auth' && params.mode) q.set('mode', params.mode);
  const qs = q.toString();
  return path + (qs ? '?' + qs : '');
}
function navigate(view, params = {}, push = true){
  if (push){
    S.stack = S.stack.slice(0, S.stackIdx + 1);
    S.stack.push({ view, params });
    S.stackIdx = S.stack.length - 1;
    try{ history.pushState({ view, params }, '', routeFor(view, params)); }catch{}
  }
  S.view = view;
  document.querySelectorAll('#topbar .lib-head').forEach(n => n.remove());
  document.body.dataset.view = view;
  document.body.classList.toggle('auth-mode', view === 'auth');
  const mt = document.getElementById('mobileTitle');
  if (mt) mt.textContent = view === 'settings' ? 'Pengaturan' : view === 'artists' ? 'Artis Diikuti' : 'Perpustakaan';
  S.viewPlaylistId = view === 'playlist' ? params.id : null;
  renderNav();
  $('#content').scrollTop = 0; const mn = $('#main'); if (mn) mn.scrollTop = 0;
  renderView(view, params);
}
window.addEventListener('resize', () => requestAnimationFrame(applyMarquee));
window.addEventListener('popstate', e => {
  const st = e.state;
  if (st && st.view){ S.view = st.view; document.body.dataset.view = st.view; document.body.classList.toggle('auth-mode', st.view === 'auth'); renderNav(); renderView(st.view, st.params || {}); }
  else routeFromUrl();
});
async function routeFromUrl(){
  const path = location.pathname;
  const q = new URLSearchParams(location.search);
  if ((path === '/song' || path === '/watch') && q.get('id') || path === '/watch' && q.get('v')){
    const v = q.get('id') || q.get('v');
    navigate('home', {}, false);
    try{
      const d = await api('/api/next?videoId=' + encodeURIComponent(v));
      const item = (d.queue || []).find(t => t.videoId === v) || (d.queue || [])[0];
      if (item) playTrack(toTrack(item), null);
    }catch{}
    return;
  }
  const map = { '/':'home', '/home':'home', '/search':'search', '/explore':'moods',
    '/collection':'liked', '/koleksi':'liked', '/liked':'liked', '/playlist':'playlists', '/myplaylist':'playlist',
    '/charts':'charts', '/history':'history', '/artists':'artists', '/artis':'artists', '/stats':'stats', '/statistik':'stats',
    '/settings':'settings', '/pengaturan':'settings', '/login':'auth', '/register':'auth', '/browse':'browse' };
  const view = map[path] || 'home';
  const params = {};
  if (view === 'search'){ params.q = q.get('q') || ''; params.filter = q.get('filter') || ''; }
  if (view === 'playlist') params.id = q.get('id') || '';
  if (view === 'browse'){ params.id = q.get('id') || ''; params.kind = q.get('kind') || 'Playlist'; params.title = q.get('title') || ''; params.params = q.get('params') || ''; }
  if (view === 'auth') params.mode = path === '/register' ? 'register' : (q.get('mode') || 'login');
  S.stack = [{ view, params }]; S.stackIdx = 0;
  navigate(view, params, false);
}
function followedArtistsHTML(title){
  if (!S.followedArtists.length)
    return `<div class="section-head"><h2>${title}</h2></div>` +
      emptyHTML('Belum mengikuti artis', 'Buka halaman artis lalu tekan tombol Ikuti, artisnya akan tersimpan di sini.');
  return (title ? `<div class="section-head"><h2>${title}</h2></div>` : '') + `<div class="artist-grid">` +
    S.followedArtists.map(a => `<button class="artist-card" data-action="open-followed-artist" data-id="${esc(a.id)}" data-title="${esc(a.name)}">
      ${a.thumbnail ? `<img src="${esc(a.thumbnail)}" alt="">` : `<span class="artist-ava-fallback">${esc((a.name || 'A').slice(0,1).toUpperCase())}</span>`}
      <span class="artist-kind">Artis</span><b>${esc(a.name)}</b></button>`).join('') + `</div>`;
}
async function loadKoleksiMood(){
  const box = document.getElementById('koleksiMood');
  if (!box) return;
  try{
    const d = await apiCached('/api/moods');
    box.innerHTML = (d.categories || []).map(cat => {
      const id = reg({ mood: cat });
      const bg = /^#[0-9a-f]{3,8}$/i.test(cat.color || '') ? cat.color : '#535353';
      return `<button class="mood-tile" style="background:${bg}" data-action="open-mood" data-reg="${id}"><span>${esc(cat.title)}</span></button>`;
    }).join('');
  }catch{}
}
function koleksiSectionsHTML(){
  const parts = [];
  if (S.playlists.length || S.followedPlaylists.length || store.get('imported', []).length)
    parts.push(`<section class="section"><div class="section-head"><h2>Playlist Saya</h2></div>${playlistsHTML('', true)}</section>`);
  if (S.followedArtists.length)
    parts.push(`<section class="section"><div class="section-head"><h2>Artis Diikuti</h2></div>${followedArtistsHTML('')}</section>`);
  if (S.savedAlbums.length)
    parts.push(`<section class="section"><div class="section-head"><h2>Album Tersimpan</h2></div>${savedAlbumsHTML()}</section>`);
  return parts.join('');
}
function placeLibHead(){
  const head = document.querySelector('#content .lib-head');
  const bar = document.querySelector('#topbar');
  if (head && bar){ bar.querySelectorAll('.lib-head').forEach(n => n.remove()); bar.appendChild(head); }
}
async function renderView(view, params){
  if (view !== 'liked') document.querySelectorAll('#topbar .lib-head').forEach(n => n.remove());
  const c = $('#content');
  const token = ++renderView.seq;
  const alive = () => token === renderView.seq;
  try{
    if (view === 'home' || view === 'charts'){
      const path = view === 'home' ? '/api/home' : '/api/charts';
      if (!peekCached(path)) c.innerHTML = skeletonHTML();
      const d = await apiCached(path);
      if (!alive()) return;
      let html = '';
      if (view === 'home'){
        const heroCtx = (d.sections || []).flatMap(s => s.items || []).filter(i => i.videoId).slice(0, 20).map(i => toTrack(i));
        const heroId = heroCtx.length ? reg({ ctx: heroCtx }) : '';
        html += `<h1 class="view-title">Beranda</h1><section class="hero"><div><h2>Musik favoritmu,<br>selalu menemanimu.</h2><p>Nikmati lagu, lirik, dan antrean dalam satu tempat.</p><span class="hero-btns">${heroCtx.length ? `<button class="hero-play" data-action="play-ctx" data-reg="${heroId}">${(S.playing && S.current && heroCtx.some(t => t.videoId === S.current.videoId)) ? I.pause + ' Jeda' : I.play + ' Putar sekarang'}</button>` : ''}<button class="hero-ghost" data-action="nav" data-view="moods">Jelajahi Mood &amp; Genre</button></span></div><div class="hero-art"><img src="/logo.svg" alt=""></div></section>`;
      }
      if (view === 'home' && S.followedArtists.length){
        const fa = S.followedArtists[0];
        html += `<section class="section artist-anda"><div class="section-head"><h2>Artis Anda</h2><button class="see-all" data-action="nav" data-view="artists">Lihat semua</button></div><div class="artist-anda-card">${fa.thumbnail ? `<img src="${esc(fa.thumbnail)}" alt="">` : ''}<div><h3>${esc(fa.name)}</h3><p>Artis yang kamu ikuti</p><button data-action="open-followed-artist" data-id="${esc(fa.id)}" data-title="${esc(fa.name)}">${I.play} Lanjut dengar</button></div></div></section>`;
      }
      if (view === 'home' && S.played.length){
        const ctx = S.played.slice(0, 20);
        html += `<section class="section"><div class="section-head"><h2>Terakhir diputar</h2></div>
          <div class="rows">${ctx.slice(0,5).map((t,i) => rowHTML(t, i, ctx)).join('')}</div></section>`;
      }
      html += (d.sections || []).map(s => sectionHTML(s)).join('');
      c.innerHTML = html || emptyHTML('Belum ada konten', 'API tidak mengembalikan section apa pun.');
    }
    else if (view === 'moods'){
      if (!peekCached('/api/moods')) c.innerHTML = skeletonHTML();
      const d = await apiCached('/api/moods');
      if (!alive()) return;
      const tiles = (d.categories || []).map(cat => {
        const id = reg({ mood: cat });
        const bg = /^#[0-9a-f]{3,8}$/i.test(cat.color || '') ? cat.color : '#535353';
        return `<button class="mood-tile" style="background:${bg}" data-action="open-mood" data-reg="${id}"><span>${esc(cat.title)}</span></button>`;
      }).join('');
      c.innerHTML = `<h1 class="view-title">Mood &amp; Genre</h1><div class="mood-grid">${tiles}</div>`;
    }
    else if (view === 'search'){
      const q = params.q || '', filter = params.filter || '';
      if (!q){
        if (!peekCached('/api/moods') && !peekCached('/api/home')) c.innerHTML = `<h1 class="view-title">Cari</h1>` + skeletonHTML();
        const [moods, home] = await Promise.all([
          apiCached('/api/moods').catch(() => ({ categories: [] })),
          apiCached('/api/home').catch(() => ({ sections: [] })),
        ]);
        if (!alive()) return;
        let body = '';
        const reco = (home.sections || [])
          .flatMap(sec => sec.items || []).filter(i => i.videoId).slice(0, window.innerWidth <= 760 ? 4 : 10);
        if (reco.length){
          const ctx = reco.map(i => toTrack(i));
          body += `<div class="section-head"><h2>Rekomendasi untukmu</h2></div>
            <div class="rows">${reco.map((it, i) => rowHTML(it, i, ctx)).join('')}</div>`;
        }
        const tiles = (moods.categories || []).map(cat => {
          const id = reg({ mood: cat });
          const bg = /^#[0-9a-f]{3,8}$/i.test(cat.color || '') ? cat.color : '#535353';
          return `<button class="mood-tile" style="background:${bg}" data-action="open-mood" data-reg="${id}"><span>${esc(cat.title)}</span></button>`;
        }).join('');
        if (tiles) body += `<div class="section-head"><h2>Browse all</h2></div><div class="mood-grid">${tiles}</div>`;
        c.innerHTML = `<h1 class="view-title">Cari</h1>` + (body ||
          `<div class="empty-center">` + emptyHTML('Mau dengar apa?', 'Ketik judul lagu, album, atau nama artis di kolom pencarian di atas.') + `</div>`);
        return;
      }
      c.innerHTML = searchHeadHTML(q, filter) + skeletonHTML();
      const d = await api('/api/search?q=' + encodeURIComponent(q) + (filter ? '&filter=' + filter : ''));
      if (!alive()) return;
      const secs = d.sections || [];
      let body = '';
      if (!secs.length) body = emptyHTML('Tidak ada hasil', `Tidak ditemukan hasil untuk "${q}". Coba kata kunci lain.`);
      else if (filter === 'songs' || filter === 'videos'){
        const items = secs.flatMap(s => s.items || []).filter(i => i.videoId);
        const ctx = items.map(i => toTrack(i));
        body = `<div class="rows">${items.map((it,i) => rowHTML(it, i, ctx)).join('')}</div>`;
      } else {
        body = secs.map(s => sectionHTML(s)).join('');
      }
      c.innerHTML = searchHeadHTML(q, filter) + body;
    }
    else if (view === 'browse'){
      const browsePath = '/api/browse?id=' + encodeURIComponent(params.id) + (params.params ? '&params=' + encodeURIComponent(params.params) : '');
      if (!peekCached(browsePath)) c.innerHTML = skeletonHTML();
      const d = await apiCached(browsePath);
      if (!alive()) return;
      c.innerHTML = browseHTML(d, params);
      paintDetailHead(d.header && d.header.thumbnail);
    }
    else if (view === 'liked' || view === 'history'){
      const list = view === 'liked' ? S.favorites : S.played;
      const title = view === 'liked' ? (window.innerWidth <= 760 ? 'Lagu Disukai' : 'Koleksi') : 'Terakhir Diputar';
      const isLib = view === 'liked' && window.innerWidth <= 760;
      const prof = getProfile();
      const libHead = isLib ? `<div class="lib-head">
          <img class="lib-logo" src="/logo.svg" alt="">
          <h1>Koleksi</h1>
          <button class="lib-icon" data-action="create-playlist" aria-label="Buat playlist">${I.plus}</button>
          <button class="lib-icon" data-action="nav" data-view="settings" aria-label="Pengaturan">${I.gear}</button>
        </div>
        <button class="lib-search" data-action="nav" data-view="search">${I.search}<span>Cari lagu, album, koleksi</span></button>
        <div class="lib-chips">
          <button class="chip active" data-action="lib-filter" data-lib="liked">Lagu Disukai</button>
          <button class="chip" data-action="lib-filter" data-lib="playlists">Playlist</button>
          <button class="chip" data-action="lib-filter" data-lib="artists">Artis</button>
          <button class="chip" data-action="lib-filter" data-lib="albums">Album</button>
        </div>` : '';
      const plSection = isLib
        ? `<div data-lib-section="playlists" hidden><div class="liked-playlists">${playlistsHTML('', true)}</div></div>
           <div data-lib-section="artists" hidden>${followedArtistsHTML('')}</div>
           <div data-lib-section="albums" hidden>${savedAlbumsHTML()}</div>` : '';
      if (!list.length){
        c.innerHTML = (isLib ? libHead : `<h1 class="view-title">${title}</h1>`) + (isLib ? `<div data-lib-section="liked">` : '') + `<div class="${plSection ? '' : 'empty-center'}">` + emptyHTML(
          view === 'liked' ? 'Belum ada lagu disukai' : 'Belum ada riwayat',
          view === 'liked' ? 'Tekan ikon hati pada lagu untuk menyimpannya di sini.' : 'Lagu yang kamu putar akan muncul di sini.') + `</div>` + (isLib ? `</div>` + plSection + `<section class="section koleksi-mood"><div class="section-head"><h2>Jelajahi Koleksi</h2></div><div class="mood-grid" id="koleksiMood"></div></section>` : (view === 'liked' ? koleksiSectionsHTML() : ''));
        if (isLib){ placeLibHead(); loadKoleksiMood(); }
        return;
      }
      const ctx = list.slice();
      const playId = reg({ ctx });
      c.innerHTML = (isLib ? libHead + `<div data-lib-section="liked">` : `<h1 class="view-title">${title}</h1>`) + `
        <div class="detail-actions" style="margin-top:0">
          <button class="btn-play-big" data-action="play-ctx" data-reg="${playId}" aria-label="Putar semua">${I.play}</button>
          <button class="btn-ghost" data-action="shuffle-ctx" data-reg="${playId}">${I.shuffle} Acak</button>
        </div>
        <div class="rows">${list.map((t,i) => rowHTML(t, i, ctx)).join('')}</div>` + (isLib ? `</div>` + plSection + `<section class="section koleksi-mood"><div class="section-head"><h2>Jelajahi Koleksi</h2></div><div class="mood-grid" id="koleksiMood"></div></section>` : (view === 'liked' ? koleksiSectionsHTML() : ''));
      if (isLib){ placeLibHead(); loadKoleksiMood(); }
    }
    else if (view === 'artists'){
      c.innerHTML = `<h1 class="view-title">Artis Diikuti</h1>` + followedArtistsHTML('');
    }
    else if (view === 'playlists'){
      c.innerHTML = playlistsHTML();
    }
    else if (view === 'playlist'){
      c.innerHTML = playlistHTML(params.id);
      const pl = findPlaylist(params.id);
      paintDetailHead(pl && pl.tracks[0] && pl.tracks[0].thumbnail);
    }
    else if (view === 'stats'){
      c.innerHTML = statsHTML();
    }
    else if (view === 'auth'){
      c.innerHTML = authPageHTML(params.mode || 'login');
      bindAuthPage(params.mode || 'login');
    }
    else if (view === 'settings'){
      c.innerHTML = settingsHTML();
    }
  }catch(e){
    if (!alive()) return;
    c.innerHTML = errorHTML(e.message || 'Terjadi kesalahan jaringan.');
  }
}
renderView.seq = 0;
function searchHeadHTML(q, filter){
  const chips = [['','Semua'],['songs','Lagu'],['albums','Album'],['artists','Artis'],['playlists','Playlist'],['videos','Video']];
  return `<h1 class="view-title">Hasil untuk &ldquo;${esc(q)}&rdquo;</h1>
    <div class="chips">${chips.map(([f,label]) =>
      `<button class="chip ${filter === f ? 'active' : ''}" data-action="chip" data-filter="${f}" data-q="${esc(q)}">${label}</button>`).join('')}</div>`;
}
function paintDetailHead(thumb){
  const head = $('.detail-head');
  if (!head || !thumb || head.classList.contains('artist')) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try{
      const cv = document.createElement('canvas');
      cv.width = cv.height = 24;
      const cx = cv.getContext('2d');
      cx.drawImage(img, 0, 0, 24, 24);
      const d = cx.getImageData(0, 0, 24, 24).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4){
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        if (lum < 18 || lum > 242) continue;
        r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
      }
      if (!n) return;
      r /= n; g /= n; b /= n;
      const mx = Math.max(r, g, b) || 1;
      const k = 118 / mx;
      const R = Math.round(r * k), G = Math.round(g * k), B = Math.round(b * k);
      head.style.background =
        `linear-gradient(180deg, rgb(${R},${G},${B}) 0%, rgba(${R},${G},${B},.55) 62%, rgba(${R},${G},${B},0) 100%)`;
    }catch{}
  };
  img.src = API + '/api/thumb?url=' + encodeURIComponent(thumb);
}
function browseHTML(d, params){
  const h = d.header || {};
  const tracks = (d.tracks || []).filter(t => t.videoId);
  const ctx = tracks.map(t => toTrack(t, h.thumbnail));
  const playId = reg({ ctx });
  const kind = params.kind || 'Playlist';
  const subParts = [];
  if (h.strapline) subParts.push(`<b>${esc(h.strapline)}</b>`);
  if (h.subtitle) subParts.push(esc(h.subtitle));
  if (tracks.length) subParts.push(tracks.length + ' lagu');
  let html = (!h.title && !h.thumbnail)
    ? `<h1 class="view-title">${esc(params.title || kind)}</h1>`
    : `<div class="detail-head ${kind === 'Artis' ? 'artist' : ''}">
      <div class="cover">${coverImg(h.thumbnail, h.title)}</div>
      <div style="min-width:0">
        <div class="detail-kind">${esc(kind)}</div>
        <h1>${esc(h.title || params.title || 'Tanpa judul')}</h1>
        <div class="detail-sub">${subParts.join(' &middot; ')}</div>
        ${h.description && kind !== 'Artis' ? `<div class="detail-sub bio-clamp" style="margin-top:8px">${esc(h.description)}</div>
        <button class="readmore-btn" data-action="bio-more" data-reg="${reg({ bio: { title: h.title || params.title || '', thumbnail: h.thumbnail, description: h.description, subtitle: h.subtitle || '' } })}">Read more</button>` : ''}
      </div>
    </div>`;
  if (tracks.length){
    const artistName = h.title || params.title || 'artis ini';
    const followed = kind === 'Artis' && S.followedArtists.some(a => a.id === params.id);
    html += kind === 'Artis'
      ? `<div class="detail-actions artist-actions">
          <button class="btn-circle" data-action="shuffle-ctx" data-reg="${playId}" aria-label="Acak" title="Acak">${I.shuffle}</button>
          <button class="btn-putar" data-action="play-ctx" data-reg="${playId}">${(S.playing && S.current && ctx.some(t => t.videoId === S.current.videoId)) ? I.pause + ' Jeda' : I.play + ' Putar'}</button>
          <button class="btn-follow ${followed ? 'following' : ''}" data-action="follow-artist" data-reg="${reg({ artist: { id: params.id, name: artistName, thumbnail: h.thumbnail || '' } })}">${I.plus}<span>${followed ? 'Mengikuti' : 'Ikuti'}</span></button>
        </div>`
      : `<div class="detail-actions">
          <button class="btn-play-big" data-action="play-ctx" data-reg="${playId}" aria-label="Putar">${I.play}</button>
          <button class="btn-ghost" data-action="shuffle-ctx" data-reg="${playId}">${I.shuffle} Acak</button>
          ${kind === 'Playlist' ? `<button class="btn-ghost btn-follow-playlist" data-action="follow-playlist" data-reg="${reg({ playlist: { id: params.id, title: h.title || params.title || 'Playlist', artist: h.strapline || h.subtitle || '', thumbnail: h.thumbnail || '' } })}">${S.followedPlaylists.some(a => a.id === params.id) ? 'Mengikuti' : 'Ikuti Playlist'}</button>` : ''}
          ${kind === 'Album' ? `<button class="btn-ghost btn-save-album" data-action="save-album" data-reg="${reg({ album: { id: params.id, title: h.title || params.title || 'Album', artist: h.strapline || h.subtitle || '', thumbnail: h.thumbnail || '' } })}">${S.savedAlbums.some(a => a.id === params.id) ? 'Tersimpan' : 'Simpan Album'}</button>` : ''}
        </div>`;
    if (kind === 'Artis' && h.description)
      html += `<div class="artist-bio">${esc(h.description)}</div><button class="readmore-btn artist-bio-btn" data-action="bio-more" data-reg="${reg({ bio: { title: h.title || params.title || '', thumbnail: h.thumbnail, description: h.description, subtitle: h.subtitle || '' } })}">Baca biografi</button>`;
    html += `
      ${kind === 'Artis' ? `<button class="artist-search" data-action="nav" data-view="search">${I.search}<span>Cari lagu</span></button><div class="section-head"><h2>${tracks.length} lagu tersedia</h2></div>` : ''}
      <div class="rows-head"><span>#</span><span>Judul</span><span>Album</span><span>Durasi</span><span></span><span></span></div>
      <div class="rows">${tracks.map((t,i) => rowHTML(t, i, ctx, h.thumbnail)).join('')}</div>`;
  }
  html += (d.sections || []).map(s => sectionHTML(s, h.thumbnail)).join('');
  if (!tracks.length && !(d.sections || []).length)
    html += emptyHTML('Belum ada isi', 'Halaman ini tidak berisi lagu atau section apa pun.');
  return html;
}
function openItem(item){
  if (!item) return;
  if ((item.type === 'song' || item.type === 'video') && item.videoId){
    playTrack(toTrack(item), null);
    return;
  }
  const kind = { album:'Album', artist:'Artis', playlist:'Playlist' }[item.type] || 'Playlist';
  const id = item.browseId || item.playlistId;
  if (id) navigate('browse', { id, params: item.params || '', kind, title: item.title });
  else if (item.videoId) playTrack(toTrack(item), null);
}

/* ---------- pemutaran (YouTube IFrame Player) ---------- */
let ytApiLoading = false, playWatchdog = null;
function createYtPlayer(){
  if (yt || !window.YT || !YT.Player) return;
  yt = new YT.Player('ytPlayer', {
    width: '720', height: '720',
    host: 'https://www.youtube.com',
    playerVars: { playsinline: 1, rel: 0, modestbranding: 1, fs: 0, controls: 0, disablekb: 1, iv_load_policy: 3, cc_load_policy: 0, vq: 'hd720', origin: location.origin },
    events: {
      onReady(){
        ytReady = true;
        try{
          const iframe = yt.getIframe && yt.getIframe();
          if (iframe) iframe.setAttribute('allow',
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        }catch{}
        try{
          if (S.muted) yt.mute(); else yt.unMute();
          yt.setVolume(S.muted ? 0 : S.volume);
        }catch{}
        applyQuality(); applySpeed();
        if (pendingPlay){ const id = pendingPlay; pendingPlay = null; yt.loadVideoById({ videoId: id, suggestedQuality: suggestedQuality() }); yt.playVideo(); }
      },
      onStateChange(e){
        if (e.data === YT.PlayerState.PLAYING){ S.playing = true; }
        else if (e.data === YT.PlayerState.PAUSED){
          // pause dari panel sistem/layar kunci dihormati seperti ramax:
          // jangan diputar ulang paksa, nanti tombol pause terasa tidak mempan
          S.playing = false;
          S.wantPlaying = false;
        }
        else if (e.data === YT.PlayerState.ENDED){
          try{
            const vid = yt.getVideoData && yt.getVideoData().video_id;
            if (vid && S.current && vid !== S.current.videoId) return;
          }catch{}
          S.playing = false; onEnded();
        }
        syncPlayUI();
      },
      onError(){
        S.playing = false; syncPlayUI();
        toast('Lagu ini tidak bisa diputar, melewati ke lagu berikutnya…', true);
        if (S.wantPlaying) setTimeout(() => stepQueue(1, true), 800);
      },
    },
  });
}
window.onYouTubeIframeAPIReady = createYtPlayer;
function ensureYtApi(){
  if (window.YT && YT.Player){ createYtPlayer(); return; }
  if (ytApiLoading) return;
  ytApiLoading = true;
  const sc = document.createElement('script');
  sc.src = 'https://www.youtube.com/iframe_api';
  sc.onload = () => { ytApiLoading = false; createYtPlayer(); };
  sc.onerror = () => { ytApiLoading = false; };
  document.head.appendChild(sc);
  setTimeout(() => { ytApiLoading = false; }, 10000);
}
function loadVideo(id){
  ensureYtApi();
  if (ytReady && yt && yt.loadVideoById){
    yt.loadVideoById({ videoId: id, suggestedQuality: suggestedQuality() });
    try{ if (!S.muted) yt.unMute(); yt.setVolume(S.muted ? 0 : S.volume); yt.playVideo(); }catch{}
  } else pendingPlay = id;
  // watchdog: kalau pemutar tidak kunjung jalan, coba sekali lagi lalu beri tahu penyebabnya
  clearTimeout(playWatchdog);
  playWatchdog = setTimeout(() => {
    if (!S.current || S.current.videoId !== id || !S.playing) return;
    let state = -1, cur = 0;
    try{ state = yt && yt.getPlayerState ? yt.getPlayerState() : -1; cur = yt && yt.getCurrentTime ? yt.getCurrentTime() : 0; }catch{}
    if (state === 1 || cur > 0.5) return;
    if (ytReady && yt){
      try{ yt.loadVideoById({ videoId: id, suggestedQuality: suggestedQuality() }); if (!S.muted) yt.unMute(); yt.setVolume(S.muted ? 0 : S.volume); yt.playVideo(); }catch{}
    } else ensureYtApi();
    playWatchdog = setTimeout(() => {
      if (!S.current || S.current.videoId !== id || !S.playing) return;
      let st = -1, ct = 0;
      try{ st = yt && yt.getPlayerState ? yt.getPlayerState() : -1; ct = yt && yt.getCurrentTime ? yt.getCurrentTime() : 0; }catch{}
      if (st === 1 || ct > 0.5) return;
      S.playing = false; syncPlayUI();
      toast('Pemutar YouTube tidak merespons. Cek koneksi, matikan adblock untuk situs ini, lalu klik lagu lagi.', true);
    }, 6000);
  }, 5000);
}
function playTrack(track, ctxTracks, index){
  if (!track || !track.videoId) return;
  if (Array.isArray(ctxTracks) && ctxTracks.length){
    S.queue = ctxTracks.slice();
    S.qIndex = typeof index === 'number' ? index : S.queue.findIndex(t => t.videoId === track.videoId);
    if (S.qIndex < 0){ S.queue.unshift(track); S.qIndex = 0; }
  } else {
    S.queue = [track]; S.qIndex = 0;
  }
  startCurrent();
  if (!ctxTracks && S.autoplay) fillRadio(track);
}
function startCurrent(){
  const track = S.queue[S.qIndex];
  if (!track) return;
  S.current = track;
  document.body.classList.remove('no-track');
  S.segments = [];
  S.lyricsBrowseId = null;
  S.lyrics = { forId: track.videoId, lines: [], plain: null, source: null, loading: true };
  S.lyricsExpanded = false; S.lyricIdx = -1; S.related = [];
  loadVideo(track.videoId);
  S.playing = true; S.wantPlaying = true;
  if (typeof bgResumeTries !== 'undefined') bgResumeTries = 0;
  if (typeof startKeepAlive === 'function') startKeepAlive();
  addPlayed(track);
  recordPlay(track);
  setTimeout(() => { applyQuality(); applySpeed(); }, 800);
  syncNowPlaying();
  syncPlayUI();
  syncRowPlaying();
  if (!S.detailShown && window.innerWidth >= 1100){
    S.detailShown = true;
    openPanel('detail', true);
  }
  renderPanel(); renderFpBody();
  fetchSegments(track.videoId);
  fetchLyrics(track);
  updateMediaSession();
}
async function fillRadio(track){
  try{
    const d = await api('/api/next?videoId=' + encodeURIComponent(track.videoId));
    if (!S.current || S.current.videoId !== track.videoId) return;
    S.lyricsBrowseId = d.lyricsBrowseId || null;
    const q = (d.queue || []).filter(t => t.videoId).map(t => toTrack(t));
    if (q.length > 1){
      const idx = q.findIndex(t => t.videoId === track.videoId);
      S.queue = q;
      S.qIndex = idx >= 0 ? idx : 0;
      if (idx < 0) S.queue.unshift(track);
      renderPanel(); renderFpBody();
    }
    if (S.lyricsBrowseId && !S.lyrics.lines.length) fetchLyrics(track, true);
    if (d.relatedBrowseId) fetchRelated(d.relatedBrowseId, track.videoId);
  }catch{ /* antrean seadanya, lagu tetap jalan */ }
}
async function openArtistFor(t){
  if (!t || !t.artist) return;
  const id = t.artists && t.artists[0] && t.artists[0].browseId;
  if (id){ navigate('browse', { id, kind: 'Artis', title: t.artist }); return; }
  try{
    const d = await api('/api/search?q=' + encodeURIComponent(t.artist) + '&filter=artists');
    const item = (d.sections || []).flatMap(sec => sec.items || []).find(i => i.browseId);
    if (item){ navigate('browse', { id: item.browseId, kind: 'Artis', title: item.title || t.artist }); return; }
  }catch{}
  toast('Halaman artis tidak ditemukan.', true);
}
function openCurrentArtist(){
  $('#fullPlayer').classList.remove('open');
  return openArtistFor(S.current);
}
function trackMenuModal(track){
  const id = reg({ track });
  openModal(`<div class="track-menu">
    <div class="track-menu-head">${coverImg(track.thumbnail, track.title)}
      <span style="min-width:0"><b>${esc(track.title)}</b><small>${esc(track.artist || '')}</small></span></div>
    <button data-action="menu-play-next" data-reg="${id}">${I.next}<span>Putar berikutnya</span></button>
    <button data-action="menu-add-queue" data-reg="${id}">${I.list}<span>Tambah ke antrean</span></button>
    <button data-action="menu-favorite" data-reg="${id}">${isLiked(track.videoId) ? I.heartFill : I.heart}<span>${isLiked(track.videoId) ? 'Hapus dari favorit' : 'Favorit'}</span></button>
    <button data-action="menu-add-playlist" data-reg="${id}">${I.listPlus}<span>Tambah ke playlist</span></button>
    <button data-action="menu-download" data-reg="${id}">${I.download}<span>Unduh</span></button>
    <button data-action="menu-share" data-reg="${id}">${I.share}<span>Bagikan</span></button>
    <button data-action="menu-artist" data-reg="${id}">${I.search}<span>Ke halaman artis</span></button>
    <div class="modal-actions"><button class="btn-ghost" data-action="modal-close">Tutup</button></div>
  </div>`);
}
function importModal(){
  openModal(`<div class="import-modal">
    <h2>Impor dari YouTube Music</h2>
    <div class="import-icon">${I.download}</div>
    <label for="importLink">LINK</label>
    <input type="text" id="importLink" placeholder="https://music.youtube.com/playlist?list=..." aria-label="Link YouTube Music">
    <p class="sub">Tempel link publik playlist, album, artis, atau lagu YouTube Music.</p>
    <button class="btn-import" data-action="import-submit">${I.download}<span>Impor</span></button>
    <button class="btn-ghost btn-import-cancel" data-action="modal-close">Batal</button>
  </div>`);
}
async function doImport(){
  const input = $('#importLink');
  const url = input ? input.value.trim() : '';
  if (!url){ toast('Tempel link-nya dulu.', true); return; }
  try{
    const r = await api('/api/resolve?url=' + encodeURIComponent(url));
    closeModal();
    if (r.kind === 'song' && r.videoId){
      const d = await api('/api/next?videoId=' + encodeURIComponent(r.videoId));
      const item = (d.queue || []).find(t => t.videoId === r.videoId) || (d.queue || [])[0];
      if (item) playTrack(toTrack(item), null);
      else toast('Lagu dari link itu tidak ditemukan.', true);
    } else if (r.kind === 'artist' && r.id){
      navigate('browse', { id: r.id, kind: 'Artis', title: 'Artis' });
    } else if ((r.kind === 'playlist' || r.kind === 'album') && r.id){
      const kind = r.kind === 'album' ? 'Album' : 'Playlist';
      let title = kind, thumb = '';
      try{
        const d = await api('/api/browse?id=' + encodeURIComponent(r.id));
        title = (d.header && d.header.title) || title;
        thumb = (d.header && d.header.thumbnail) || '';
      }catch{}
      const imported = store.get('imported', []).filter(x => x.id !== r.id);
      imported.unshift({ id: r.id, kind, title, thumbnail: thumb, url });
      store.set('imported', imported.slice(0, 50));
      renderNav();
      toast('"' + title + '" disimpan di Playlist Saya.');
      navigate('browse', { id: r.id, kind, title });
    } else toast('Link tidak dikenali.', true);
  }catch(e){
    toast('Impor gagal: ' + (e.message || 'link tidak valid'), true);
  }
}
function applyMarquee(){
  $$('.marquee').forEach(el => {
    const span = el.querySelector('span');
    if (!span) return;
    const shift = span.scrollWidth - el.clientWidth;
    if (shift > 8){ el.style.setProperty('--shift', shift + 'px'); el.classList.add('run'); }
    else el.classList.remove('run');
  });
}
function syncRowPlaying(){
  $$('.row[data-vid]').forEach(row => {
    const on = S.current && row.dataset.vid === S.current.videoId;
    row.classList.toggle('playing', !!on);
    const num = row.querySelector('.num');
    if (num) num.innerHTML = on ? '<span class="eq"><i></i><i></i><i></i></span>' : row.dataset.num;
  });
}
function userPlay(){
  S.wantPlaying = true;
  if (!ytReady || !yt){ if (S.current) pendingPlay = S.current.videoId; ensureYtApi(); return; }
  try{ if (!S.muted) yt.unMute(); yt.setVolume(S.muted ? 0 : S.volume); }catch{}
  yt.playVideo();
  const v = $('#pipVideo'); if (v && v.srcObject && v.paused) v.play().catch(() => {});
}
function userPause(){
  S.wantPlaying = false;
  S.playing = false;
  if (ytReady && yt && yt.pauseVideo) yt.pauseVideo();
  const v = $('#pipVideo'); if (v && !v.paused) v.pause();
  syncPlayUI();
}
function togglePlay(){
  if (!S.current){ toast('Pilih lagu dulu untuk mulai memutar.'); return; }
  if (!ytReady || !yt){
    pendingPlay = S.current.videoId;
    S.playing = true; syncPlayUI();
    ensureYtApi();
    toast('Memuat pemutar YouTube…');
    return;
  }
  const st = yt.getPlayerState ? yt.getPlayerState() : -1;
  if (st === YT.PlayerState.PLAYING) userPause();
  else userPlay();
}
function stepQueue(dir, auto = false){
  if (!S.queue.length) return;
  if (S.shuffle && S.queue.length > 1){
    let n; do{ n = Math.floor(Math.random() * S.queue.length); }while(n === S.qIndex);
    S.qIndex = n;
  } else {
    let n = S.qIndex + dir;
    if (n >= S.queue.length){
      if (auto && S.repeat !== 1){ S.playing = false; S.wantPlaying = false; syncPlayUI(); return; }
      n = 0;
    }
    if (n < 0) n = S.queue.length - 1;
    S.qIndex = n;
  }
  startCurrent();
}
function sleepLabel(){
  if (!S.sleep) return 'Mati';
  if (S.sleep.mode === 'track') return 'Akhir lagu ini';
  const sisa = Math.max(0, Math.ceil((S.sleep.endsAt - Date.now()) / 60000));
  return 'Berhenti dalam ' + sisa + ' menit';
}
function clearSleepTimer(){
  S.sleep = null;
  store.set('sleep', null);
  if (sleepTimeout){ clearTimeout(sleepTimeout); sleepTimeout = null; }
}
function armSleepTimer(){
  if (sleepTimeout){ clearTimeout(sleepTimeout); sleepTimeout = null; }
  if (!S.sleep || S.sleep.mode !== 'min') return;
  const ms = S.sleep.endsAt - Date.now();
  if (ms <= 0){ clearSleepTimer(); return; }
  sleepTimeout = setTimeout(() => {
    clearSleepTimer();
    S.wantPlaying = false;
    if (ytReady && yt && yt.pauseVideo) yt.pauseVideo();
    S.playing = false; syncPlayUI();
    if (ytReady && yt && yt.setVolume) yt.setVolume(S.muted ? 0 : S.volume);
    toast('Waktu tidur selesai, musik dijeda.');
    if (S.view === 'settings') renderView('settings', {});
  }, ms);
}
function setSleepTimer(value){
  if (value === 'off'){
    clearSleepTimer();
    toast('Waktu tidur dimatikan.');
  } else if (value === 'track'){
    S.sleep = { mode: 'track' };
    store.set('sleep', S.sleep);
    armSleepTimer();
    toast('Musik berhenti di akhir lagu ini.');
  } else {
    const mins = Number(value) || 0;
    S.sleep = { mode: 'min', mins, endsAt: Date.now() + mins * 60000 };
    store.set('sleep', S.sleep);
    armSleepTimer();
    toast('Musik berhenti dalam ' + mins + ' menit.');
  }
  renderView('settings', {});
}
function onEnded(){
  if (S.sleep && S.sleep.mode === 'track'){
    clearSleepTimer();
    S.wantPlaying = false;
    S.playing = false; syncPlayUI();
    toast('Waktu tidur selesai, musik berhenti di akhir lagu.');
    return;
  }
  if (S.repeat === 2 && yt){ yt.seekTo(0, true); yt.playVideo(); return; }
  if (!S.shuffle && S.qIndex >= S.queue.length - 1 && S.repeat !== 1 && S.autoplay && S.current){
    const last = S.current;
    fillRadio(last).then(() => {
      if (S.current === last && S.qIndex < S.queue.length - 1) stepQueue(1, true);
      else if (S.current === last){ S.wantPlaying = false; S.playing = false; syncPlayUI(); }
    });
    return;
  }
  stepQueue(1, true);
}
function prevTrack(){
  if (ytReady && yt && yt.getCurrentTime && yt.getCurrentTime() > 3){ yt.seekTo(0, true); return; }
  stepQueue(-1);
}
async function fetchSegments(videoId){
  try{
    const d = await api('/api/sponsorblock?videoId=' + encodeURIComponent(videoId));
    if (S.current && S.current.videoId === videoId) S.segments = d.segments || [];
  }catch{ S.segments = []; }
}

/* ---------- lirik ---------- */
function parseLRC(lrc){
  const lines = [];
  for (const raw of String(lrc || '').split('\n')){
    const m = raw.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s?(.*)$/);
    if (m) lines.push({ t: Number(m[1]) * 60 + Number(m[2]), text: m[3] });
  }
  return lines.sort((a,b) => a.t - b.t);
}
async function fetchLyrics(track, withBrowseId = false){
  const forId = track.videoId;
  try{
    let path = '/api/lyrics?title=' + encodeURIComponent(track.title) +
               '&artist=' + encodeURIComponent(track.artist || '');
    const dur = parseDur(track.duration);
    if (dur) path += '&duration=' + dur;
    if (withBrowseId && S.lyricsBrowseId) path += '&browseId=' + encodeURIComponent(S.lyricsBrowseId);
    const d = await api(path);
    if (!S.current || S.current.videoId !== forId) return;
    const lines = parseLRC(d.synced);
    if (lines.length || !S.lyrics.lines.length){
      S.lyrics = { forId, lines, plain: d.plain || null, source: d.source || null, loading: false };
    } else S.lyrics.loading = false;
  }catch{
    if (S.current && S.current.videoId === forId) S.lyrics.loading = false;
  }
  renderPanel(); renderFpBody();
}
function lyricsHTML(){
  if (!S.current) return emptyHTML('Belum ada lagu', 'Putar lagu untuk melihat liriknya.');
  const L = S.lyrics;
  if (L.loading && !L.lines.length && !L.plain) return '<div class="state-box"><p>Memuat lirik…</p></div>';
  if (L.lines.length){
    return L.lines.map((l,i) => `<div class="lyric-line" data-action="seek-lyric" data-t="${l.t}" data-i="${i}">${esc(l.text) || '&nbsp;'}</div>`).join('') +
      (L.source ? `<div class="lyrics-src">Sumber lirik: ${esc(L.source)}</div>` : '');
  }
  if (L.plain) return `<div class="lyrics-plain">${esc(L.plain)}</div>` +
    (L.source ? `<div class="lyrics-src">Sumber lirik: ${esc(L.source)}</div>` : '');
  return emptyHTML('Lirik tidak ditemukan', 'Lirik untuk lagu ini belum tersedia.');
}
function queueHTML(){
  if (!S.queue.length) return emptyHTML('Antrean kosong', 'Lagu yang akan diputar berikutnya muncul di sini.');
  const now = S.queue[S.qIndex];
  let html = '';
  if (now) html += `<div class="panel-label">Sedang diputar</div>` + queueItemHTML(now, S.qIndex, true);
  const after = S.queue.map((t,i) => [t,i]).filter(([,i]) => i > S.qIndex);
  const before = S.repeat === 1 ? S.queue.map((t,i) => [t,i]).filter(([,i]) => i < S.qIndex) : [];
  const rest = after.concat(before);
  if (rest.length){
    html += `<div class="panel-label">Berikutnya</div>` +
      rest.map(([t,i]) => queueItemHTML(t, i, false)).join('');
  }
  return html;
}
function queueItemHTML(t, i, current){
  return `<button class="queue-item ${current ? 'current' : ''}" data-action="jump-queue" data-i="${i}" aria-label="Putar ${esc(t.title)}">
    <span class="qi-main">${coverImg(t.thumbnail, t.title)}
      <span style="min-width:0"><span class="t" style="display:block">${esc(t.title)}</span>
      <span class="a" style="display:block">${esc(t.artist)}</span></span></span>
    <span class="d">${esc(t.duration || '')}</span>
  </button>`;
}
function lyricsCardHTML(){
  const L = S.lyrics;
  let inner = '<div class="lc-label">Pratinjau lirik</div>';
  if (!S.current){
    inner += '<div class="lc-empty">Putar lagu untuk melihat liriknya.</div>';
  } else if (L.loading && !L.lines.length && !L.plain){
    inner += '<div class="lc-empty">Memuat lirik\u2026</div>';
  } else if (L.lines.length){
    if (S.lyricsExpanded){
      inner += '<div class="lyrics-expanded">' + lyricsHTML() + '</div>';
    } else {
      const i = Math.max(0, S.lyricIdx);
      const cur = L.lines[i] ? L.lines[i].text : '';
      const nxt = L.lines[i + 1] ? L.lines[i + 1].text : '';
      inner += `<div class="lyrics-preview"><div>${esc(cur) || '&nbsp;'}</div>` +
        (nxt ? `<div class="lp-next">${esc(nxt)}</div>` : '') + '</div>';
    }
    inner += `<button class="lc-more" data-action="toggle-lyrics">${S.lyricsExpanded ? 'Lihat lebih sedikit' : 'Lihat lebih banyak'}</button>`;
  } else if (L.plain){
    const first = L.plain.split('\n').filter(x => x.trim()).slice(0, 3).join(' ');
    inner += S.lyricsExpanded
      ? '<div class="lyrics-expanded">' + lyricsHTML() + '</div>'
      : `<div class="lyrics-preview">${esc(first)}</div>`;
    inner += `<button class="lc-more" data-action="toggle-lyrics">${S.lyricsExpanded ? 'Lihat lebih sedikit' : 'Lihat lebih banyak'}</button>`;
  } else {
    inner += '<div class="lc-empty">Lirik untuk lagu ini belum tersedia.</div>';
  }
  return `<div class="lyrics-card">${inner}</div>`;
}
function applyCoverColor(){
  const t = S.current;
  if (!t || !t.thumbnail) return;
  const paint = (c) => {
    $$('.lyrics-card').forEach(card => { card.style.background = c.bg; card.style.color = c.fg; });
    const panel = document.getElementById('panel');
    if (panel) panel.style.setProperty('--panel-tint', c.bg);
    const fp = document.getElementById('fullPlayer');
    if (fp) fp.style.setProperty('--fp-tint', c.bg);
  };
  if (S.coverColors[t.videoId]){ paint(S.coverColors[t.videoId]); return; }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try{
      const cv = document.createElement('canvas');
      cv.width = cv.height = 24;
      const cx = cv.getContext('2d');
      cx.drawImage(img, 0, 0, 24, 24);
      const d = cx.getImageData(0, 0, 24, 24).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4){
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        if (lum < 18 || lum > 242) continue;
        r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
      }
      if (!n) return;
      r /= n; g /= n; b /= n;
      const mx = Math.max(r, g, b) || 1;
      const k = 104 / mx;
      const bg = `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
      const fg = `rgb(${Math.min(255, Math.round(r * k + 168))},${Math.min(255, Math.round(g * k + 168))},${Math.min(255, Math.round(b * k + 168))})`;
      S.coverColors[t.videoId] = { bg, fg };
      if (S.current && S.current.videoId === t.videoId) paint(S.coverColors[t.videoId]);
    }catch{}
  };
  img.src = API + '/api/thumb?url=' + encodeURIComponent(t.thumbnail);
}
function recommendationsHTML(){
  let items = S.related || [];
  if (!items.length && S.queue.length > 1){
    items = S.queue.filter((t, i) => i !== S.qIndex).slice(0, 8);
  }
  if (!items.length) return '';
  return `<div class="detail-reco"><div class="panel-label">Rekomendasi musik</div>` +
    items.map((t, i) => `<button class="queue-item" data-action="play-related" data-i="${i}" aria-label="Putar ${esc(t.title)}">
      <span class="qi-main">${coverImg(t.thumbnail, t.title)}
        <span style="min-width:0"><span class="t" style="display:block">${esc(t.title)}</span>
        <span class="a" style="display:block">${esc(t.artist)}</span></span></span>
      <span class="d">${esc(t.duration || '')}</span>
    </button>`).join('') + '</div>';
}
async function fetchRelated(browseId, forId){
  try{
    const d = await api('/api/related?browseId=' + encodeURIComponent(browseId));
    if (!S.current || S.current.videoId !== forId) return;
    const seen = new Set([forId]);
    const items = [];
    for (const sec of d.sections || []){
      for (const it of sec.items || []){
        if (!it.videoId || seen.has(it.videoId)) continue;
        seen.add(it.videoId);
        items.push(toTrack(it));
        if (items.length >= 8) break;
      }
      if (items.length >= 8) break;
    }
    if (items.length){ S.related = items; renderPanel(); }
  }catch{ /* rekomendasi dari antrean saja */ }
}
function detailHTML(){
  const t = S.current;
  if (!t) return emptyHTML('Belum ada lagu', 'Putar lagu untuk melihat detail cover dan liriknya di sini.');
  const artistId = t.artists && t.artists[0] && t.artists[0].browseId;
  const liked = isLiked(t.videoId);
  let html = `<div class="detail-top"><img class="detail-cover" src="${esc(t.thumbnail)}" alt="Cover ${esc(t.title)}">`;
  html += `<div class="detail-title-row"><div class="detail-title marquee"><span>${esc(t.title)}</span></div>
    <div class="detail-icon-actions">
      <button class="${liked ? 'liked' : ''}" data-action="detail-like" aria-label="${liked ? 'Hapus dari Lagu Disukai' : 'Sukai'}" title="${liked ? 'Disukai' : 'Sukai'}">${liked ? I.heartFill : I.heart}</button>
      <button data-action="detail-add-playlist" aria-label="Tambah ke playlist" title="Tambah ke playlist">${I.listPlus}</button>
      <button data-action="detail-download" aria-label="Unduh MP3" title="Unduh MP3">${I.download}</button>
    </div></div>`;
  html += `<div class="detail-artist"><button data-action="open-current-artist">${esc(t.artist)}</button></div>`;
  html += `</div>`;
  html += `<div class="detail-lyrics">` + lyricsCardHTML() + recommendationsHTML() + `</div>`;
  return html;
}
function renderPanel(){
  if (!$('#app').classList.contains('panel-open')) return;
  $('#app').dataset.panelTab = S.panelTab;
  $$('.panel-tab[data-panel-tab]').forEach(b => b.classList.toggle('active', b.dataset.panelTab === S.panelTab));
  $('#panelBody').classList.toggle('detail-mode', S.panelTab === 'detail');
  $('#panelBody').innerHTML = S.panelTab === 'detail' ? detailHTML()
    : S.panelTab === 'lyrics' ? lyricsHTML() : queueHTML();
  $('#panelBody').dataset.lastLyric = '';
  if (S.panelTab === 'detail') applyCoverColor();
  requestAnimationFrame(applyMarquee);
}
function nextQueueHTML(){
  const after = S.queue.map((t,i) => [t,i]).filter(([,i]) => i > S.qIndex);
  const before = S.repeat === 1 ? S.queue.map((t,i) => [t,i]).filter(([,i]) => i < S.qIndex) : [];
  const rest = after.concat(before);
  if (!rest.length) return '';
  return `<div class="detail-reco"><div class="panel-label">Musik selanjutnya</div>` +
    rest.map(([t,i]) => queueItemHTML(t, i, false)).join('') + '</div>';
}
function renderFpBody(){
  if (!$('#fullPlayer').classList.contains('open')) return;
  $$('.panel-tab[data-fp-tab]').forEach(b => b.classList.toggle('active', b.dataset.fpTab === S.fpTab));
  $('#fpBody').innerHTML = S.fpTab === 'lyrics'
    ? lyricsCardHTML() + nextQueueHTML() : queueHTML();
  if (S.fpTab === 'lyrics') applyCoverColor();
}
function openPanel(tab, force = false){
  if (window.innerWidth < 1100){
    S.fpTab = tab;
    $('#fullPlayer').classList.add('open');
    requestAnimationFrame(() => requestAnimationFrame(applyMarquee));
    renderFpBody();
    return;
  }
  const app = $('#app');
  if (!force && app.classList.contains('panel-open') && S.panelTab === tab){
    app.classList.remove('panel-open','panel-full');
  } else {
    S.panelTab = tab;
    app.classList.add('panel-open');
    if (tab !== 'lyrics') app.classList.remove('panel-full');
    renderPanel();
  }
  syncToggleUI();
}

/* ---------- sinkron UI pemutar ---------- */
function syncNowPlaying(){
  const t = S.current;
  const cover = t ? t.thumbnail : '';
  $('#fpCover').src = cover;
  $('#npCover').src = cover;
  $('#fullPlayer').style.setProperty('--fp-bg', cover ? `url("${cover}")` : 'none');
  paintMiniPlayer(cover);
  setNpTitle(t ? t.title : 'Belum ada lagu');
  $('#npArtist').textContent = t ? t.artist : 'Pilih lagu untuk mulai memutar';
  $('#fpTitle').innerHTML = '<span>' + esc(t ? t.title : 'Belum ada lagu') + '</span>';
  $('#fpTitle').classList.add('marquee');
  requestAnimationFrame(applyMarquee);
  $('#fpArtist').textContent = t ? t.artist : '';
  document.title = t ? `${t.title} • ${t.artist} — Muzrix` : 'Muzrix';
  syncLikeUI();
}
function paintMiniPlayer(cover){
  const player = $('#player');
  if (!cover){ player.style.removeProperty('--mini-bg'); return; }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try{
      const cv = document.createElement('canvas'); cv.width = cv.height = 16;
      const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, 16, 16);
      const d = cx.getImageData(0, 0, 16, 16).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4){ r += d[i]; g += d[i+1]; b += d[i+2]; n++; }
      const f = 0.42;
      player.style.setProperty('--mini-bg', `rgb(${Math.round(r/n*f)},${Math.round(g/n*f)},${Math.round(b/n*f)})`);
    }catch{ player.style.removeProperty('--mini-bg'); }
  };
  img.onerror = () => player.style.removeProperty('--mini-bg');
  img.src = cover;
}
function syncLikeUI(){
  const liked = S.current && isLiked(S.current.videoId);
  for (const id of ['#npLike', '#fpLike', '#miniLike']){
    const b = $(id);
    b.innerHTML = liked ? I.heartFill : I.heart;
    b.classList.toggle('liked', !!liked);
    b.title = liked ? 'Hapus dari Lagu Disukai' : 'Sukai';
  }
}
function setNpTitle(text){
  const el = $('#npTitle'); if (!el) return;
  el.classList.remove('scrolling');
  el.innerHTML = '<span class="mq"><span>' + esc(text) + '</span></span>';
  requestAnimationFrame(() => {
    const mq = el.querySelector('.mq');
    if (mq && mq.scrollWidth > el.clientWidth + 4){
      mq.innerHTML += '<span>' + esc(text) + '</span>';
      el.style.setProperty('--mq-dur', Math.max(8, mq.scrollWidth / 55) + 's');
      el.classList.add('scrolling');
    }
  });
}
function syncPlayUI(){
  document.body.classList.toggle('is-playing', !!S.playing);
  if (typeof syncRowPlaying === 'function') syncRowPlaying();
  const icon = S.playing ? I.pause : I.play;
  $('#btnPlay').innerHTML = icon;
  $('#fpPlay').innerHTML = icon;
  $('#miniPlay').innerHTML = icon;
  document.querySelectorAll('.btn-play-big').forEach(b => { b.innerHTML = icon; b.setAttribute('aria-label', S.playing ? 'Jeda' : 'Putar'); });
  document.querySelectorAll('.btn-putar').forEach(b => {
    const d = REG.get(Number(b.dataset.reg));
    const inCtx = d && d.ctx && S.current && d.ctx.some(t => t.videoId === S.current.videoId);
    const on = !!(inCtx && S.playing);
    b.innerHTML = (on ? I.pause : I.play) + ' ' + (on ? 'Jeda' : 'Putar');
  });
  document.querySelectorAll('.hero-play').forEach(b => {
    const d = REG.get(Number(b.dataset.reg));
    const inCtx = d && d.ctx && S.current && d.ctx.some(t => t.videoId === S.current.videoId);
    const on = !!(inCtx && S.playing);
    b.innerHTML = (on ? I.pause : I.play) + ' ' + (on ? 'Jeda' : 'Putar sekarang');
  });
  $('#btnPlay').setAttribute('aria-label', S.playing ? 'Jeda' : 'Putar');
  if ('mediaSession' in navigator){
    try{ navigator.mediaSession.playbackState = S.playing ? 'playing' : 'paused'; }catch{}
  }
}
function syncToggleUI(){
  for (const id of ['#btnShuffle', '#fpShuffle']) $(id).classList.toggle('on', S.shuffle);
  for (const id of ['#btnRepeat', '#fpRepeat']){
    $(id).classList.toggle('on', S.repeat > 0);
    $(id).title = S.repeat === 2 ? 'Ulangi satu lagu' : S.repeat === 1 ? 'Ulangi semua' : 'Ulangi';
    $(id).innerHTML = S.repeat === 2 ? I.repeatOne : I.repeat;
  }
  $('#btnLyrics').classList.toggle('on', $('#app').classList.contains('panel-open') && S.panelTab === 'lyrics');
  $('#btnQueue').classList.toggle('on', $('#app').classList.contains('panel-open') && S.panelTab === 'queue');
}
function updateMediaSession(){
  if (!('mediaSession' in navigator) || !S.current) return;
  try{
    navigator.mediaSession.metadata = new MediaMetadata({
      title: S.current.title, artist: S.current.artist, album: S.current.album || 'Muzrix',
      artwork: S.current.thumbnail ? [{ src: S.current.thumbnail, sizes: '544x544', type: 'image/jpeg' }] : [],
    });
    const setHandler = (action, fn) => { try{ navigator.mediaSession.setActionHandler(action, fn); }catch{} };
    setHandler('play', userPlay);
    setHandler('pause', userPause);
    setHandler('stop', userPause);
    setHandler('previoustrack', prevTrack);
    setHandler('nexttrack', () => stepQueue(1));
    setHandler('seekbackward', e => { if (ytReady && yt) yt.seekTo(Math.max(0, (yt.getCurrentTime() || 0) - (e.seekOffset || 10)), true); });
    setHandler('seekforward', e => { if (ytReady && yt) yt.seekTo((yt.getCurrentTime() || 0) + (e.seekOffset || 10), true); });
    setHandler('seekto', e => { if (ytReady && yt && e.seekTime != null) yt.seekTo(e.seekTime, true); });
    setHandler('enterpictureinpicture', () => {
      const v = $('#pipVideo');
      if (v && v.requestPictureInPicture && !document.pictureInPictureElement)
        v.requestPictureInPicture().catch(() => {});
    });
  }catch{}
}

/* ---------- favorit & riwayat ---------- */
function toggleLike(track){
  if (!track || !track.videoId) return;
  if (isLiked(track.videoId)){
    S.favorites = S.favorites.filter(f => f.videoId !== track.videoId);
    toast('Dihapus dari Lagu Disukai.');
  } else {
    S.favorites.unshift(track);
    toast('Ditambahkan ke Lagu Disukai.');
  }
  store.set('favorites', S.favorites);
  syncLikeUI(); renderNav(); renderPanel();
  if (S.view === 'liked') renderView('liked', {});
  else refreshRowHearts();
}
function refreshRowHearts(){
  $$('.row .heart-btn').forEach(b => {
    const d = REG.get(Number(b.dataset.reg));
    if (!d || !d.track) return;
    const liked = isLiked(d.track.videoId);
    b.classList.toggle('liked', liked);
    b.innerHTML = liked ? I.heartFill : I.heart;
  });
}
function addPlayed(track){
  S.played = [track, ...S.played.filter(t => t.videoId !== track.videoId)].slice(0, 50);
  store.set('played', S.played);
  renderNav();
}

/* ---------- download MP3 ---------- */
async function downloadCurrent(track){
  track = track || S.current;
  if (!track){ toast('Pilih lagu dulu untuk diunduh.'); return; }
  if (S.downloading){ toast('Unduhan sedang berjalan, tunggu sebentar.'); return; }
  S.downloading = true;
  const title = track.title;
  try{
    toast(`Menyiapkan unduhan "${title}"…`, false, true);
    const start = await api('/api/download-start?videoId=' + encodeURIComponent(track.videoId));
    if (!start.progressUrl) throw new Error('Server tidak memberi alamat progres unduhan.');
    const deadline = Date.now() + 2 * 60 * 1000;
    while (Date.now() < deadline){
      await new Promise(r => setTimeout(r, 2000));
      const p = await api('/api/download-progress?progressUrl=' + encodeURIComponent(start.progressUrl));
      if (p.done && p.url){
        hideToast();
        const a = document.createElement('a');
        a.href = p.url; a.download = title + '.mp3'; a.rel = 'noopener';
        document.body.appendChild(a); a.click(); a.remove();
        toast(`Unduhan "${title}" dimulai.`);
        return;
      }
      if (p.failed) throw new Error(p.text || 'Konversi gagal di server.');
      const pct = Math.min(100, Math.round((Number(p.progress) || 0) / 10));
      toast(`Mengunduh "${title}" — ${pct}%`, false, true);
    }
    throw new Error('Unduhan terlalu lama dan dihentikan. Coba lagi.');
  }catch(e){
    toast('Unduhan gagal: ' + (e.message || 'kesalahan jaringan'), true);
  }finally{
    S.downloading = false;
  }
}

/* ---------- playlist buatan sendiri ---------- */
const cleanTrack = t => ({
  videoId: t.videoId, title: t.title || 'Tanpa judul', artist: t.artist || '',
  artists: t.artists || [], thumbnail: t.thumbnail || '', duration: t.duration || '',
  album: t.album || '', albumId: t.albumId || '',
});
function savePlaylists(){ store.set('playlists', S.playlists); renderNav(); }
function findPlaylist(id){ return S.playlists.find(pl => pl.id === id); }
function createPlaylist(name){
  const pl = { id: 'pl_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
               name: String(name || '').trim() || 'Playlist Baru', tracks: [] };
  S.playlists.unshift(pl);
  savePlaylists();
  return pl;
}
function addTrackToPlaylist(pid, track){
  const pl = findPlaylist(pid);
  if (!pl || !track || !track.videoId) return false;
  if (pl.tracks.some(t => t.videoId === track.videoId)){
    toast(`Sudah ada di "${pl.name}".`);
    return false;
  }
  pl.tracks.push(cleanTrack(track));
  savePlaylists();
  toast(`Ditambahkan ke "${pl.name}".`);
  return true;
}
function savedAlbumsHTML(){
  if (!S.savedAlbums.length) return emptyHTML('Belum ada album tersimpan', 'Buka halaman album lalu tekan Simpan Album.');
  return `<div class="pl-grid">` + S.savedAlbums.map(a => `
    <button class="pl-card" data-action="open-album" data-id="${esc(a.id)}" data-name="${esc(a.title)}">
      <div class="cover">${a.thumbnail ? coverImg(a.thumbnail, a.title) : I.library}</div>
      <h3>${esc(a.title)}</h3><p>${esc(a.artist || 'Album')}</p>
    </button>`).join('') + `</div>`;
}
function followedPlaylistsCards(){
  return S.followedPlaylists.map(pl => `
    <button class="pl-card" data-action="open-imported" data-id="${esc(pl.id)}" data-kind="Playlist" data-title="${esc(pl.title)}">
      <div class="cover">${pl.thumbnail ? coverImg(pl.thumbnail, pl.title) : I.library}</div>
      <h3>${esc(pl.title)}</h3><p>${esc(pl.artist || 'Playlist diikuti')}</p>
    </button>`).join('');
}
function playlistsHTML(title = 'Playlist Saya', hideHead = false){
  const cards = S.playlists.map(pl => {
    const cover = pl.tracks[0] && pl.tracks[0].thumbnail;
    return `<button class="pl-card" data-action="open-playlist" data-pid="${esc(pl.id)}">
      <div class="cover">${cover ? coverImg(cover, pl.name) : I.library}</div>
      <h3>${esc(pl.name)}</h3><p>${pl.tracks.length} lagu</p>
    </button>`;
  }).join('');
  const imported = store.get('imported', []);
  const importedCards = imported.map(pl => `
    <div class="pl-card-wrap">
      <button class="pl-card" data-action="open-imported" data-id="${esc(pl.id)}" data-kind="${esc(pl.kind)}" data-title="${esc(pl.title)}">
        <div class="cover">${pl.thumbnail ? coverImg(pl.thumbnail, pl.title) : I.library}</div>
        <h3>${esc(pl.title)}</h3><p>${esc(pl.kind)} impor</p>
      </button>
      <button class="pl-card-del" data-action="remove-imported" data-id="${esc(pl.id)}" aria-label="Hapus ${esc(pl.title)}" title="Hapus">${I.trash}</button>
    </div>`).join('');
  return (hideHead ? '' : `<div class="page-head">
      <h1 class="view-title">${esc(title)}</h1>
      <span style="display:flex;gap:10px"><button class="btn-ghost" data-action="import-open">${I.download} Impor</button>      <button class="btn-white" data-action="create-playlist">${I.plus} Buat Playlist</button></span>
    </div>`) + `
    ${(S.playlists.length || imported.length || S.followedPlaylists.length) ? `<div class="pl-grid">${cards}${followedPlaylistsCards()}${importedCards}</div>`
      : `<div class="empty-inline">${emptyHTML('Belum ada playlist', 'Buat playlist pertamamu, atau impor playlist YouTube Music lewat tombol Impor.')}</div>`}`;
}
function playlistHTML(id){
  const pl = findPlaylist(id);
  if (!pl) return `<h1 class="view-title">Playlist</h1>` + emptyHTML('Playlist tidak ditemukan', 'Playlist ini mungkin sudah dihapus.');
  const ctx = pl.tracks.slice();
  const playId = reg({ ctx });
  const cover = pl.tracks[0] && pl.tracks[0].thumbnail;
  let html = `<div class="detail-head">
      <div class="cover">${cover ? coverImg(cover, pl.name) : `<div style="width:100%;height:100%;display:grid;place-items:center;background:var(--chip);color:var(--sub)">${I.library}</div>`}</div>
      <div style="min-width:0">
        <div class="detail-kind">Playlist</div>
        <h1>${esc(pl.name)}</h1>
        <div class="detail-sub">${pl.tracks.length} lagu</div>
      </div>
    </div>
    <div class="detail-actions">
      ${ctx.length ? `<button class="btn-play-big" data-action="play-ctx" data-reg="${playId}" aria-label="Putar">${I.play}</button>
      <button class="btn-ghost" data-action="shuffle-ctx" data-reg="${playId}">${I.shuffle} Acak</button>` : ''}
      <button class="btn-ghost" data-action="rename-playlist" data-pid="${esc(pl.id)}">${I.pencil} Ganti Nama</button>
      <button class="btn-ghost" data-action="delete-playlist" data-pid="${esc(pl.id)}">${I.trash} Hapus</button>
    </div>`;
  html += ctx.length
    ? `<div class="rows-head"><span>#</span><span>Judul</span><span>Album</span><span>Durasi</span><span></span><span></span></div>
       <div class="rows">${ctx.map((t,i) => rowHTML(t, i, ctx, '', { playlistId: pl.id })).join('')}</div>`
    : emptyHTML('Playlist kosong', 'Tambahkan lagu lewat tombol daftar-plus pada baris lagu atau panel Detail.');
  return html;
}

/* ---------- modal ---------- */
function openModal(html){
  $('#modalBox').innerHTML = html;
  $('#modalWrap').classList.add('open');
  const input = $('#modalBox input[type=text]');
  if (input){ input.focus(); input.select(); }
}
function closeModal(){
  $('#modalWrap').classList.remove('open');
  $('#modalBox').innerHTML = '';
}
function playlistNameModal(title, initial, submitLabel, onSubmit){
  openModal(`<h2>${esc(title)}</h2>
    <p class="sub">Nama playlist hanya tersimpan di browser ini.</p>
    <input type="text" id="plNameInput" value="${esc(initial || '')}" placeholder="Nama playlist" maxlength="80" aria-label="Nama playlist">
    <div class="modal-actions">
      <button class="btn-ghost" data-action="modal-close">Batal</button>
      <button class="btn-white" id="plNameSubmit">${esc(submitLabel)}</button>
    </div>`);
  const submit = () => {
    const name = $('#plNameInput').value.trim();
    if (!name){ toast('Nama playlist tidak boleh kosong.', true); return; }
    closeModal();
    onSubmit(name);
  };
  $('#plNameSubmit').onclick = submit;
  $('#plNameInput').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
}
function addToPlaylistModal(track){
  if (!track || !track.videoId){ toast('Pilih lagu dulu.'); return; }
  const rows = S.playlists.map(pl => {
    const inside = pl.tracks.some(t => t.videoId === track.videoId);
    const cover = pl.tracks[0] && pl.tracks[0].thumbnail;
    return `<button class="pick-row" data-action="pick-playlist" data-pid="${esc(pl.id)}">
      ${cover ? coverImg(cover, pl.name) : `<span class="ph">${I.library}</span>`}
      <span class="grow"><span class="t" style="display:block">${esc(pl.name)}</span>
      <span class="a" style="display:block">${pl.tracks.length} lagu</span></span>
      ${inside ? '<span class="in">Sudah ada</span>' : ''}
    </button>`;
  }).join('');
  openModal(`<h2>Tambah ke Playlist</h2>
    <p class="sub">"${esc(track.title)}" — ${esc(track.artist)}</p>
    ${rows || '<p class="sub">Belum ada playlist. Buat yang pertama di bawah ini.</p>'}
    <div class="modal-actions" style="justify-content:space-between">
      <button class="btn-ghost" data-action="modal-close">Batal</button>
      <button class="btn-white" data-action="create-playlist-for-track">${I.plus} Playlist Baru</button>
    </div>`);
  addToPlaylistModal.track = track;
}
function confirmModal(title, msg, submitLabel, onSubmit){
  openModal(`<h2>${esc(title)}</h2><p class="sub">${esc(msg)}</p>
    <div class="modal-actions">
      <button class="btn-ghost" data-action="modal-close">Batal</button>
      <button class="btn-danger" id="confirmSubmit">${esc(submitLabel)}</button>
    </div>`);
  $('#confirmSubmit').onclick = () => { closeModal(); onSubmit(); };
}

/* ---------- statistik putar ---------- */
function recordPlay(track){
  if (window.muzrixTrack) setTimeout(() => window.muzrixTrack('play'), 300);
  if (!track || !track.videoId) return;
  const st = S.stats[track.videoId] || { ...cleanTrack(track), plays: 0, secs: 0, last: 0 };
  Object.assign(st, cleanTrack(track));
  st.plays += 1;
  st.last = Date.now();
  S.stats[track.videoId] = st;
  store.set('stats', S.stats);
}
let statsSaveAt = 0;
function addListenSecs(videoId, secs){
  const st = S.stats[videoId];
  if (!st) return;
  st.secs += secs;
  if (Date.now() - statsSaveAt > 5000){
    statsSaveAt = Date.now();
    store.set('stats', S.stats);
  }
}
function fmtListen(totalSecs){
  const s = Math.floor(totalSecs || 0);
  if (s < 60) return s + ' detik';
  const m = Math.floor(s / 60);
  if (m < 60) return m + ' menit';
  const h = Math.floor(m / 60);
  return h + ' jam ' + (m % 60) + ' menit';
}
function statsHTML(){
  const entries = Object.values(S.stats).sort((a,b) => b.plays - a.plays || b.secs - a.secs);
  const totalPlays = entries.reduce((a,e) => a + e.plays, 0);
  const totalSecs = entries.reduce((a,e) => a + e.secs, 0);
  let html = `<h1 class="view-title">Statistik</h1>
    <div class="stat-cards">
      <div class="stat-card"><div class="v">${totalPlays}</div><div class="k">Total putar</div></div>
      <div class="stat-card"><div class="v">${entries.length}</div><div class="k">Lagu unik</div></div>
      <div class="stat-card"><div class="v">${fmtListen(totalSecs)}</div><div class="k">Waktu dengar</div></div>
    </div>`;
  if (!entries.length)
    return html + emptyHTML('Belum ada statistik', 'Putar lagu apa pun, statistiknya tercatat di sini.');
  const top = entries.slice(0, 50);
  const ctx = top.map(e => cleanTrack(e));
  html += `<section class="section"><div class="section-head"><h2>Lagu Teratas</h2></div>
    <div class="rows">${top.map((e,i) => {
      const row = rowHTML(cleanTrack(e), i, ctx);
      return row.replace('</div>', `<span class="row-dur" style="grid-column:1/-1;padding:0 12px 6px 54px">${e.plays} kali putar &middot; ${fmtListen(e.secs)}</span></div>`);
    }).join('')}</div></section>`;
  return html;
}

/* ---------- pengaturan: tema, HQ, sponsorblock, autoplay, kecepatan ---------- */
function applyTheme(){
  document.documentElement.dataset.theme = S.theme === 'light' ? 'light' : 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', S.theme === 'light' ? '#ffffff' : '#121212');
}
const QUALITY_RANK = ['highres','hd2160','hd1440','hd1080','hd720','large','medium','small','tiny'];
function suggestedQuality(){ return S.hq ? 'highres' : 'hd720'; }
function applyQuality(){
  if (!ytReady || !yt || !yt.setPlaybackQualityRange) return;
  try{
    if (S.hq){
      const levels = (yt.getAvailableQualityLevels && yt.getAvailableQualityLevels()) || [];
      const best = QUALITY_RANK.find(q => levels.includes(q)) || 'highres';
      yt.setPlaybackQualityRange(best, best);
      if (yt.setPlaybackQuality) yt.setPlaybackQuality(best);
    } else {
      yt.setPlaybackQualityRange('hd720', 'hd720');
      if (yt.setPlaybackQuality) yt.setPlaybackQuality('hd720');
    }
  }catch{}
}
function applySpeed(){
  if (ytReady && yt && yt.setPlaybackRate){
    try{ yt.setPlaybackRate(S.speed); }catch{}
  }
}
function syncSettingsUI(){
  const hqBtn = $('#btnHq');
  if (hqBtn){
    hqBtn.classList.toggle('on', !!S.hq);
    hqBtn.title = S.hq ? 'Kualitas HQ nyala' : 'Kualitas HQ mati';
  }
}
function setHq(on){
  S.hq = !!on;
  store.set('hq', S.hq);
  syncSettingsUI();
  if (S.current && ytReady && yt && yt.loadVideoById){
    let t = 0;
    try{ t = yt.getCurrentTime() || 0; }catch{}
    yt.loadVideoById({ videoId: S.current.videoId, startSeconds: t, suggestedQuality: suggestedQuality() });
    if (S.playing) yt.playVideo();
    setTimeout(applyQuality, 600);
    setTimeout(applySpeed, 600);
  }
  toast(S.hq ? 'Kualitas HQ nyala.' : 'Kualitas HQ mati.');
  if (S.view === 'settings') renderView('settings', {});
}
function settingsHTML(){
  const sw = (key, on) =>
    `<button class="switch ${on ? 'on' : ''}" data-action="setting-toggle" data-key="${key}" role="switch" aria-checked="${!!on}" aria-label="Saklar ${key}"></button>`;
  const speeds = [0.75, 1, 1.25, 1.5, 2];
  const akun = store.get('authEmail', '');
  const prof = getProfile();
  const uname = prof.username || (akun ? akun.split('@')[0] : 'Tamu');
  return `<h1 class="view-title">Pengaturan</h1>
  <div class="set-list">
    <div class="set-row profile-row">
      <div class="profile-ava">
        ${prof.avatar ? `<img src="${esc(prof.avatar)}" alt="">` : `<span>${esc(uname.slice(0, 1).toUpperCase())}</span>`}
      </div>
      <div class="grow"><h3>${esc(uname)}</h3><p>${akun ? esc(akun) : 'Mode tamu'}</p></div>
      ${akun
        ? `<button class="btn-ghost" data-action="profile-edit">Edit profil</button>`
        : `<button class="btn-white" data-action="auth-open" data-mode="login">Masuk</button>`}
    </div>
    <div class="set-row import-setting">
      <div class="grow"><h3>Impor Playlist</h3><p>Impor playlist, album, artis, atau lagu dari YouTube Music.</p></div>
      <button class="btn-ghost" data-action="import-open">${I.download} Impor</button>
    </div>
    <button class="set-link set-playlists-link" data-action="nav" data-view="playlists">${I.library}
      <span class="grow"><h3>Playlist Saya</h3><p>${S.playlists.length + S.followedPlaylists.length} playlist tersimpan${authToken() ? ' di akun kamu' : ' di browser ini'}</p></span>${I.chevR}</button>
    <button class="set-link" data-action="nav" data-view="stats">${I.chart}
      <span class="grow"><h3>Statistik</h3><p>Lagu teratas dan total waktu dengar</p></span>${I.chevR}</button>
    <div class="set-row">
      <div class="grow"><h3>Tema</h3><p>Tampilan terang atau gelap.</p></div>
      <button class="theme-toggle ${S.theme !== 'light' ? 'dark' : 'light'}" data-action="setting-theme" data-theme="${S.theme === 'light' ? 'dark' : 'light'}" role="switch" aria-checked="${S.theme !== 'light'}" aria-label="Mode gelap">
        <span class="tt-knob"></span><span class="tt-icon sun">${I.sun}</span><span class="tt-icon moon">${I.moon}</span>
      </button>
    </div>
    <div class="set-row">
      <div class="grow"><h3>Kualitas HQ</h3><p>Nyala: kualitas tertinggi yang tersedia. Mati: hd720.</p></div>
      ${sw('hq', S.hq)}
    </div>
    <div class="set-row">
      <div class="grow"><h3>SponsorBlock</h3><p>Lewati segmen non-musik secara otomatis.</p></div>
      ${sw('sponsorblock', S.sponsorblock)}
    </div>
    <div class="set-row">
      <div class="grow"><h3>Autoplay Radio</h3><p>Klik lagu dari kartu mengisi antrean radio lagu terkait.</p></div>
      ${sw('autoplay', S.autoplay)}
    </div>
    <div class="set-row">
      <div class="grow"><h3>Kecepatan Putar</h3><p>Berlaku untuk lagu yang sedang dan akan diputar.</p></div>
      <select class="set-select" data-setting="speed" aria-label="Kecepatan putar">${speeds.map(v =>
        `<option value="${v}" ${S.speed === v ? 'selected' : ''}>${String(v).replace('.', ',')}x</option>`).join('')}
      </select>
    </div>
    <div class="set-row">
      <div class="grow"><h3>Waktu Tidur</h3><p>${sleepLabel()}. Musik dijeda otomatis saat waktunya habis.</p></div>
      <select class="set-select" data-setting="sleep" aria-label="Waktu tidur">
        ${[['off','Mati'],['5','5 menit'],['10','10 menit'],['15','15 menit'],['30','30 menit'],['45','45 menit'],['60','1 jam'],['track','Akhir lagu']].map(([v, label]) => {
          const active = v === 'off' ? !S.sleep
            : v === 'track' ? (S.sleep && S.sleep.mode === 'track')
            : (S.sleep && S.sleep.mode === 'min' && S.sleep.mins === Number(v));
          return `<option value="${v}" ${active ? 'selected' : ''}>${label}</option>`;
        }).join('')}
      </select>
    </div>
    ${akun ? `<div class="set-row">
      <div class="grow"><h3>Akun</h3><p>Edit metode masuk</p></div>
      <span style="display:flex;gap:8px;flex:none"><button class="btn-ghost" data-action="auth-logout">Keluar</button></span>
    </div>` : ''}
  </div>`;
}

/* ---------- widget PiP cover ---------- */
let pipTimer = null, pipCoverImg = null, pipCoverFor = '';
function drawPipFrame(){
  const canvas = $('#pipCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const light = S.theme === 'light';
  ctx.fillStyle = light ? '#ffffff' : '#121212';
  ctx.fillRect(0, 0, W, H);
  const t = S.current;
  // cover
  const cs = 248, cx = 36, cy = (H - cs) / 2;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cx, cy, cs, cs, 16);
  ctx.clip();
  if (pipCoverImg && pipCoverImg.complete && pipCoverImg.naturalWidth)
    ctx.drawImage(pipCoverImg, cx, cy, cs, cs);
  else { ctx.fillStyle = light ? '#e9e9e9' : '#282828'; ctx.fillRect(cx, cy, cs, cs); }
  ctx.restore();
  // teks
  const tx = cx + cs + 36;
  ctx.fillStyle = light ? '#121212' : '#ffffff';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.textBaseline = 'alphabetic';
  const clip = (text, max) => {
    let out = String(text || '');
    while (out.length > 1 && ctx.measureText(out).width > max) out = out.slice(0, -1);
    return out === String(text || '') ? out : out.trimEnd() + '…';
  };
  ctx.fillText(clip(t ? t.title : 'Belum ada lagu', W - tx - 32), tx, 128);
  ctx.fillStyle = light ? '#5a5a5a' : '#b3b3b3';
  ctx.font = '400 25px Inter, system-ui, sans-serif';
  ctx.fillText(clip(t ? t.artist : 'Muzrix', W - tx - 32), tx, 168);
  // ikon play/pause
  ctx.fillStyle = light ? '#121212' : '#ffffff';
  ctx.beginPath();
  ctx.arc(tx + 26, 226, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = light ? '#ffffff' : '#000000';
  if (S.playing){
    ctx.fillRect(tx + 17, 213, 7, 26);
    ctx.fillRect(tx + 29, 213, 7, 26);
  } else {
    ctx.beginPath();
    ctx.moveTo(tx + 19, 212);
    ctx.lineTo(tx + 19, 240);
    ctx.lineTo(tx + 42, 226);
    ctx.closePath();
    ctx.fill();
  }
  // progress
  let cur = 0, dur = 0;
  try{ cur = yt && yt.getCurrentTime ? yt.getCurrentTime() : 0; dur = yt && yt.getDuration ? yt.getDuration() : 0; }catch{}
  const bw = W - tx - 32;
  ctx.fillStyle = light ? '#dedede' : '#3a3a3a';
  ctx.beginPath(); ctx.roundRect(tx, 292, bw, 7, 4); ctx.fill();
  ctx.fillStyle = '#ff4a1f';
  ctx.beginPath(); ctx.roundRect(tx, 292, Math.max(0, Math.min(1, dur ? cur / dur : 0)) * bw, 7, 4); ctx.fill();
  ctx.fillStyle = light ? '#5a5a5a' : '#b3b3b3';
  ctx.font = '400 20px Inter, system-ui, sans-serif';
  ctx.fillText(fmt(cur) + ' / ' + fmt(dur), tx, 332);
}
function loadPipCover(){
  const t = S.current;
  if (!t || !t.thumbnail || pipCoverFor === t.videoId) return;
  pipCoverFor = t.videoId;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => { if (pipCoverFor === t.videoId){ pipCoverImg = img; drawPipFrame(); } };
  img.onerror = () => { if (pipCoverFor === t.videoId) pipCoverImg = null; };
  img.src = API + '/api/thumb?url=' + encodeURIComponent(t.thumbnail);
}
async function togglePip(){
  const video = $('#pipVideo');
  if (document.pictureInPictureElement){
    try{ await document.exitPictureInPicture(); }catch{}
    return;
  }
  if (!$('#pipCanvas').captureStream || !video.requestPictureInPicture){
    toast('Browser ini tidak mendukung Picture-in-Picture.', true);
    return;
  }
  try{
    loadPipCover();
    drawPipFrame();
    if (!video.srcObject) video.srcObject = $('#pipCanvas').captureStream(2);
    await video.play();
    await video.requestPictureInPicture();
    clearInterval(pipTimer);
    pipTimer = setInterval(() => { loadPipCover(); drawPipFrame(); }, 500);
  }catch{
    toast('Widget PiP tidak bisa dibuka di browser ini.', true);
  }
}
/* tombol play/pause di jendela PiP mengendalikan elemen video canvas;
   sinkronkan ke pemutar YouTube supaya play lagi juga bekerja */
$('#pipVideo').addEventListener('pause', () => {
  if (document.pictureInPictureElement && S.playing) userPause();
});
$('#pipVideo').addEventListener('play', () => {
  if (document.pictureInPictureElement && !S.playing && S.current) userPlay();
});
document.addEventListener('leavepictureinpicture', () => {
  clearInterval(pipTimer);
  pipTimer = null;
}, true);

/* ---------- event global (delegasi klik) ---------- */
let cropState = null;
function openCropModal(file){
  const url = URL.createObjectURL(file);
  openModal(`<div class="crop-modal">
    <h2>Potong foto profil</h2>
    <p class="sub">Geser foto untuk mengatur posisi, gunakan slider untuk zoom.</p>
    <div class="crop-circle" id="cropCircle"><img id="cropImg" src="${url}" alt="" draggable="false"></div>
    <input type="range" id="cropZoom" min="1" max="3" step="0.01" value="1" aria-label="Zoom foto">
    <div class="modal-actions">
      <button class="btn-ghost" data-action="modal-close">Batal</button>
      <button class="btn-white" data-action="crop-upload">Simpan</button>
    </div>
  </div>`);
  const img = $('#cropImg'), circle = $('#cropCircle'), zoom = $('#cropZoom');
  cropState = { x: 0, y: 0, scale: 1, base: 1, url };
  img.onload = () => {
    const size = circle.clientWidth;
    cropState.base = Math.max(size / img.naturalWidth, size / img.naturalHeight);
    drawCrop();
  };
  function drawCrop(){
    const size = circle.clientWidth;
    const w = img.naturalWidth * cropState.base * cropState.scale;
    const h = img.naturalHeight * cropState.base * cropState.scale;
    cropState.x = Math.min(0, Math.max(size - w, cropState.x));
    cropState.y = Math.min(0, Math.max(size - h, cropState.y));
    img.style.width = w + 'px'; img.style.height = h + 'px';
    img.style.transform = `translate(${cropState.x}px, ${cropState.y}px)`;
  }
  cropState.draw = drawCrop;
  let drag = null;
  circle.addEventListener('pointerdown', e => { drag = { x: e.clientX - cropState.x, y: e.clientY - cropState.y }; circle.setPointerCapture(e.pointerId); });
  circle.addEventListener('pointermove', e => {
    if (!drag) return;
    cropState.x = e.clientX - drag.x; cropState.y = e.clientY - drag.y;
    drawCrop();
  });
  circle.addEventListener('pointerup', () => { drag = null; });
  zoom.addEventListener('input', () => { cropState.scale = Number(zoom.value); drawCrop(); });
}
function saveCroppedProfile(){
  const img = $('#cropImg'), circle = $('#cropCircle');
  if (!img || !cropState) return;
  const size = circle.clientWidth, out = 512;
  const canvas = document.createElement('canvas');
  canvas.width = out; canvas.height = out;
  const ctx = canvas.getContext('2d');
  const k = out / size;
  const w = img.naturalWidth * cropState.base * cropState.scale * k;
  const h = img.naturalHeight * cropState.base * cropState.scale * k;
  ctx.drawImage(img, cropState.x * k, cropState.y * k, w, h);
  currentProfile = { ...(currentProfile || {}), avatar: canvas.toDataURL('image/jpeg', 0.85) };
  const modal = document.querySelector('.crop-modal');
  if (modal){
    modal.classList.add('uploading');
    modal.querySelectorAll('button,input').forEach(el => { el.disabled = true; });
    const spin = document.createElement('div');
    spin.className = 'upload-spinner-wrap';
    spin.innerHTML = '<div class="upload-spinner"></div><p>Mengunggah foto profil...</p>';
    modal.appendChild(spin);
  }
  const done = ok => {
    closeModal();
    toast(ok ? 'Foto profil diperbarui.' : 'Foto profil gagal diunggah. Coba lagi.', !ok);
    if (S.view === 'settings') renderView('settings', {});
  };
  if (!authToken() || !authApi()){ done(true); return; }
  clearTimeout(syncTimer);
  authFetch('/data', { method: 'PUT', body: JSON.stringify(collectData()) })
    .then(() => done(true)).catch(() => done(false));
}
document.addEventListener('change', e => {
  if (e.target.id !== 'profilePhoto' || !e.target.files || !e.target.files[0]) return;
  openCropModal(e.target.files[0]);
  e.target.value = '';
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const data = el.dataset.reg ? REG.get(Number(el.dataset.reg)) : null;
  if (action === 'nav'){
    const v = el.dataset.view;
    if (v === 'search'){ navigate('search', { q: $('#searchInput').value.trim() }); $('#searchInput').focus(); }
    else navigate(v);
  }
  else if (action === 'open-item' && data) openItem(data.item);
  else if (action === 'open-mood' && data)
    navigate('browse', { id: data.mood.browseId, params: data.mood.params || '', kind: 'Mood & Genre', title: data.mood.title });
  else if (action === 'play-row' && data){
    const ctx = data.ctx && data.ctx.length ? data.ctx : null;
    const idx = ctx ? ctx.findIndex(t => t.videoId === data.track.videoId) : -1;
    playTrack(data.track, ctx, idx >= 0 ? idx : undefined);
  }
  else if (action === 'like' && data){ e.stopPropagation(); toggleLike(data.track); }
  else if (action === 'follow-artist' && data && data.artist){
    const art = data.artist;
    if (!authToken()){
      openModal(`<div class="follow-modal">
        ${art.thumbnail ? `<img class="follow-ava" src="${esc(art.thumbnail)}" alt="">` : ''}
        <h2>Ikuti ${esc(art.name)}?</h2>
        <p>Kamu lagi pakai mode tamu. Masuk atau buat akun dulu, biar artis yang kamu ikuti tersimpan dan tidak ketinggalan lagu barunya.</p>
        <div class="modal-actions follow-actions">
          <button class="btn-ghost" data-action="modal-close">Nanti saja</button>
          <button class="btn-ghost" data-action="follow-register">Daftar</button>
          <button class="btn-white" data-action="follow-login">Masuk</button>
        </div></div>`);
    } else {
      const i = S.followedArtists.findIndex(a => a.id === art.id);
      if (i >= 0){ S.followedArtists.splice(i, 1); toast('Kamu berhenti mengikuti ' + art.name + '.'); }
      else { S.followedArtists.push(art); toast('Sekarang kamu mengikuti ' + art.name + '.'); }
      store.set('followedArtists', S.followedArtists);
      renderView(S.view, (S.stack[S.stackIdx] || {}).params || {});
    }
  }
  else if (action === 'open-followed-artist') navigate('browse', { id: el.dataset.id, kind: 'Artis', title: el.dataset.title });
  else if (action === 'follow-login'){ closeModal(); navigate('auth', { mode: 'login' }); }
  else if (action === 'follow-register'){ closeModal(); navigate('auth', { mode: 'register' }); }
  else if (action === 'play-ctx' && data && data.ctx && data.ctx.length){
    const inCtx = S.current && data.ctx.some(t => t.videoId === S.current.videoId);
    if (inCtx && (S.playing || S.wantPlaying)) userPause();
    else if (inCtx && S.current) userPlay();
    else playTrack(data.ctx[0], data.ctx, 0);
  }
  else if (action === 'shuffle-ctx' && data && data.ctx && data.ctx.length){
    S.shuffle = false; syncToggleUI();
    const i = Math.floor(Math.random() * data.ctx.length);
    playTrack(data.ctx[i], data.ctx, i);
  }
  else if (action === 'scroll-prev' || action === 'scroll-next'){
    const row = el.closest('.section') && el.closest('.section').querySelector('.hscroll');
    if (row) row.scrollBy({ left: (action === 'scroll-next' ? 1 : -1) * row.clientWidth * 0.8, behavior: 'smooth' });
  }
  else if (action === 'bio-more' && data && data.bio){
    openModal(`<div class="bio-modal">
      ${data.bio.thumbnail ? `<img src="${esc(data.bio.thumbnail)}" alt="">` : ''}
      <h2>${esc(data.bio.title)}</h2>
      ${data.bio.subtitle ? `<p class="sub">${esc(data.bio.subtitle)}</p>` : ''}
      <p class="bio-full">${esc(data.bio.description)}</p>
      <div class="modal-actions"><button class="btn-white" data-action="modal-close">Tutup</button></div>
    </div>`);
  }
  else if (action === 'track-menu' && data){ e.stopPropagation(); trackMenuModal(data.track); }
  else if (action === 'menu-play-next' && data){
    closeModal();
    if (!S.queue.length){ playTrack(data.track, null); }
    else { S.queue.splice(S.qIndex + 1, 0, data.track); renderPanel(); renderFpBody(); toast('Akan diputar berikutnya.'); }
  }
  else if (action === 'menu-add-queue' && data){
    closeModal();
    if (!S.queue.length){ playTrack(data.track, null); }
    else { S.queue.push(data.track); renderPanel(); renderFpBody(); toast('Ditambahkan ke antrean.'); }
  }
  else if (action === 'menu-favorite' && data){ closeModal(); toggleLike(data.track); }
  else if (action === 'menu-add-playlist' && data){ addToPlaylistModal(data.track); }
  else if (action === 'menu-download' && data){ closeModal(); downloadCurrent(data.track); }
  else if (action === 'menu-share' && data){
    closeModal();
    const link = location.origin + '/song?id=' + data.track.videoId;
    if (navigator.share) navigator.share({ title: data.track.title, text: data.track.title + ' - ' + (data.track.artist || ''), url: link }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => toast('Link lagu disalin.')).catch(() => toast(link));
    else toast(link);
  }
  else if (action === 'menu-artist' && data){
    closeModal();
    openArtistFor(data.track);
  }
  else if (action === 'import-open') importModal();
  else if (action === 'auth-open') navigate('auth', { mode: el.dataset.mode || 'login' });
  else if (action === 'auth-submit') doAuth(el.dataset.mode || 'login');
  else if (action === 'crop-upload') saveCroppedProfile();
  else if (action === 'profile-edit'){
    const prof = getProfile();
    const akun = store.get('authEmail', '');
    const uname = prof.username || (akun ? akun.split('@')[0] : '');
    openModal(`<div class="profile-edit-modal">
      <h2>Edit profil</h2>
      <label class="profile-ava big" title="Ganti foto profil">
        ${prof.avatar ? `<img src="${esc(prof.avatar)}" alt="">` : `<span>${esc((uname || 'T').slice(0, 1).toUpperCase())}</span>`}
        <input type="file" id="profilePhoto" accept="image/*" hidden>
      </label>
      <p class="sub" style="text-align:center">Ketuk foto untuk mengganti.</p>
      <label for="profileUsername">Username</label>
      <input type="text" id="profileUsername" value="${esc(prof.username || '')}" placeholder="Username" aria-label="Username">
      <div class="modal-actions">
        <button class="btn-ghost" data-action="modal-close">Batal</button>
        <button class="btn-white" data-action="profile-save">Simpan</button>
      </div>
    </div>`);
  }
  else if (action === 'profile-save'){
    currentProfile = { ...(currentProfile || {}), username: (($('#profileUsername') || {}).value || '').trim() };
    syncNow();
    closeModal();
    toast('Profil disimpan.');
    renderView('settings', {});
  }
  else if (action === 'auth-logout'){
    clearTimeout(syncTimer);
    const finish = () => {
      currentProfile = null;
      try{ localStorage.removeItem('muzrixstream.authToken'); localStorage.removeItem('muzrixstream.authEmail'); localStorage.removeItem('muzrixstream.profile'); }catch{}
      toast('Keluar. Kamu kembali ke mode tamu.');
      renderView('settings', {});
    };
    if (authToken() && authApi())
      authFetch('/data', { method: 'PUT', body: JSON.stringify(collectData()) }).catch(() => {}).finally(finish);
    else finish();
  }
  else if (action === 'open-imported') navigate('browse', { id: el.dataset.id, kind: el.dataset.kind, title: el.dataset.title });
  else if (action === 'remove-imported'){
    store.set('imported', store.get('imported', []).filter(x => x.id !== el.dataset.id));
    renderNav();
    renderView(S.view === 'liked' ? 'liked' : 'playlists', {});
    toast('Playlist impor dihapus.');
  }
  else if (action === 'import-submit') doImport();
  else if (action === 'chip') navigate('search', { q: el.dataset.q, filter: el.dataset.filter });
  else if (action === 'retry'){
    const cur = S.stack[S.stackIdx];
    if (cur) renderView(cur.view, cur.params);
  }
  else if (action === 'jump-queue'){
    const i = Number(el.dataset.i);
    if (S.queue[i]){ S.qIndex = i; startCurrent(); }
  }
  else if (action === 'open-playlist') navigate('playlist', { id: el.dataset.pid });
  else if (action === 'follow-playlist'){
    const playlist = (REG.get(Number(el.dataset.reg)) || {}).playlist; if (!playlist) return;
    if (S.followedPlaylists.some(a => a.id === playlist.id)){
      S.followedPlaylists = S.followedPlaylists.filter(a => a.id !== playlist.id);
      toast('Playlist dihapus dari Perpustakaan.');
    } else {
      S.followedPlaylists.unshift(playlist);
      toast('Playlist diikuti, tersimpan di Perpustakaan.');
    }
    store.set('followedPlaylists', S.followedPlaylists);
    el.textContent = S.followedPlaylists.some(a => a.id === playlist.id) ? 'Mengikuti' : 'Ikuti Playlist';
  }
  else if (action === 'save-album'){
    const album = (REG.get(Number(el.dataset.reg)) || {}).album; if (!album) return;
    if (S.savedAlbums.some(a => a.id === album.id)){
      S.savedAlbums = S.savedAlbums.filter(a => a.id !== album.id);
      toast('Album dihapus dari Perpustakaan.');
    } else {
      S.savedAlbums.unshift(album);
      toast('Album disimpan ke Perpustakaan.');
    }
    store.set('savedAlbums', S.savedAlbums);
    el.textContent = S.savedAlbums.some(a => a.id === album.id) ? 'Tersimpan' : 'Simpan Album';
  }
  else if (action === 'lib-filter'){
    document.querySelectorAll('[data-lib-section]').forEach(sec => { sec.hidden = sec.dataset.libSection !== el.dataset.lib; });
    document.querySelectorAll('.lib-chips .chip').forEach(ch => ch.classList.toggle('active', ch === el));
  }
  else if (action === 'create-playlist'){
    playlistNameModal('Buat Playlist', '', 'Buat', name => {
      const pl = createPlaylist(name);
      toast(`Playlist "${pl.name}" dibuat.`);
      navigate('playlist', { id: pl.id });
    });
  }
  else if (action === 'rename-playlist'){
    const pl = findPlaylist(el.dataset.pid);
    if (pl) playlistNameModal('Ganti Nama Playlist', pl.name, 'Simpan', name => {
      pl.name = name;
      savePlaylists();
      renderView('playlist', { id: pl.id });
      toast('Nama playlist diganti.');
    });
  }
  else if (action === 'delete-playlist'){
    const pl = findPlaylist(el.dataset.pid);
    if (pl) confirmModal('Hapus Playlist', `Playlist "${pl.name}" dan ${pl.tracks.length} lagunya akan dihapus dari browser ini.`, 'Hapus', () => {
      S.playlists = S.playlists.filter(x => x.id !== pl.id);
      savePlaylists();
      toast('Playlist dihapus.');
      navigate('playlists');
    });
  }
  else if (action === 'add-to-playlist' && data){ e.stopPropagation(); addToPlaylistModal(data.track); }
  else if (action === 'detail-add-playlist') addToPlaylistModal(S.current);
  else if (action === 'pick-playlist'){
    if (addTrackToPlaylist(el.dataset.pid, addToPlaylistModal.track)) closeModal();
  }
  else if (action === 'create-playlist-for-track'){
    const track = addToPlaylistModal.track;
    playlistNameModal('Buat Playlist', '', 'Buat', name => {
      const pl = createPlaylist(name);
      addTrackToPlaylist(pl.id, track);
    });
  }
  else if (action === 'remove-from-playlist'){
    e.stopPropagation();
    const pl = findPlaylist(el.dataset.pid);
    if (pl){
      pl.tracks = pl.tracks.filter(t => t.videoId !== el.dataset.vid);
      savePlaylists();
      renderView('playlist', { id: pl.id });
      toast('Lagu dihapus dari playlist.');
    }
  }
  else if (action === 'modal-close') closeModal();
  else if (action === 'setting-theme'){
    S.theme = el.dataset.theme === 'light' ? 'light' : 'dark';
    store.set('theme', S.theme);
    applyTheme();
    renderView('settings', {});
  }
  else if (action === 'setting-toggle'){
    const key = el.dataset.key;
    if (key === 'hq') setHq(!S.hq);
    else if (key === 'sponsorblock'){
      S.sponsorblock = !S.sponsorblock;
      store.set('sponsorblock', S.sponsorblock);
      toast(S.sponsorblock ? 'SponsorBlock nyala.' : 'SponsorBlock mati.');
      renderView('settings', {});
    }
    else if (key === 'autoplay'){
      S.autoplay = !S.autoplay;
      store.set('autoplay', S.autoplay);
      toast(S.autoplay ? 'Autoplay radio nyala.' : 'Autoplay radio mati.');
      renderView('settings', {});
    }
  }
  else if (action === 'setting-sleep') setSleepTimer(el.dataset.sleep);
  else if (action === 'setting-speed'){
    S.speed = Number(el.dataset.speed) || 1;
    store.set('speed', S.speed);
    applySpeed();
    toast('Kecepatan putar ' + String(S.speed).replace('.', ',') + 'x.');
    renderView('settings', {});
  }
  else if (action === 'play-related'){
    const items = (S.related && S.related.length) ? S.related
      : S.queue.filter((t, i) => i !== S.qIndex).slice(0, 8);
    const t = items[Number(el.dataset.i)];
    if (t) playTrack(t, null);
  }
  else if (action === 'toggle-lyrics'){ S.lyricsExpanded = !S.lyricsExpanded; renderPanel(); renderFpBody(); }
  else if (action === 'detail-like') toggleLike(S.current);
  else if (action === 'detail-download') downloadCurrent();
  else if (action === 'open-artist') navigate('browse', { id: el.dataset.id, kind: 'Artis', title: el.dataset.name });
  else if (action === 'open-current-artist') openCurrentArtist();
  else if (action === 'open-album') navigate('browse', { id: el.dataset.id, kind: 'Album', title: el.dataset.name });
  else if (action === 'seek-lyric'){
    if (ytReady && yt) yt.seekTo(Number(el.dataset.t) || 0, true);
  }
});
document.addEventListener('keydown', e => {
  const row = e.target.closest && e.target.closest('.row[data-action="play-row"]');
  if (row && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); row.click(); return; }
  if (e.key === 'Escape' && $('#modalWrap').classList.contains('open')){ closeModal(); return; }
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (typing) return;
  if (e.code === 'Space'){ e.preventDefault(); togglePlay(); }
  else if (e.key === 'ArrowRight' && ytReady && yt) yt.seekTo((yt.getCurrentTime() || 0) + 10, true);
  else if (e.key === 'ArrowLeft' && ytReady && yt) yt.seekTo(Math.max(0, (yt.getCurrentTime() || 0) - 10), true);
});

/* ---------- kontrol pemutar ---------- */
function bindControls(){
  $('#btnPlay').onclick = togglePlay;
  $('#npArtist').onclick = openCurrentArtist;
  $('#fpArtist').onclick = openCurrentArtist;
  $('#content').addEventListener('scroll', e => {
    $('#topbar').classList.toggle('scrolled', e.currentTarget.scrollTop > 24);
  });
  $('#fullPlayer').addEventListener('scroll', e => {
    e.currentTarget.classList.toggle('scrolled', e.currentTarget.scrollTop > 10);
  }, { passive: true });
  $('#fpPlay').onclick = togglePlay;
  $('#miniLike').onclick = e => { e.stopPropagation(); toggleLike(S.current); };
  $('#miniPlay').onclick = e => { e.stopPropagation(); togglePlay(); };
  $('#miniNext').onclick = e => { e.stopPropagation(); stepQueue(1); };
  $('#btnNext').onclick = () => stepQueue(1);
  $('#fpNext').onclick = () => stepQueue(1);
  $('#btnPrev').onclick = prevTrack;
  $('#fpPrev').onclick = prevTrack;
  const toggleShuffle = () => { S.shuffle = !S.shuffle; syncToggleUI(); toast(S.shuffle ? 'Acak aktif.' : 'Acak mati.'); };
  $('#btnShuffle').onclick = toggleShuffle;
  $('#fpShuffle').onclick = toggleShuffle;
  const cycleRepeat = () => {
    S.repeat = (S.repeat + 1) % 3; syncToggleUI();
    toast(S.repeat === 1 ? 'Ulangi semua.' : S.repeat === 2 ? 'Ulangi satu lagu.' : 'Ulangi mati.');
  };
  $('#btnRepeat').onclick = cycleRepeat;
  $('#fpRepeat').onclick = cycleRepeat;
  $('#npLike').onclick = () => toggleLike(S.current);
  $('#fpLike').onclick = () => toggleLike(S.current);
  $('#btnLyrics').onclick = () => openPanel('lyrics');
  $('#btnPanelHide').onclick = () => { $('#app').classList.remove('panel-open','panel-full'); syncToggleUI(); };
  $('#btnProfile').onclick = () => navigate('settings');
  $('#btnPanelExpand').onclick = () => {
    const full = $('#app').classList.toggle('panel-full');
    $('#btnPanelExpand').innerHTML = full ? I.compress : I.expand;
    $('#btnPanelExpand').title = full ? 'Perkecil panel' : 'Perbesar panel';
  };
  $('#btnPanelShow').onclick = () => openPanel(S.panelTab || 'detail', true);
  $('.np').addEventListener('click', e => {
    if (window.innerWidth <= 760 || e.target.closest('button')) return;
    openPanel('detail', true);
  });
  $('.np').style.cursor = 'pointer';
  $('.np').title = 'Lihat detail lagu';
  $('#btnQueue').onclick = () => openPanel('queue');
  $('#btnSettings').onclick = () => navigate('settings');
  $('#btnPip').onclick = togglePip;
  $('#fpPip').onclick = togglePip;
  $('#btnHq').onclick = () => setHq(!S.hq);
  $('#fpAddPlaylist').onclick = () => addToPlaylistModal(S.current);
  $('#modalWrap').addEventListener('click', e => { if (e.target.id === 'modalWrap') closeModal(); });
  $('#btnDownload').onclick = downloadCurrent;
  $('#fpDownload').onclick = downloadCurrent;
  $$('.panel-tab[data-panel-tab]').forEach(b => b.onclick = () => { S.panelTab = b.dataset.panelTab; if (S.panelTab !== 'lyrics') $('#app').classList.remove('panel-full'); renderPanel(); syncToggleUI(); });
  $$('.panel-tab[data-fp-tab]').forEach(b => b.onclick = () => { S.fpTab = b.dataset.fpTab; renderFpBody(); });
  $('#fpClose').addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    $('#fullPlayer').classList.remove('open','scrolled');
    const cur = S.stack[S.stackIdx] || {};
    if (cur.view === 'browse' && cur.params && cur.params.kind === 'Artis'){
      let i = S.stackIdx - 1;
      while (i >= 0 && S.stack[i].view === 'browse' && S.stack[i].params && S.stack[i].params.kind === 'Artis') i--;
      if (i >= 0){ S.stackIdx = i; navigate(S.stack[i].view, S.stack[i].params, false); }
      else navigate('home');
    }
  }, true);
  $('#fpClose').addEventListener('touchend', e => { e.stopPropagation(); }, { passive: true });
  $('#player').addEventListener('click', e => {
    if (window.innerWidth > 760) return;
    if (e.target.closest('button')) return;
    $('#fullPlayer').classList.add('open');
    requestAnimationFrame(() => requestAnimationFrame(applyMarquee));
    renderFpBody();
  });
  for (const id of ['#seekRange', '#fpSeek']){
    const r = $(id);
    r.addEventListener('input', () => { seekDrag = true; paintRange(r); });
    r.addEventListener('change', () => {
      seekDrag = false;
      if (ytReady && yt && yt.getDuration) yt.seekTo((Number(r.value) / 1000) * (yt.getDuration() || 0), true);
    });
  }
  const vol = $('#volRange');
  vol.value = S.volume; paintRange(vol);
  vol.addEventListener('input', () => {
    S.volume = Number(vol.value); S.muted = S.volume === 0;
    store.set('volume', S.volume);
    if (ytReady && yt){ try{ if (!S.muted) yt.unMute(); yt.setVolume(S.volume); }catch{} }
    paintRange(vol); syncMuteUI();
  });
  const volPopup = $('#volPopup');
  const syncVolPopup = () => {
    const pct = $('#volPct'); if (pct) pct.textContent = (S.muted ? 0 : S.volume) + '%';
    const tg = $('#btnMuteToggle'); if (tg) tg.textContent = S.muted ? 'Bunyikan' : 'Bisukan';
  };
  syncVolPopup();
  vol.addEventListener('input', syncVolPopup);
  $('#btnMute').onclick = e => {
    e.stopPropagation();
    if (volPopup) volPopup.hidden = !volPopup.hidden;
    syncVolPopup();
  };
  const muteToggle = $('#btnMuteToggle');
  if (muteToggle) muteToggle.onclick = e => {
    e.stopPropagation();
    S.muted = !S.muted;
    if (ytReady && yt) yt.setVolume(S.muted ? 0 : S.volume);
    syncMuteUI(); syncVolPopup();
  };
  document.addEventListener('click', e => {
    if (volPopup && !volPopup.hidden && !volPopup.contains(e.target)) volPopup.hidden = true;
  });
  $('#btnBack').onclick = () => history.back();
  $('#btnFwd').onclick = () => history.forward();
}
function paintRange(r){
  const pct = (Number(r.value) - Number(r.min)) / (Number(r.max) - Number(r.min)) * 100;
  r.style.background = `linear-gradient(to right,var(--text) ${pct}%,var(--border) ${pct}%)`;
}
function syncMuteUI(){
  $('#btnMute').innerHTML = (S.muted || S.volume === 0) ? I.mute : I.vol;
  $('#btnMute').title = S.muted ? 'Bunyikan' : 'Bisukan';
}

/* ---------- pencarian + saran ---------- */
function bindSearch(){
  const input = $('#searchInput'), box = $('#suggest');
  let timer = null, seq = 0;
  const close = () => box.classList.remove('open');
  const getHistory = () => {
    const h = store.get('searchHistory', []);
    return Array.isArray(h) ? h.filter(x => typeof x === 'string').slice(0, 7) : [];
  };
  const saveHistory = q => {
    const h = [q, ...getHistory().filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 7);
    store.set('searchHistory', h);
  };
  const showHistory = () => {
    const h = getHistory();
    if (!h.length){ close(); return; }
    box.innerHTML = h.map(s =>
      `<div class="suggest-row"><button role="option" data-suggest="${esc(s)}">${I.history}<span>${esc(s)}</span></button>` +
      `<button class="suggest-del" data-del-history="${esc(s)}" aria-label="Hapus riwayat ${esc(s)}" title="Hapus">${I.trash}</button></div>`).join('');
    box.classList.add('open');
  };
  input.addEventListener('focus', () => { if (!input.value.trim()) showHistory(); });
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q){ showHistory(); return; }
    timer = setTimeout(async () => {
      const my = ++seq;
      try{
        const d = await api('/api/suggest?q=' + encodeURIComponent(q));
        if (my !== seq) return;
        const list = (d.suggestions || []).slice(0, 8);
        if (!list.length){ close(); return; }
        box.innerHTML = list.map(s =>
          `<button role="option" data-suggest="${esc(s)}">${I.search}<span>${esc(s)}</span></button>`).join('');
        box.classList.add('open');
      }catch{ close(); }
    }, 250);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter'){
      close();
      const q = input.value.trim();
      if (q){ saveHistory(q); navigate('search', { q }); }
    } else if (e.key === 'Escape') close();
  });
  box.addEventListener('click', e => {
    const del = e.target.closest('[data-del-history]');
    if (del){
      store.set('searchHistory', getHistory().filter(x => x !== del.dataset.delHistory));
      showHistory();
      return;
    }
    const b = e.target.closest('[data-suggest]');
    if (!b) return;
    input.value = b.dataset.suggest;
    saveHistory(b.dataset.suggest);
    close();
    navigate('search', { q: b.dataset.suggest });
  });
  document.addEventListener('click', e => { if (!e.target.closest('#searchWrap')) close(); });
}

/* ---------- loop progres / sponsorblock / lirik aktif ---------- */
setInterval(() => {
  if (!ytReady || !yt || !yt.getCurrentTime || !S.current) return;
  let cur = 0, dur = 0;
  try{ cur = yt.getCurrentTime() || 0; dur = yt.getDuration() || 0; }catch{ return; }
  if (!seekDrag){
    const v = dur ? Math.round(cur / dur * 1000) : 0;
    for (const id of ['#seekRange', '#fpSeek']){ const r = $(id); r.value = v; paintRange(r); }
  }
  $('#timeCur').textContent = fmt(cur);
  $('#timeDur').textContent = fmt(dur);
  $('#fpCur').textContent = fmt(cur);
  $('#fpDur').textContent = fmt(dur);
  $('#miniBar').style.width = (dur ? cur / dur * 100 : 0) + '%';
  if ('mediaSession' in navigator && dur > 0){
    try{ navigator.mediaSession.setPositionState({ duration: dur, playbackRate: S.speed || 1, position: Math.min(cur, dur) }); }catch{}
  }
  if (S.playing) addListenSecs(S.current.videoId, 0.5);
  if (S.sleep && S.sleep.mode === 'min' && Date.now() >= S.sleep.endsAt){
    clearSleepTimer(); S.wantPlaying = false;
    try{ yt.pauseVideo(); yt.setVolume(S.muted ? 0 : S.volume); }catch{}
    S.playing = false; syncPlayUI();
    toast('Waktu tidur selesai, musik dijeda.');
    return;
  }
  if (S.wantPlaying && dur > 0 && cur >= dur - 0.4
      && yt.getPlayerState && yt.getPlayerState() !== YT.PlayerState.PLAYING){
    onEnded(); return;
  }
  if (S.sleep && S.sleep.mode === 'min' && ytReady && yt && yt.setVolume){
    const sisaMs = S.sleep.endsAt - Date.now();
    if (sisaMs > 0 && sisaMs < 10000 && !S.muted)
      yt.setVolume(Math.max(0, Math.round(S.volume * sisaMs / 10000)));
  }
  if (S.playing && S.sponsorblock && S.segments.length){
    const seg = S.segments.find(s => cur >= s.start && cur < s.end - 0.3);
    if (seg) yt.seekTo(seg.end, true);
  }
  if (S.lyrics.lines.length){
    let idx = -1;
    for (let i = 0; i < S.lyrics.lines.length; i++){
      if (S.lyrics.lines[i].t <= cur) idx = i; else break;
    }
    if (idx !== S.lyricIdx){
      S.lyricIdx = idx;
      if (!S.lyricsExpanded){
        const i = Math.max(0, idx);
        const cur = S.lyrics.lines[i] ? S.lyrics.lines[i].text : '';
        const nxt = S.lyrics.lines[i + 1] ? S.lyrics.lines[i + 1].text : '';
        $$('.lyrics-preview').forEach(pv => {
          pv.innerHTML = `<div>${esc(cur) || '&nbsp;'}</div>` + (nxt ? `<div class="lp-next">${esc(nxt)}</div>` : '');
        });
      }
    }
    for (const bodyId of ['#panelBody', '#fpBody']){
      const body = $(bodyId);
      if (!body || !body.offsetParent) continue;
      const lines = $$('.lyric-line', body);
      if (!lines.length) continue;
      lines.forEach((el, i) => el.classList.toggle('active', i === idx));
      if (idx >= 0 && lines[idx] && body.dataset.lastLyric != idx){
        body.dataset.lastLyric = idx;
        lines[idx].scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
  }
}, 500);

/* ---------- init ---------- */
function setIcons(){
  $('#searchIcon').innerHTML = I.search;
  $('#btnBack').innerHTML = I.chevL;
  $('#btnFwd').innerHTML = I.chevR;
  $('#btnShuffle').innerHTML = I.shuffle;
  $('#fpShuffle').innerHTML = I.shuffle;
  $('#btnPrev').innerHTML = I.prev;
  $('#fpPrev').innerHTML = I.prev;
  $('#btnNext').innerHTML = I.next;
  $('#fpNext').innerHTML = I.next;
  $('#miniNext').innerHTML = I.next;
  $('#btnRepeat').innerHTML = I.repeat;
  $('#fpRepeat').innerHTML = I.repeat;
  $('#btnLyrics').innerHTML = I.mic;
  $('#btnQueue').innerHTML = I.list;
  $('#btnPanelHide').innerHTML = I.panelRight;
  $('#btnPanelExpand').innerHTML = I.expand;
  $('#btnPanelShow').innerHTML = I.panelRight;
  $('#btnDownload').innerHTML = I.download;
  $('#fpDownload').innerHTML = I.download;
  $('#fpClose').innerHTML = I.chevD;
  $('#fpMenu').innerHTML = I.dots;
  $('#fpMenu').onclick = () => { if (S.current) trackMenuModal(S.current); };
  $('#btnSettings').innerHTML = I.gear;
  const bs = $('#btnStatsMobile'); if (bs) bs.innerHTML = I.chart;
  const mp = $('#miniPrev'); if (mp){ mp.innerHTML = I.prev; mp.onclick = e => { e.stopPropagation(); stepQueue(-1); }; }
  $('#btnPip').innerHTML = I.pip;
  $('#fpPip').innerHTML = I.pip;
  $('#fpAddPlaylist').innerHTML = I.listPlus;
  syncMuteUI(); syncPlayUI(); syncLikeUI(); syncToggleUI();
}
/* analitik dashboard admin: kunjungan, online, lagu diputar, waktu dengar */
(function(){
  let visitorId = store.get('visitorId', '');
  if (!visitorId){ visitorId = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('visitorId', visitorId); }
  let sessionId = '';
  try{ sessionId = sessionStorage.getItem('muzrixSessionId') || ''; }catch{}
  if (!sessionId){ sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try{ sessionStorage.setItem('muzrixSessionId', sessionId); }catch{} }
  let lastBeat = Date.now();
  window.muzrixTrack = function(type){
    const now = Date.now();
    const listenSecs = S.playing ? Math.min(120, Math.round((now - lastBeat) / 1000)) : 0;
    lastBeat = now;
    fetch(ANALYTICS_API + '/track', { method: 'POST', mode: 'cors', credentials: 'omit',
      headers: { 'Content-Type': 'application/json',
        ...(authToken() ? { Authorization: 'Bearer ' + authToken() } : {}) },
      body: JSON.stringify({ visitorId, sessionId, type: type || 'heartbeat',
        videoId: S.current ? S.current.videoId : '',
        title: S.current ? S.current.title : '', artist: S.current ? S.current.artist : '', thumbnail: S.current ? S.current.thumbnail : '',
        playing: !!S.playing, listenSecs, email: store.get('authEmail','') }) }).catch(() => {});
  };
  window.muzrixTrack('visit');
  setInterval(() => window.muzrixTrack('heartbeat'), 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) window.muzrixTrack('heartbeat'); });
})();


applyTheme();
setIcons();
syncSettingsUI();
bindControls();
bindSearch();
document.addEventListener('change', e => {
  const sel = e.target.closest('select[data-setting]');
  if (!sel) return;
  if (sel.dataset.setting === 'sleep') setSleepTimer(sel.value);
  else if (sel.dataset.setting === 'speed'){
    S.speed = Number(sel.value) || 1;
    store.set('speed', S.speed);
    applySpeed();
    toast('Kecepatan putar ' + String(S.speed).replace('.', ',') + 'x.');
  }
});
function startKeepAlive(){}
function stopKeepAlive(){}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && S.wantPlaying) startKeepAlive();
});
routeFromUrl();
armSleepTimer();
(async () => {
  if (!authToken() || !authApi()) return;
  try{
    const remote = await authFetch('/data');
    applyData(remote.data || {});
    if (['home','liked','history','playlists','settings','stats'].includes(S.view)){
      const cur = S.stack[S.stackIdx];
      renderView(S.view, cur ? cur.params : {});
    }
  }catch{}
})();

/* background-resume: browser bisa menolak playVideo saat halaman disembunyikan;
   coba lagi berkala selama user memang ingin memutar, dibatasi 20x */
let bgResumeTries = 0;
function tryBgResume(){
  if (!document.pictureInPictureElement || !S.wantPlaying || !ytReady || !yt || !yt.getPlayerState) return;
  const st = yt.getPlayerState();
  if (st === YT.PlayerState.PLAYING){ bgResumeTries = 0; return; }
  // lagu berakhir ditangani onEnded -> next; buffering dibiarkan memuat
  if (st === YT.PlayerState.ENDED || st === YT.PlayerState.BUFFERING) return;
  if (bgResumeTries >= 60) return;
  bgResumeTries++;
  try{ yt.playVideo(); }catch{}
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) bgResumeTries = 0;
  else tryBgResume();
});
setInterval(() => { if (document.hidden) tryBgResume(); }, 1200);
if ('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
