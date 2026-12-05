const images = import.meta.glob("./assets/icons/*", {
  eager: true,
  import: "default",
});

// Looks up an image by its exact file name, e.g. "JPA.png"
export function getIconFile(fileName) {
  return images[`./assets/icons/${fileName}`];
}