<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Frame &mdash; A Lightbox Gallery</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <header class="site-header">
    <h1>Frame</h1>
    <p>A small gallery of big landscapes. Click any photo to open it.</p>
  </header>

  <div class="gallery">
    <img class="gallery-item" src="https://cdn.freecodecamp.org/curriculum/labs/stonehenge-thumbnail.jpg" alt="Stonehenge under a cloudy sky">
    <img class="gallery-item" src="https://cdn.freecodecamp.org/curriculum/labs/storm-thumbnail.jpg" alt="A storm rolling over open fields">
    <img class="gallery-item" src="https://cdn.freecodecamp.org/curriculum/labs/trees-thumbnail.jpg" alt="A dense forest of tall trees">
  </div>

  <div class="lightbox">
    <button id="close-btn" aria-label="Close preview">&times;</button>
    <img id="lightbox-image" src="" alt="Full size preview">
  </div>

  <script src="script.js"></script>
</body>
</html>