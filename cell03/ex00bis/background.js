$(function () {
  function getRandomHexColor() {
    const randomColor = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    return `#${randomColor}`;
  }

  $("#change-color-btn").on("click", function () {
    $("body").css("background-color", getRandomHexColor());
  });
});
