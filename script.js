(function () {
  const config = window.PRISMOTOR_CONFIG || {};
  const videoId = (config.youtubeVideoId || "").trim();
  const videoFrame = document.getElementById("video-frame");
  const videoPlaceholder = document.getElementById("video-placeholder");

  // When a YouTube video ID is set in site-config.js, show the embedded player.
  if (videoId && videoFrame && videoPlaceholder) {
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId);
    iframe.title = "PRISMOTOR gameplay video";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoFrame.appendChild(iframe);
    videoFrame.hidden = false;
    videoPlaceholder.hidden = true;
  }

  // Show the GitHub button only after a public repository URL has been configured.
  const githubUrl = (config.githubUrl || "").trim();
  const githubLink = document.getElementById("github-link");
  const githubPlaceholder = document.getElementById("github-placeholder");
  if (githubUrl && githubLink) {
    githubLink.href = githubUrl;
    githubLink.hidden = false;
    if (githubPlaceholder) githubPlaceholder.hidden = true;
  }
})();
