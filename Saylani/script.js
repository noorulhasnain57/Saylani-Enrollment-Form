const form = document.getElementById("enrollmentForm");
const pictureInput = document.getElementById("picture");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const picture = pictureInput.files[0];

  if (picture && picture.size > 1024 * 1024) {
    message.textContent = "Picture file must be smaller than 1 MB.";
    message.style.color = "#c0392b";
    return;
  }

  message.textContent =
    "Demo form completed. No information was sent or saved.";
  message.style.color = "#1d7047";

  form.reset();
});