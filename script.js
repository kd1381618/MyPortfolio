'use strict';

// スライド（960×540）を画面の幅に合わせて拡大・縮小する
const root = document.documentElement;
function fit() {
  root.style.setProperty('--scale', root.clientWidth / 960);
}
new ResizeObserver(fit).observe(root);
fit();

// プレイ動画：枠をクリックしたら、その場で再生する
// （PC上のファイルを直接開いたときと、スマホなどで枠が小さすぎるときはYouTubeを開く）
const video = document.querySelector('.video');
video.addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (!location.protocol.startsWith('http') || video.getBoundingClientRect().width < 200) return;
  event.preventDefault();
  const id = new URL(video.href).pathname.slice(1);
  const box = document.createElement('div');
  box.className = 'video';
  box.style.cssText = video.style.cssText;
  const player = document.createElement('iframe');
  player.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
  player.title = 'JUST PARRY プレイ動画';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  box.append(player);
  video.replaceWith(box);
  player.focus();
});
