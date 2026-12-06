
"use strict";

// リアルタイム時計
function updateClock() {
  const now = new Date();

  document.getElementById("clockDisplay").textContent =
    [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map(v => String(v).padStart(2, "0"))
      .join(":");
}

updateClock();
setInterval(updateClock, 1000);

// 年を自動表示
document.getElementById("year").textContent =
  new Date().getFullYear();

// アクセスカウンター（このブラウザ内のみ）
try {
  const key = "harukunWebsiteVisits";
  const count = Number(localStorage.getItem(key) || 0) + 1;

  localStorage.setItem(key, String(count));

  document.getElementById("visitCount").textContent =
    count.toLocaleString("ja-JP");
} catch (error) {
  document.getElementById("visitCount").textContent = "—";
}

// お問い合わせフォーム
document.getElementById("contactForm")
  .addEventListener("submit", async function(event) {
    event.preventDefault();

    const name =
      document.getElementById("contactName").value.trim();

    const message =
      document.getElementById("contactMessage").value.trim();

    const status =
      document.getElementById("formStatus");

    const captchaResponse =
      window.grecaptcha ? grecaptcha.getResponse() : "";

    if (!captchaResponse) {
      status.textContent =
        "「私はロボットではありません」にチェックしてね。";
      return;
    }

    const text =
      "Harukun Website お問い合わせ\n" +
      "お名前: " + name + "\n" +
      "メッセージ:\n" + message;

    try {
      await navigator.clipboard.writeText(text);

      status.textContent =
        "お問い合わせ内容をコピーしたよ！";

      grecaptcha.reset();

    } catch (error) {
      status.textContent =
        "コピーできませんでした。ブラウザの権限を確認してね。";
    }
  });
