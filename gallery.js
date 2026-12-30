const gallery = document.querySelector("figure");
const images = gallery.querySelectorAll("img");
const [prev, next] = gallery.querySelectorAll("button");
let current = 0;

function move(step) {
  images[current].hidden = true;
  current = (current + step + images.length) % images.length;
  images[current].hidden = false;
  const format = n => String(n).padStart(2, "0");
  gallery.querySelector("span").textContent = format(current + 1) + " / " + format(images.length);
}

prev.onclick = () => move(-1);
next.onclick = () => move(1);
gallery.onkeydown = event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  move(event.key === "ArrowLeft" ? -1 : 1);
};
