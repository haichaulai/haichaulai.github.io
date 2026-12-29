// Guide clips play by themselves. When a phone holds one back (Low Power Mode,
// Low Data Mode, a slow network) it gets a play button, so it can be tapped.
// A clip that failed to load keeps its still picture: controls would hide it.
var AUTOPLAY_GRACE_MS = 1500; // Time a clip has to start before its button shows.
document.querySelectorAll('.step video').forEach(function (clip) {
  function update() {
    var failed = clip.error || clip.networkState === HTMLMediaElement.NETWORK_NO_SOURCE;
    clip.controls = !failed && (clip.paused || clip.readyState < 2);
  }
  clip.addEventListener('playing', update);
  clip.addEventListener('error', update);
  setTimeout(update, AUTOPLAY_GRACE_MS);
});
