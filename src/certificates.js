const images = import.meta.glob("./assets/certificates/*", {
  eager: true,
  import: "default",
});

export function getCertImage(fileName) {
  return images[`./assets/certificates/${fileName}`];
}