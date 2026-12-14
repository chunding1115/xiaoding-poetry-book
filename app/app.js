(function () {
  "use strict";

  const poems = window.POEMS || [];
  const search = window.XunshiSearch;
  const poemById = new Map(poems.map((poem) => [poem.id, poem]));

  const elements = {
    searchForm: document.querySelector("#searchForm"),
    keywordInput: document.querySelector("#keywordInput"),
    compactHeading: document.querySelector("#compactHeading"),
    resultToolbar: document.querySelector("#resultToolbar"),
    results: document.querySelector("#results"),
    resultKicker: document.querySelector("#resultKicker"),
    resultContext: document.querySelector("#resultContext"),
    matchSummary: document.querySelector("#matchSummary"),
    poemCard: document.querySelector("#poemCard"),
    categoryTag: document.querySelector("#categoryTag"),
    matchTag: document.querySelector("#matchTag"),
    poemTitle: document.querySelector("#poemTitle"),
    poemByline: document.querySelector("#poemByline"),
    poemBody: document.querySelector("#poemBody"),
    saveButton: document.querySelector("#saveButton"),
    nextButton: document.querySelector("#nextButton"),
    resultCounter: document.querySelector("#resultCounter"),
    copyButton: document.querySelector("#copyButton"),
    shareButton: document.querySelector("#shareButton"),
    resultFootnote: document.querySelector("#resultFootnote"),
    libraryCount: document.querySelector("#libraryCount"),
    favoritesButton: document.querySelector("#favoritesButton"),
    favoritesCount: document.querySelector("#favoritesCount"),
    favoritesDialog: document.querySelector("#favoritesDialog"),
    favoritesSummary: document.querySelector("#favoritesSummary"),
    favoritesList: document.querySelector("#favoritesList"),
    favoritesEmpty: document.querySelector("#favoritesEmpty"),
    scriptToggle: document.querySelector("#scriptToggle"),
    installButton: document.querySelector("#installButton"),
    installDialog: document.querySelector("#installDialog"),
    installInstructions: document.querySelector("#installInstructions"),
    dialogInstallButton: document.querySelector("#dialogInstallButton"),
    shareDialog: document.querySelector("#shareDialog"),
    sharePreviewTitle: document.querySelector("#sharePreviewTitle"),
    sharePreviewByline: document.querySelector("#sharePreviewByline"),
    sharePreviewBody: document.querySelector("#sharePreviewBody"),
    sharePreviewKeywords: document.querySelector("#sharePreviewKeywords"),
    shareKeywordToggleLabel: document.querySelector("#shareKeywordToggleLabel"),
    shareKeywordToggle: document.querySelector("#shareKeywordToggle"),
    copyShareText: document.querySelector("#copyShareText"),
    generateShareImage: document.querySelector("#generateShareImage"),
    toast: document.querySelector("#toast")
  };

  const state = {
    candidates: [],
    currentIndex: 0,
    searchResult: null,
    query: "",
    mode: "search",
    script: loadScriptPreference(),
    saved: loadSavedPoems()
  };

  let deferredInstallPrompt = null;
  let toastTimer = null;
  let scriptAnimationTimer = null;
  const traditionalConverter = window.OpenCC
    ? window.OpenCC.Converter({ from: "cn", to: "tw" })
    : null;

  function loadScriptPreference() {
    try {
      return localStorage.getItem("xiaoding:script") === "traditional"
        ? "traditional"
        : "simplified";
    } catch (error) {
      return "simplified";
    }
  }

  function convertPoemText(text) {
    if (state.script === "traditional" && traditionalConverter) {
      return traditionalConverter(text);
    }
    return text;
  }

  function updateScriptToggle(animate) {
    const traditional = state.script === "traditional";
    document.body.classList.toggle("is-traditional-script", traditional);
    elements.scriptToggle.classList.toggle("is-traditional", traditional);
    elements.scriptToggle.setAttribute("aria-checked", String(traditional));
    elements.scriptToggle.setAttribute(
      "aria-label",
      traditional
        ? "当前诗词原文为繁体中文，点击切换为简体中文"
        : "当前诗词原文为简体中文，点击切换为繁体中文"
    );

    if (animate) {
      window.clearTimeout(scriptAnimationTimer);
      elements.scriptToggle.classList.remove("is-animating");
      void elements.scriptToggle.offsetWidth;
      elements.scriptToggle.classList.add("is-animating");
      scriptAnimationTimer = window.setTimeout(() => {
        elements.scriptToggle.classList.remove("is-animating");
      }, 460);
    }
  }

  function toggleScript() {
    if (!traditionalConverter) {
      showToast("简繁转换组件未加载，请重新打开应用。");
      return;
    }
    state.script =
      state.script === "traditional" ? "simplified" : "traditional";
    try {
      localStorage.setItem("xiaoding:script", state.script);
    } catch (error) {
      // The preference can remain in memory if storage is unavailable.
    }
    updateScriptToggle(true);
    if (state.candidates.length) renderPoem({ animate: false });
    showToast(
      state.script === "traditional"
        ? "诗词原文已切换为繁体中文"
        : "诗词原文已切换为简体中文"
    );
  }

  function loadSavedPoems() {
    try {
      const saved = JSON.parse(localStorage.getItem("xunshi:saved") || "[]");
      return new Set(Array.isArray(saved) ? saved : []);
    } catch (error) {
      return new Set();
    }
  }

  function persistSavedPoems() {
    try {
      localStorage.setItem("xunshi:saved", JSON.stringify([...state.saved]));
    } catch (error) {
      // Saving is a convenience; the reader still works when storage is blocked.
    }
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function shuffledPoems(seed) {
    return poems
      .map((poem, index) => ({
        poem,
        rank: hashString(seed + "|" + poem.id + "|" + index),
        matchedLabels: []
      }))
      .sort((a, b) => a.rank - b.rank);
  }

  function favoritePoems() {
    return [...state.saved]
      .reverse()
      .map((id) => poemById.get(id))
      .filter(Boolean);
  }

  function updateFavoritesCount() {
    const count = favoritePoems().length;
    elements.favoritesCount.textContent = count > 99 ? "99+" : String(count);
    elements.favoritesCount.classList.toggle("is-zero", count === 0);
    elements.favoritesButton.setAttribute(
      "aria-label",
      count > 0 ? `我的收藏，共 ${count} 首` : "我的收藏"
    );
  }

  function renderFavoritesList() {
    const favorites = favoritePoems();
    elements.favoritesList.replaceChildren();
    elements.favoritesSummary.textContent =
      favorites.length > 0 ? `共 ${favorites.length} 首，最近收藏的排在前面。` : "";
    elements.favoritesEmpty.hidden = favorites.length > 0;
    elements.favoritesList.hidden = favorites.length === 0;

    favorites.forEach((poem) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "favorite-item";
      button.setAttribute("aria-label", `阅读收藏：${poem.title}`);

      const title = document.createElement("span");
      title.className = "favorite-item-title";
      title.textContent = poem.title;

      const meta = document.createElement("span");
      meta.className = "favorite-item-meta";
      meta.textContent = `${poem.author} · ${categoryText(poem)}`;

      const mark = document.createElement("span");
      mark.className = "favorite-item-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "◆";

      button.append(title, meta, mark);
      button.addEventListener("click", () => {
        elements.favoritesDialog.close();
        showSavedPoem(poem.id);
      });
      elements.favoritesList.appendChild(button);
    });
  }

  function openFavoritesDialog() {
    renderFavoritesList();
    if (typeof elements.favoritesDialog.showModal === "function") {
      elements.favoritesDialog.showModal();
    }
  }

  function showSavedPoem(poemId) {
    const favorites = favoritePoems();
    if (!favorites.length) return;
    const index = Math.max(0, favorites.findIndex((poem) => poem.id === poemId));
    state.mode = "saved";
    state.query = "";
    state.searchResult = null;
    state.candidates = favorites.map((poem) => ({
      poem,
      matchedLabels: [],
      directMatchedCount: 0
    }));
    state.currentIndex = index;
    elements.keywordInput.value = "";
    elements.results.hidden = false;
    elements.compactHeading.hidden = false;
    elements.resultToolbar.hidden = false;
    document.body.classList.add("has-results");
    renderPoem({ animate: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function categoryText(poem) {
    if (poem.category === "外国") {
      return `外国 · ${poem.country}`;
    }
    if (poem.category === "现代") {
      const period = poem.era === "当代" ? "当代" : "现代";
      return `${period} · ${poem.kind || "新诗"}`;
    }
    return `${poem.era} · ${poem.kind || poem.category}`;
  }

  function bylineText(poem) {
    const pieces = [poem.author];
    if (poem.category === "外国" && poem.era) pieces.push(poem.era);
    if (poem.translator) pieces.push(poem.translator);
    return pieces.join(" · ");
  }

  function setResultMeta(entry) {
    const poem = entry.poem;
    if (state.mode === "saved") {
      elements.resultKicker.textContent = "收藏诗页";
      elements.resultContext.textContent = "这是你留在摘诗本里的一页。";
      elements.matchSummary.textContent = `${state.currentIndex + 1} / ${state.candidates.length} 首收藏`;
      elements.matchTag.hidden = true;
      elements.matchTag.textContent = "";
      elements.resultFootnote.textContent = "收藏内容保存在你的设备上。";
      return;
    }

    const result = state.searchResult;
    const conceptCount = result ? result.concepts.length : 0;
    const matchedCount = entry.matchedLabels.length;
    const allMatched = result && result.hasDirectMatch && matchedCount === conceptCount;

    if (result && result.hasDirectMatch) {
      elements.resultKicker.textContent = "为你摘到";
      elements.resultContext.textContent = `“${result.concepts.map((item) => item.label).join(" · ")}”在诗句里相认。`;
      elements.matchSummary.textContent = allMatched
        ? `全部命中 · ${conceptCount} 个关键词`
        : `命中 ${matchedCount} / ${conceptCount} 个关键词`;
    } else {
      elements.resultKicker.textContent = "忽然遇见";
      elements.resultContext.textContent = "没有找到直接呼应，先把这一首送给你。";
      elements.matchSummary.textContent = "换个更具体的词，也许更合适";
    }

    elements.matchTag.hidden = matchedCount === 0;
    const matchMode =
      entry.directMatchedCount < matchedCount ? "联想命中" : "关键词命中";
    elements.matchTag.textContent = matchedCount
      ? `${matchMode} · ${entry.matchedLabels.join("、")}`
      : "";

    if (poem.category === "外国" && poem.translator) {
      elements.resultFootnote.textContent = "外国诗为中文意译；搜索完全在你的设备上完成。";
    } else {
      elements.resultFootnote.textContent = "每一次搜索，都只在你的设备上完成。";
    }
  }

  function renderPoem(options) {
    const settings = options || {};
    const entry = state.candidates[state.currentIndex];
    if (!entry) return;

    const poem = entry.poem;

    if (settings.animate) {
      elements.poemCard.classList.remove("is-changing");
      void elements.poemCard.offsetWidth;
      elements.poemCard.classList.add("is-changing");
    }

    elements.categoryTag.textContent = categoryText(poem);
    elements.poemTitle.textContent = poem.title;
    elements.poemByline.textContent = bylineText(poem);
    elements.poemBody.className = "poem-body" + (poem.category === "古典" ? " is-classical" : "");
    elements.poemBody.replaceChildren();

    poem.body.forEach((line) => {
      if (!line.trim()) {
        const gap = document.createElement("span");
        gap.className = "stanza-gap";
        gap.setAttribute("aria-hidden", "true");
        elements.poemBody.appendChild(gap);
        return;
      }

      const lineElement = document.createElement("span");
      lineElement.className = "poem-line";
      lineElement.textContent = convertPoemText(line);
      elements.poemBody.appendChild(lineElement);
    });

    const saved = state.saved.has(poem.id);
    elements.saveButton.classList.toggle("is-saved", saved);
    elements.saveButton.setAttribute("aria-pressed", String(saved));
    elements.saveButton.setAttribute("aria-label", saved ? "取消收藏" : "收藏这首诗");
    elements.saveButton.title = saved ? "取消收藏" : "收藏";

    const position = String(state.currentIndex + 1).padStart(2, "0");
    const total = String(state.candidates.length).padStart(2, "0");
    elements.resultCounter.textContent = `${position} / ${total}`;

    setResultMeta(entry);
    document.title =
      state.mode === "saved"
        ? `${poem.title} · 收藏 · 小鼎的摘诗本`
        : state.query
          ? `${state.query} · 小鼎的摘诗本`
          : "小鼎的摘诗本";
  }

  function runSearch(rawQuery, options) {
    const settings = options || {};
    const query = String(rawQuery || "").trim();
    if (!query) {
      showToast("先写下几个词，再让诗句来回应你。");
      elements.keywordInput.focus();
      return;
    }

    const result = search.rankPoems(poems, query);
    state.mode = "search";
    state.query = query;
    state.searchResult = result;
    state.candidates = result.candidates;
    state.currentIndex = 0;

    if (!state.candidates.length) {
      state.candidates = shuffledPoems(query).slice(0, 16);
      state.searchResult.hasDirectMatch = false;
    }

    elements.results.hidden = false;
    elements.compactHeading.hidden = false;
    elements.resultToolbar.hidden = false;
    document.body.classList.add("has-results");
    renderPoem({ animate: true });

    if (settings.updateUrl !== false) {
      const url = new URL(window.location.href);
      url.searchParams.set("q", query);
      window.history.replaceState({}, "", url);
    }

    if (settings.scroll !== false) {
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 90);
    }
  }

  function showNextPoem() {
    if (!state.candidates.length) return;

    if (state.candidates.length === 1) {
      showToast("这个关键词暂时只遇见这一首诗。");
      return;
    }

    state.currentIndex = (state.currentIndex + 1) % state.candidates.length;
    renderPoem({ animate: true });

    if (state.currentIndex === 0) {
      showToast("又从最相合的一首读起。");
    }
  }

  function poemAsText() {
    const entry = state.candidates[state.currentIndex];
    if (!entry) return "";
    const poem = entry.poem;
    const body = poem.body
      .filter((line) => line.trim())
      .map(convertPoemText)
      .join("\n");
    return `${poem.title}\n${poem.author}${poem.translator ? "（" + poem.translator + "）" : ""}\n\n${body}\n\n—— 小鼎的摘诗本`;
  }

  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    showToast(successMessage || "已复制");
  }

  function toggleSaved() {
    const entry = state.candidates[state.currentIndex];
    if (!entry) return;
    const id = entry.poem.id;
    let removed = false;

    if (state.saved.has(id)) {
      state.saved.delete(id);
      removed = true;
      showToast("已取消收藏");
    } else {
      state.saved.add(id);
      showToast("已收藏，下次还会在这里");
    }

    persistSavedPoems();
    updateFavoritesCount();
    renderFavoritesList();

    if (state.mode === "saved" && removed) {
      const remaining = favoritePoems();
      if (!remaining.length) {
        state.mode = "search";
        state.query = "";
        state.candidates = [];
        elements.results.hidden = true;
        elements.compactHeading.hidden = true;
        elements.resultToolbar.hidden = true;
        document.body.classList.remove("has-results");
        elements.keywordInput.focus();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      state.candidates = remaining.map((poem) => ({
        poem,
        matchedLabels: [],
        directMatchedCount: 0
      }));
      state.currentIndex = Math.min(state.currentIndex, remaining.length - 1);
    }

    renderPoem({ animate: false });
  }

  function currentShareKeywords() {
    return state.query
      .replace(/[，,、；;。！!？?]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 6);
  }

  function updateSharePreview() {
    const entry = state.candidates[state.currentIndex];
    if (!entry) return;
    const keywords = currentShareKeywords();
    const includeKeywords = elements.shareKeywordToggle.checked && keywords.length > 0;
    elements.sharePreviewTitle.textContent = entry.poem.title;
    elements.sharePreviewByline.textContent = bylineText(entry.poem);
    elements.sharePreviewBody.textContent = entry.poem.body
      .filter((line) => line.trim())
      .map(convertPoemText)
      .join("\n");
    elements.sharePreviewKeywords.hidden = !includeKeywords;
    elements.sharePreviewKeywords.textContent = includeKeywords
      ? `关键词 · ${keywords.join(" · ")}`
      : "";
    elements.shareKeywordToggleLabel.hidden = keywords.length === 0;
  }

  function openShareDialog() {
    const entry = state.candidates[state.currentIndex];
    if (!entry) return;
    elements.shareKeywordToggle.checked = false;
    updateSharePreview();
    if (typeof elements.shareDialog.showModal === "function") {
      elements.shareDialog.showModal();
    }
  }

  function wrapCanvasLine(context, text, maxWidth) {
    if (!text) return [""];
    const lines = [];
    let current = "";
    for (const character of Array.from(text)) {
      const candidate = current + character;
      if (current && context.measureText(candidate).width > maxWidth) {
        lines.push(current);
        current = character;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function roundedRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  async function createShareImageBlob() {
    const entry = state.candidates[state.currentIndex];
    if (!entry) throw new Error("No poem selected");

    const fontFamily =
      state.script === "traditional"
        ? '"Noto Serif TC", "Songti TC", serif'
        : '"Noto Serif SC", "Songti SC", serif';
    const poemText = entry.poem.body.map(convertPoemText).join("\n");
    try {
      await document.fonts.load(`44px ${fontFamily}`, poemText);
      await document.fonts.ready;
    } catch (error) {
      // A system serif fallback remains available if a font subset is missing.
    }

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    const context = canvas.getContext("2d");
    const horizontalPadding = 112;
    const contentWidth = canvas.width - horizontalPadding * 2;
    const bodyFontSize = 43;
    const bodyLineHeight = 76;
    const titleFontSize = 62;

    context.font = `400 ${bodyFontSize}px ${fontFamily}`;
    const bodyLines = [];
    entry.poem.body.forEach((line) => {
      const text = convertPoemText(line);
      bodyLines.push(...wrapCanvasLine(context, text, contentWidth));
    });

    context.font = `600 ${titleFontSize}px ${fontFamily}`;
    const titleLines = wrapCanvasLine(context, entry.poem.title, contentWidth - 40);
    const keywords = currentShareKeywords();
    const includeKeywords =
      elements.shareKeywordToggle.checked && keywords.length > 0;
    const keywordsText = includeKeywords ? `关键词 · ${keywords.join(" · ")}` : "";
    context.font = `400 27px ${fontFamily}`;
    const keywordLines = includeKeywords
      ? wrapCanvasLine(context, keywordsText, contentWidth)
      : [];

    const titleStartY = 252;
    const titleBlockHeight = titleLines.length * 78;
    const bylineY = titleStartY + titleBlockHeight;
    const dividerY = bylineY + 36;
    const headerHeight = dividerY + 38;
    const bodyHeight = bodyLines.length * bodyLineHeight;
    const keywordHeight = includeKeywords ? keywordLines.length * 44 + 64 : 0;
    const footerHeight = 170;
    canvas.height = headerHeight + bodyHeight + keywordHeight + footerHeight;

    const background = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    background.addColorStop(0, "#f8f1e2");
    background.addColorStop(1, "#eee0c8");
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);

    const glow = context.createRadialGradient(930, 80, 10, 930, 80, 430);
    glow.addColorStop(0, "rgba(190, 145, 82, .18)");
    glow.addColorStop(1, "rgba(190, 145, 82, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, canvas.width, 620);

    const logo = new Image();
    logo.src = "./icons/icon-512.png";
    await logo.decode();
    context.save();
    roundedRect(context, horizontalPadding, 76, 104, 104, 24);
    context.clip();
    context.drawImage(logo, horizontalPadding, 76, 104, 104);
    context.restore();

    context.fillStyle = "#173a43";
    context.font = `600 30px ${fontFamily}`;
    context.textAlign = "left";
    context.fillText("小鼎的摘诗本", horizontalPadding + 126, 124);
    context.fillStyle = "rgba(31, 52, 49, .55)";
    context.font = `400 21px ${fontFamily}`;
    context.fillText("风翻动这一页，恰好与你相逢", horizontalPadding + 126, 158);

    context.textAlign = "center";
    context.fillStyle = "#1d3432";
    context.font = `600 ${titleFontSize}px ${fontFamily}`;
    titleLines.forEach((line, index) => {
      context.fillText(line, canvas.width / 2, titleStartY + index * 78);
    });

    context.fillStyle = "rgba(42, 61, 56, .62)";
    context.font = `400 25px ${fontFamily}`;
    context.fillText(bylineText(entry.poem), canvas.width / 2, bylineY);

    context.strokeStyle = "rgba(69, 86, 70, .2)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(horizontalPadding, dividerY);
    context.lineTo(canvas.width - horizontalPadding, dividerY);
    context.stroke();

    context.fillStyle = "#253936";
    context.font = `400 ${bodyFontSize}px ${fontFamily}`;
    bodyLines.forEach((line, index) => {
      if (line) {
        context.fillText(line, canvas.width / 2, headerHeight + index * bodyLineHeight);
      }
    });

    const keywordTop = headerHeight + bodyHeight + 34;
    if (includeKeywords) {
      context.strokeStyle = "rgba(183, 96, 67, .32)";
      context.beginPath();
      context.moveTo(horizontalPadding + 90, keywordTop - 18);
      context.lineTo(canvas.width - horizontalPadding - 90, keywordTop - 18);
      context.stroke();
      context.fillStyle = "#a74f39";
      context.font = `400 27px ${fontFamily}`;
      keywordLines.forEach((line, index) => {
        context.fillText(line, canvas.width / 2, keywordTop + 25 + index * 44);
      });
    }

    context.fillStyle = "rgba(31, 58, 61, .5)";
    context.font = `400 20px ${fontFamily}`;
    context.fillText(
      "诗页取自 · 小鼎的摘诗本",
      canvas.width / 2,
      canvas.height - 74
    );
    context.fillStyle = "#b75e43";
    context.beginPath();
    context.arc(canvas.width / 2, canvas.height - 42, 5, 0, Math.PI * 2);
    context.fill();

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("Image generation failed"))),
        "image/png"
      );
    });
  }

  async function generateAndShareImage() {
    elements.generateShareImage.disabled = true;
    elements.generateShareImage.textContent = "正在生成…";
    try {
      const blob = await createShareImageBlob();
      const fileName = `小鼎的摘诗本-${state.candidates[state.currentIndex].poem.title}.png`;
      if (window.XiaodingNative?.shareImage) {
        const reader = new FileReader();
        const base64 = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(String(reader.result).split(",")[1]);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        window.XiaodingNative.shareImage(base64, fileName);
        elements.shareDialog.close();
        return;
      }

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fileName;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("分享图片已生成");
      elements.shareDialog.close();
    } catch (error) {
      if (error && error.name !== "AbortError") {
        showToast("分享图片生成失败，请重试");
      }
    } finally {
      elements.generateShareImage.disabled = false;
      elements.generateShareImage.textContent = "生成分享图片";
    }
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, 2200);
  }

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function installInstructionsHtml() {
    const appleDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isLocalPreview = window.location.protocol === "file:";

    if (isLocalPreview) {
      return [
        '<p class="install-instruction"><span class="install-step">!</span><span>当前是本地预览。将应用放到一个 HTTPS 网站后，就可以从手机浏览器安装到主屏。</span></p>'
      ].join("");
    }

    if (appleDevice) {
      return [
        '<p class="install-instruction"><span class="install-step">1</span><span>用 <strong>Safari</strong> 打开这个页面。</span></p>',
        '<p class="install-instruction"><span class="install-step">2</span><span>点击浏览器底部的 <strong>分享</strong> 按钮。</span></p>',
        '<p class="install-instruction"><span class="install-step">3</span><span>选择 <strong>“添加到主屏幕”</strong>，再点右上角“添加”。</span></p>'
      ].join("");
    }

    return [
      '<p class="install-instruction"><span class="install-step">1</span><span>打开浏览器右上角的 <strong>菜单</strong>。</span></p>',
      '<p class="install-instruction"><span class="install-step">2</span><span>选择 <strong>“安装应用”</strong> 或 <strong>“添加到主屏幕”</strong>。</span></p>',
      '<p class="install-instruction"><span class="install-step">3</span><span>确认安装，小鼎的摘诗本就会出现在手机桌面上。</span></p>'
    ].join("");
  }

  async function requestInstall() {
    if (isStandalone()) {
      showToast("你已经在使用安装版小鼎的摘诗本。");
      return;
    }

    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice.outcome === "accepted") {
        showToast("正在安装小鼎的摘诗本");
        elements.installButton.classList.add("is-hidden");
      }
      deferredInstallPrompt = null;
      elements.dialogInstallButton.hidden = true;
      return;
    }

    elements.installInstructions.innerHTML = installInstructionsHtml();
    elements.dialogInstallButton.hidden = true;
    if (typeof elements.installDialog.showModal === "function") {
      elements.installDialog.showModal();
    } else {
      showToast("请从浏览器菜单选择“安装应用”或“添加到主屏幕”。");
    }
  }

  function bindEvents() {
    elements.searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      runSearch(elements.keywordInput.value);
    });

    document.querySelectorAll("[data-query]").forEach((button) => {
      button.addEventListener("click", () => {
        const query = button.getAttribute("data-query");
        elements.keywordInput.value = query;
        runSearch(query);
      });
    });

    elements.nextButton.addEventListener("click", showNextPoem);
    elements.favoritesButton.addEventListener("click", openFavoritesDialog);
    elements.scriptToggle.addEventListener("click", toggleScript);
    elements.saveButton.addEventListener("click", toggleSaved);
    elements.copyButton.addEventListener("click", () => {
      copyText(poemAsText(), "诗句已复制");
    });
    elements.shareButton.addEventListener("click", openShareDialog);
    elements.copyShareText.addEventListener("click", async () => {
      await copyText(poemAsText(), "诗句文本已复制");
      elements.shareDialog.close();
    });
    elements.shareKeywordToggle.addEventListener("change", updateSharePreview);
    elements.generateShareImage.addEventListener("click", generateAndShareImage);
    elements.installButton.addEventListener("click", requestInstall);
    elements.dialogInstallButton.addEventListener("click", requestInstall);

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "/" &&
        document.activeElement !== elements.keywordInput &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
      ) {
        event.preventDefault();
        elements.keywordInput.focus();
      }
    });
  }

  function setupInstallExperience() {
    if (document.documentElement.classList.contains("native-app")) {
      elements.installButton.classList.add("is-hidden");
      return;
    }

    if (isStandalone()) {
      elements.installButton.classList.add("is-hidden");
    }

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      elements.installButton.classList.remove("is-hidden");
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      elements.installButton.classList.add("is-hidden");
      if (elements.installDialog.open) elements.installDialog.close();
      showToast("小鼎的摘诗本已安装到你的设备");
    });
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (!["https:", "http:"].includes(window.location.protocol)) return;

    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // The app remains usable online if offline caching is unavailable.
      });
    });
  }

  function initialize() {
    elements.libraryCount.textContent = Number(poems.length).toLocaleString("zh-CN");
    if (typeof search.prepareIndex === "function") search.prepareIndex(poems);
    elements.results.hidden = true;
    elements.compactHeading.hidden = true;
    elements.resultToolbar.hidden = true;
    document.body.classList.remove("has-results");
    updateFavoritesCount();
    updateScriptToggle(false);
    bindEvents();
    setupInstallExperience();
    registerServiceWorker();

    const query = new URLSearchParams(window.location.search).get("q");
    if (query) {
      elements.keywordInput.value = query;
      runSearch(query, { scroll: false, updateUrl: false });
    }
  }

  initialize();
})();
