import { $ } from "./utils.js";

export function initInquiry() {
  $("inquiryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!$("inquiryForm").reportValidity()) return;
    const name = $("person").value.trim(),
      org = $("organization").value.trim(),
      interest = $("interest").value,
      msg = $("message").value.trim();
    $("result").textContent = `Subject: Inquiry about ${interest}

Dear ThinkStill Team,

My name is ${name}${org ? " from " + org : ""}. I would like to inquire about ${interest}.

${msg}

Thank you.

${name}${org ? "\n" + org : ""}`;
    $("output").classList.remove("hidden");
    $("copyStatus").textContent =
      "Your inquiry has been prepared on this device. It has not been sent.";
  });
  async function copyInquiry() {
    const text = $("result").textContent;
    try {
      await navigator.clipboard.writeText(text);
      $("copy").textContent = "Copied ✓";
      $("copyStatus").textContent = "Inquiry copied to clipboard.";
    } catch {
      $("copyStatus").textContent =
        "Clipboard access is unavailable. Select the inquiry text above and copy it manually.";
    }
  }
  function downloadInquiry() {
    const blob = new Blob([$("result").textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thinkstill-inquiry.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    $("copyStatus").textContent = "Your inquiry text file has been downloaded.";
  }
  window.copyInquiry = copyInquiry;
  window.downloadInquiry = downloadInquiry;
  document.querySelectorAll("dialog").forEach((dialog) =>
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          dialog.close();
      }
    }),
  );

  // Arriving from a technology page: open the inquiry form with that technology selected.
  const want = new URLSearchParams(location.search).get("inquire");
  if (want) {
    const option = [...$("interest").options].find((o) => o.value === want);
    if (option) $("interest").value = want;
    $("inquiry").showModal();
    history.replaceState(null, "", location.pathname + location.hash);
  }
}
