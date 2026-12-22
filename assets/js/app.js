// Solis Bloom — Understated Editorial Interactivity (Zero emojis, clean DOM rendering)

(function () {
  const data = window.SOLIS_DATA;

  // ---------- Toast ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || "Đã sao chép lời chúc."),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "Đã sao chép lời chúc.");
    } catch (_) {
      showToast("Hãy bôi đen để sao chép đoạn chữ.");
    }
    document.body.removeChild(ta);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (text) copyText(text, "Đã sao chép lời chúc vào bộ nhớ tạm.");
  });

  // ---------- Mobile Menu ----------
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  if (!data) return;

  // ---------- Section 01: 12 Birth Flowers Monograph ----------
  const monthLedger = document.getElementById("monthLedger");
  const birthSpread = document.getElementById("birthSpread");

  function renderBirthFlower(monthNum) {
    if (!birthSpread) return;
    const f = data.birthFlowers.find((item) => item.month === monthNum) || data.birthFlowers[0];

    document.querySelectorAll(".month-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.month) === f.month);
    });

    const keywordsText = f.keywords.join("  ·  ");
    const safeWish = f.wish.replace(/"/g, "&quot;");

    birthSpread.innerHTML = `
      <div class="birth-plate">
        <div>
          <div class="birth-roman">${f.roman}</div>
          <div class="birth-plate-kicker">Hoa đại diện · Tháng ${String(f.month).padStart(2, "0")}</div>
        </div>
        <div>
          <h3>${f.name}</h3>
          <p class="birth-latin">${f.english} — ${f.latin}</p>
        </div>
        <div class="birth-trait">
          <strong style="color:#FBF9F5;font-weight:500;">Khí chất tháng ${f.month}:</strong> ${f.trait}
        </div>
      </div>
      <div class="birth-body">
        <div class="meta-keywords">${keywordsText}</div>
        <div class="editorial-block">
          <h4>Nguồn gốc & Ngôn ngữ loài hoa</h4>
          <p>${f.story}</p>
        </div>
        <div class="wish-plate">
          <h4 style="font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-muted);margin:0 0 8px;">Lời chúc gợi ý</h4>
          <blockquote>“${f.wish}”</blockquote>
          <button type="button" class="text-action-btn" data-copy="${safeWish}">Sao chép lời chúc</button>
        </div>
      </div>
    `;
  }

  if (monthLedger && birthSpread) {
    monthLedger.innerHTML = data.birthFlowers
      .map(
        (f) =>
          `<button type="button" class="month-btn" data-month="${f.month}">Th.${String(f.month).padStart(2, "0")}</button>`
      )
      .join("");

    monthLedger.addEventListener("click", (e) => {
      const btn = e.target.closest(".month-btn");
      if (!btn) return;
      renderBirthFlower(Number(btn.dataset.month));
    });

    const defaultMonth = new Date().getMonth() + 1;
    renderBirthFlower(defaultMonth >= 1 && defaultMonth <= 12 ? defaultMonth : 12);
  }

  // ---------- Section 02: Consultation Sheet ----------
  const recipientList = document.getElementById("recipientList");
  const emotionList = document.getElementById("emotionList");
  const prescriptionList = document.getElementById("prescriptionList");

  let selectedRecipient = "nguoi-yeu";
  let selectedEmotion = "to-tinh";

  function renderPrescriptions() {
    if (!prescriptionList) return;
    const bundle =
      data.emotionRecommendations.find(
        (b) => b.emotions.includes(selectedEmotion) && b.recipients.includes(selectedRecipient)
      ) ||
      data.emotionRecommendations.find((b) => b.emotions.includes(selectedEmotion)) ||
      data.emotionRecommendations[0];

    prescriptionList.innerHTML = bundle.flowers
      .map((fl, idx) => {
        const safeNote = fl.note.replace(/"/g, "&quot;");
        return `
          <article class="prescription-item">
            <div>
              <span class="presc-label">0${idx + 1} · ${fl.badge}</span>
              <h3>${fl.name}</h3>
              <p class="presc-en">${fl.english}</p>
              <p class="presc-reason">${fl.reason}</p>
            </div>
            <div class="presc-card-box">
              <div>
                <span class="presc-label" style="color:var(--ink-muted);">Gợi ý viết thiệp</span>
                <blockquote>“${fl.note}”</blockquote>
              </div>
              <div>
                <button type="button" class="text-action-btn" data-copy="${safeNote}">Sao chép lời thiệp</button>
              </div>
              <div class="presc-tip">${fl.warning}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  if (recipientList && emotionList && prescriptionList) {
    recipientList.addEventListener("click", (e) => {
      const btn = e.target.closest(".option-row");
      if (!btn) return;
      selectedRecipient = btn.dataset.value;
      recipientList.querySelectorAll(".option-row").forEach((b) => b.classList.toggle("active", b === btn));
      renderPrescriptions();
    });

    emotionList.addEventListener("click", (e) => {
      const btn = e.target.closest(".option-row");
      if (!btn) return;
      selectedEmotion = btn.dataset.value;
      emotionList.querySelectorAll(".option-row").forEach((b) => b.classList.toggle("active", b === btn));
      renderPrescriptions();
    });

    renderPrescriptions();
  }

  // ---------- Section 03: Editorial Print Index & Quick Preview ----------
  const indexTable = document.getElementById("indexTable");
  const pillarFilter = document.getElementById("pillarFilter");
  const archiveSearch = document.getElementById("archiveSearch");
  const modalBackdrop = document.getElementById("previewModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalNote = document.getElementById("modalNote");
  const modalClose = document.getElementById("modalClose");

  let activePillar = "all";
  let searchQuery = "";

  function openModal(item) {
    if (!modalBackdrop) return;
    modalTag.textContent = `${item.code} · ${item.pillarLabel}`;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.excerpt;
    modalNote.textContent = item.previewNote || "Đang được biên tập cho Solis Bloom.";
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove("open");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  function renderIndex() {
    if (!indexTable) return;
    const q = searchQuery.trim().toLowerCase();
    const list = data.archive.filter((item) => {
      const matchPillar = activePillar === "all" || item.pillar === activePillar;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q);
      return matchPillar && matchQuery;
    });

    if (!list.length) {
      indexTable.innerHTML = `<p style="padding:28px 0;color:var(--ink-muted);">Chưa tìm thấy mục lưu trữ phù hợp với “${searchQuery}”.</p>`;
      return;
    }

    indexTable.innerHTML = list
      .map((item) => {
        const action =
          item.status === "live"
            ? `<a class="text-action-btn" href="${item.url}">Đọc bài viết →</a>`
            : `<button type="button" class="text-action-btn" data-preview="${item.code}">Tóm tắt →</button>`;

        return `
          <article class="index-row">
            <div class="index-code">${item.code}</div>
            <div class="index-pillar">${item.pillarLabel}</div>
            <div class="index-main">
              <h4>${item.title}</h4>
              <p>${item.excerpt}</p>
            </div>
            <div class="index-action">${action}</div>
          </article>
        `;
      })
      .join("");
  }

  if (indexTable && pillarFilter) {
    pillarFilter.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      activePillar = btn.dataset.pillar;
      pillarFilter.querySelectorAll(".filter-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderIndex();
    });

    if (archiveSearch) {
      archiveSearch.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderIndex();
      });
    }

    indexTable.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preview]");
      if (!btn) return;
      const item = data.archive.find((a) => a.code === btn.dataset.preview);
      if (item) openModal(item);
    });

    renderIndex();
  }
})();
