(function () {
  const config = window.PRISMOTOR_CONFIG || {};

  // YouTube IDが設定されている場合はYouTubeを表示します。
  // 空欄の場合は、同梱の source_media/prismotor-intro.mp4 をそのまま再生します。
  const videoId = (config.youtubeVideoId || "").trim();
  const localVideo = document.getElementById("local-video");
  const youtubeFrame = document.getElementById("youtube-frame");
  if (videoId && localVideo && youtubeFrame) {
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId);
    iframe.title = "PRISMOTOR 作品紹介動画";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    youtubeFrame.appendChild(iframe);
    localVideo.hidden = true;
    youtubeFrame.hidden = false;
  }

  // MP4が配置されていない場合は、原因と直接再生用リンクを表示します。
  const movieError = document.getElementById("movie-error");
  if (localVideo && movieError) {
    localVideo.addEventListener("error", function () {
      movieError.hidden = false;
    });
    localVideo.addEventListener("loadedmetadata", function () {
      movieError.hidden = true;
    });
    // 読み込みを開始し、ブラウザに動画情報を取得させます。
    if (!videoId) localVideo.load();
  }

  // プロジェクト一式の公開URLが設定されている場合だけボタンを表示します。
  const projectUrl = (config.projectUrl || "").trim();
  const projectLink = document.getElementById("project-link");
  const projectPlaceholder = document.getElementById("project-placeholder");
  if (projectUrl && projectLink) {
    try {
      const url = new URL(projectUrl);
      if (url.protocol === "https:" || url.protocol === "http:") {
        projectLink.href = url.href;
        projectLink.hidden = false;
        if (projectPlaceholder) projectPlaceholder.hidden = true;
      }
    } catch (error) {
      // URLが未設定または正しくない場合は準備中表示を残します。
    }
  }

  // スクロールに合わせて要素を自然に表示します。
  const revealTargets = document.querySelectorAll(".movie-heading, .movie-player, .game-intro, .wide-game-shot, .play-details, .progress-heading, .level-gallery figure, .result-strip, .dev-heading, .dev-columns, .source-link-area, .about-inner");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((item) => item.classList.add("reveal"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach((item) => observer.observe(item));
  }
})();
