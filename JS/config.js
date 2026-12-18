const API_BASE = "https://straticulate-obtusely-ernesto.ngrok-free.dev/";

// Tự động gắn header bỏ qua màn hình cảnh báo ngrok-free.dev (tránh ERR_NGROK_6024 gây lỗi CORS)
(function attachNgrokHeaderInterceptor() {
  if (typeof window === "undefined" || typeof window.fetch !== "function") return;
  const originalFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url ? input.url : "");
    const isNgrokTarget = url.includes("ngrok-free.dev") || url.includes("ngrok.io") || url.startsWith(API_BASE);
    if (!isNgrokTarget) {
      return originalFetch(input, init);
    }

    const headers = new Headers(
      (init && init.headers) || (input instanceof Request ? input.headers : undefined)
    );
    if (!headers.has("ngrok-skip-browser-warning")) {
      headers.set("ngrok-skip-browser-warning", "69420");
    }

    if (input instanceof Request) {
      const nextRequest = new Request(input, { ...init, headers });
      return originalFetch(nextRequest);
    }
    return originalFetch(input, { ...init, headers });
  };
})();

// ma giam gia, payos,fix minus pd