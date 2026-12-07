const images = import.meta.glob(
  "./assets/gallery/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP}",
  { eager: true, import: "default" }
);

// sorted by file name, so name them 01.jpg, 02.jpg... to control the order
export const galleryImages = Object.keys(images)
  .sort()
  .map((path) => ({ id: path, src: images[path] }));