// =============================================================
// settings.js — Technical Settings
// Edit these values to configure the invitation behavior.
// =============================================================

window.WEDDING_SETTINGS = {

  // ----- RSVP -----
  // Paste your Google Apps Script Web App URL here
  rsvpGoogleSheetsUrl: 'https://script.google.com/macros/s/AKfycbwb6pE0bhtdzzb2OW6oDeQUOhbiXKBHSdjFSr98BuQaRuMw0KFnsG_R7OzZJAL4FbVA/exec',

  // Date after which RSVP button disappears (ISO format: YYYY-MM-DD)
  rsvpDeadline: '2026-11-20',

  // ----- Music -----
  // Volume: 0 = silent, 1 = full volume, 0.5 = half
  musicVolume: 0.5,
  musicLoop: true,

  // ----- Site -----
  // Your Netlify URL — used for generating guest links
  siteBaseUrl: 'https://your-site.netlify.app',

  // ----- Countdown -----
  // Must match the ceremony date and time exactly
  countdownTarget: '2026-12-19T16:30:00',

  // ----- Photo Album -----
  // Google Photos or similar album URL for guest photo uploads
  photoAlbumUrl: ''

};
