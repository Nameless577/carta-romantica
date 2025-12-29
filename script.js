const envelope = document.getElementById("envelope");

console.log(envelope);

envelope.addEventListener("click", () => {
  envelope.classList.toggle("open");
});
