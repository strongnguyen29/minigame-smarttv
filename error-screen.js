// Màn hình lỗi dùng chung cho các game.
// Cách dùng: ErrorScreen.show(kind, { onRetry, onFallback, fallbackLabel })
(() => {
  const MESSAGES = {
    denied: { icon: "🙈", title: "Chưa mở được camera", text: "Camera chưa được cho phép. Ba mẹ hãy cho phép dùng camera trong cài đặt trình duyệt rồi bấm Thử lại nhé!" },
    missing: { icon: "📷", title: "Không thấy camera", text: "Thiết bị chưa có camera. Hãy cắm camera rồi bấm Thử lại nhé!" },
    busy: { icon: "📷", title: "Camera đang bận", text: "Ứng dụng khác đang dùng camera. Hãy đóng ứng dụng đó rồi bấm Thử lại nhé!" },
    unsupported: { icon: "🔒", title: "Không dùng được camera", text: "Trình duyệt không hỗ trợ camera, hoặc trang chưa được mở bằng địa chỉ https." },
    camera: { icon: "📷", title: "Camera gặp lỗi", text: "Không mở được camera. Hãy bấm Thử lại nhé!" },
    lost: { icon: "🔌", title: "Mất camera rồi", text: "Camera vừa bị ngắt. Hãy kiểm tra lại camera rồi bấm Thử lại nhé!" },
    tracking: { icon: "📡", title: "Chưa tải được trò chơi", text: "Không tải được bộ nhận dạng bàn tay. Hãy kiểm tra kết nối mạng rồi bấm Thử lại nhé!" },
    crash: { icon: "🤕", title: "Ôi, có lỗi rồi!", text: "Trò chơi gặp sự cố. Hãy bấm Tải lại để chơi tiếp nhé!" },
  };
  const CAMERA_KINDS = {
    NotAllowedError: "denied",
    SecurityError: "denied",
    NotFoundError: "missing",
    OverconstrainedError: "missing",
    NotReadableError: "busy",
    AbortError: "busy",
  };

  const make = (tag, className) => {
    const el = document.createElement(tag);
    el.className = className;
    return el;
  };
  const screen = make("div", "overlay hidden");
  screen.id = "errorScreen";
  screen.style.zIndex = "5";
  screen.setAttribute("role", "alertdialog");
  screen.setAttribute("aria-labelledby", "errorTitle");
  const icon = make("div", "big-emoji");
  const title = make("h1", "");
  title.id = "errorTitle";
  title.style.fontSize = "clamp(32px, 6vw, 64px)";
  const text = make("p", "sub");
  const retryBtn = make("button", "");
  const fallbackBtn = make("button", "secondary");
  screen.append(icon, title, text, retryBtn, fallbackBtn);
  document.body.appendChild(screen);
  // Dùng màu nền đục của từng game để không lộ màn hình phía sau
  screen.style.backgroundColor = getComputedStyle(document.body).backgroundColor;

  const hide = () => screen.classList.add("hidden");

  function show(kind, { onRetry, onFallback, fallbackLabel } = {}) {
    const message = MESSAGES[kind] || MESSAGES.crash;
    icon.textContent = message.icon;
    title.textContent = message.title;
    text.textContent = message.text;
    retryBtn.textContent = onRetry ? "🔁 Thử lại" : "🔄 Tải lại";
    retryBtn.onclick = onRetry ? () => { hide(); onRetry(); } : () => location.reload();
    fallbackBtn.style.display = onFallback ? "" : "none";
    fallbackBtn.textContent = fallbackLabel || "";
    fallbackBtn.onclick = onFallback ? () => { hide(); onFallback(); } : null;
    screen.classList.remove("hidden");
    retryBtn.focus();
  }

  const cameraKind = (err) => CAMERA_KINDS[err?.name] || "camera";

  window.ErrorScreen = { show, hide, cameraKind };
})();
