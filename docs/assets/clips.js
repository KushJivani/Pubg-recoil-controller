/* The clips on the site. To add one: put the file in the clips folder and add a line to the list below.
   The first clip in the list is the one shown when the page opens.

   title   what the clip shows, in a few words
   tag     the filter it appears under (any word: Recoil, Overlay, Map, App ...)
   src     an .mp4 or .webm video, or a .gif / .png / .jpg picture
   poster  for a video: the picture shown before it plays (optional but looks better)
   note    one sentence under the player (optional)

   heroVideo: short, muted clips that play behind the title at the top of the page, in turn: a list of
   { src, poster }, or one "clips/hero.mp4". Leave it empty for the plain background. */
window.KJ_SITE = {
  heroVideo: [
    { src: "clips/bg-zoom.mp4", poster: "clips/bg-zoom.jpg" },
    { src: "clips/bg-recoil.mp4", poster: "clips/bg-recoil.jpg" }
  ],
  clips: [
    {
      title: "Scope zoom",
      tag: "Zoom",
      src: "clips/bg-zoom.mp4",
      poster: "clips/bg-zoom.jpg",
      note: "Training Mode: the middle of the scope enlarged in a round lens. Recorded with beta 14's lens; beta 15 and 16 keep it fixed in the middle."
    },
    {
      title: "Recoil control in a spray",
      tag: "Recoil",
      src: "clips/bg-recoil.mp4",
      poster: "clips/bg-recoil.jpg",
      note: "Training Mode: a full-auto spray through a scope while KJ pulls down; the aim stays on the target."
    },
    {
      title: "A tour of KJ",
      tag: "App",
      src: "media/kj-tour.mp4",
      poster: "screenshots/home.png",
      note: "Home, Guns, Loadouts, Keys, Map and Distance, Top overlay, Visualizer and About."
    },
    {
      title: "The top overlay card",
      tag: "Overlay",
      src: "media/overlay-card.gif",
      note: "The card changes with the gun in hand, fire mode, stance and state."
    },
    {
      title: "Distance on the large map",
      tag: "Map",
      src: "media/distance.gif",
      note: "Point A, a live line to the mouse, point B and the distance."
    }
  ]
};
