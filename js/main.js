document.addEventListener("DOMContentLoaded", function () {
  // 1. Đánh dấu tab đang hoạt động dựa trên trang hiện tại
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(function (link) {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });

  // 2. Xử lý đóng/mở Profile 5 thành viên ở trang about.html
  const miniCards = document.querySelectorAll(".member-mini-card");
  const expandWrapper = document.getElementById("profile-expand-wrapper");
  const detailPanels = document.querySelectorAll(".profile-detail-card");

  if (!miniCards.length || !expandWrapper) return;

  let activeId = null;

  // Tự động đồng bộ Tên và Avatar từ phần code Profile của từng người lên thẻ hàng ngang phía trên
  detailPanels.forEach(function (panel) {
    const id = panel.getAttribute("data-panel");
    const miniCard = document.querySelector(`.member-mini-card[data-member="${id}"]`);
    if (!miniCard) return;

    const panelName = panel.querySelector(".profile-name");
    const panelAvatar = panel.querySelector(".profile-large-avatar");
    const miniName = miniCard.querySelector(".member-mini-name");
    const miniAvatar = miniCard.querySelector(".member-avatar");

    if (panelName && miniName) {
      miniName.textContent = panelName.textContent.trim();
    }
    if (panelAvatar && miniAvatar) {
      miniAvatar.src = panelAvatar.getAttribute("src");
      miniAvatar.alt = panelAvatar.getAttribute("alt") || miniName.textContent;
    }
  });

  // Bấm vào thẻ thành viên để mở rộng hoặc thu gọn profile bên dưới
  function toggleMemberProfile(id) {
    if (activeId === id) {
      activeId = null;
      expandWrapper.classList.remove("open");
      miniCards.forEach(function (card) {
        card.classList.remove("active");
        const hint = card.querySelector(".member-click-hint");
        if (hint) hint.textContent = "Xem profile ▼";
      });
      return;
    }

    activeId = id;

    miniCards.forEach(function (card) {
      const isSelected = card.getAttribute("data-member") === id;
      card.classList.toggle("active", isSelected);
      const hint = card.querySelector(".member-click-hint");
      if (hint) hint.textContent = isSelected ? "Thu gọn ▲" : "Xem profile ▼";
    });

    detailPanels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== id;
    });

    expandWrapper.classList.add("open");

    setTimeout(function () {
      expandWrapper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 150);
  }

  miniCards.forEach(function (card) {
    const id = card.getAttribute("data-member");

    card.addEventListener("click", function () {
      toggleMemberProfile(id);
    });

    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleMemberProfile(id);
      }
    });
  });
});

// 3. Xử lý gửi form ở trang Liên hệ (contact.html)
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-feedback");

  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const senderName = document.getElementById("contact-name").value.trim();
      const messageContent = document.getElementById("contact-content").value.trim();

      if (!senderName || !messageContent) return;

      contactFeedback.textContent = `✓ Cảm ơn ${senderName}! Nhóm We-novar-notha đã nhận được nội dung của bạn.`;
      contactFeedback.classList.add("show");
      contactForm.reset();
    });
  }