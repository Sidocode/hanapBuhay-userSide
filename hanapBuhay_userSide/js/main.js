document.addEventListener("DOMContentLoaded", function () {
  // ========== SEARCH DROPDOWN ==========
  const searchBtn = document.getElementById("searchBtn");
  const searchDropdown = document.getElementById("searchDropdown");
  const heroSearchWrap = document.getElementById("heroSearchWrap");
  const heroSearchInput = document.getElementById("heroSearchInput");

  if (searchBtn && searchDropdown) {
    searchBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      searchDropdown.classList.toggle("search-open");
    });

    if (heroSearchWrap) {
      heroSearchWrap.addEventListener("click", function (e) {
        e.stopPropagation();
        searchDropdown.classList.add("search-open");
        heroSearchInput.focus();
      });
    }

    searchDropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    document.addEventListener("click", function (e) {
      if (!searchDropdown.contains(e.target) && !searchBtn.contains(e.target)) {
        searchDropdown.classList.remove("search-open");
      }
    });
  }

  // ========== VIEW DETAILS MODAL ==========
  const viewDetailsOverlay = document.getElementById("viewDetailsOverlay");
  const viewDetailsClose = document.getElementById("viewDetailsClose");

  if (viewDetailsOverlay) {
    const viewDetailsBtns = document.querySelectorAll(".view-details-btn");
    viewDetailsBtns.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        viewDetailsOverlay.classList.add("viewdetails-open");
      });
    });

    viewDetailsClose.addEventListener("click", function () {
      viewDetailsOverlay.classList.remove("viewdetails-open");
    });

    viewDetailsOverlay.addEventListener("click", function (e) {
      if (e.target === viewDetailsOverlay) {
        viewDetailsOverlay.classList.remove("viewdetails-open");
      }
    });
  }

  // ========== FILTER DROPDOWN ==========
  const filterBtn = document.getElementById("filterBtn");
  const filterWrap = document.getElementById("filterWrap");

  if (filterBtn && filterWrap) {
    filterBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      filterWrap.classList.toggle("filter-open");
    });

    document.addEventListener("click", function (e) {
      if (!filterWrap.contains(e.target)) {
        filterWrap.classList.remove("filter-open");
      }
    });
  }

  // ========== GIVE REVIEW MODAL ==========
  const reviewOverlay = document.getElementById("reviewOverlay");
  const reviewClose = document.getElementById("reviewClose");

  if (reviewOverlay) {
    const reviewStars = document.querySelectorAll(".review-star");
    const giveReviewBtns = document.querySelectorAll(".give-review-btn");
    const reviewUploadArea = document.getElementById("reviewUploadArea");
    const reviewImageInput = document.getElementById("reviewImageInput");
    const reviewPreviewList = document.getElementById("reviewPreviewList");
    let reviewImages = [];

    giveReviewBtns.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        reviewOverlay.classList.add("review-open");
      });
    });

    reviewClose.addEventListener("click", function () {
      reviewOverlay.classList.remove("review-open");
      reviewImages = [];
      reviewPreviewList.innerHTML = "";
    });

    reviewOverlay.addEventListener("click", function (e) {
      if (e.target === reviewOverlay) {
        reviewOverlay.classList.remove("review-open");
      }
    });

    reviewStars.forEach(function (star) {
      star.addEventListener("click", function () {
        const val = parseInt(star.dataset.value);
        reviewStars.forEach(function (s) {
          s.classList.toggle("active", parseInt(s.dataset.value) <= val);
        });
      });

      star.addEventListener("mouseenter", function () {
        const val = parseInt(star.dataset.value);
        reviewStars.forEach(function (s) {
          s.classList.toggle("hovered", parseInt(s.dataset.value) <= val);
        });
      });

      star.addEventListener("mouseleave", function () {
        reviewStars.forEach(function (s) {
          s.classList.remove("hovered");
        });
      });
    });

    function renderPreviews() {
      reviewPreviewList.innerHTML = "";
      reviewImages.forEach(function (file, index) {
        const reader = new FileReader();
        reader.onload = function (e) {
          const item = document.createElement("div");
          item.className = "review-preview-item";
          const img = document.createElement("img");
          img.src = e.target.result;
          img.alt = file.name;
          const removeBtn = document.createElement("button");
          removeBtn.className = "review-preview-remove";
          removeBtn.textContent = "✕";
          removeBtn.addEventListener("click", function () {
            reviewImages.splice(index, 1);
            renderPreviews();
          });
          item.appendChild(img);
          item.appendChild(removeBtn);
          reviewPreviewList.appendChild(item);
        };
        reader.readAsDataURL(file);
      });
    }

    reviewImageInput.addEventListener("change", function () {
      Array.from(reviewImageInput.files).forEach(function (file) {
        if (reviewImages.length < 5) reviewImages.push(file);
      });
      renderPreviews();
      reviewImageInput.value = "";
    });

    reviewUploadArea.addEventListener("dragover", function (e) {
      e.preventDefault();
      reviewUploadArea.classList.add("dragover");
    });

    reviewUploadArea.addEventListener("dragleave", function () {
      reviewUploadArea.classList.remove("dragover");
    });

    reviewUploadArea.addEventListener("drop", function (e) {
      e.preventDefault();
      reviewUploadArea.classList.remove("dragover");
      Array.from(e.dataTransfer.files)
        .filter(function (f) {
          return f.type.startsWith("image/");
        })
        .forEach(function (file) {
          if (reviewImages.length < 5) reviewImages.push(file);
        });
      renderPreviews();
    });
  }

  // ========== EDIT PROFILE MODAL ==========
  const editprofileOverlay = document.getElementById("editprofileOverlay");
  const editprofileClose = document.getElementById("editprofileClose");
  const editDetailsBtn = document.getElementById("editDetailsBtn");

  if (editDetailsBtn && editprofileOverlay) {
    editDetailsBtn.addEventListener("click", function () {
      editprofileOverlay.classList.add("editprofile-open");
    });

    editprofileClose.addEventListener("click", function () {
      editprofileOverlay.classList.remove("editprofile-open");
    });

    editprofileOverlay.addEventListener("click", function (e) {
      if (e.target === editprofileOverlay) {
        editprofileOverlay.classList.remove("editprofile-open");
      }
    });
  }

  // ========== CHANGE PASSWORD MODAL ==========
  const changepassOverlay = document.getElementById("changepassOverlay");
  const changepassClose = document.getElementById("changepassClose");
  const changepassBtn = document.getElementById("changepassBtn");

  if (changepassBtn && changepassOverlay) {
    changepassBtn.addEventListener("click", function () {
      changepassOverlay.classList.add("changepass-open");
    });

    changepassClose.addEventListener("click", function () {
      changepassOverlay.classList.remove("changepass-open");
    });

    changepassOverlay.addEventListener("click", function (e) {
      if (e.target === changepassOverlay) {
        changepassOverlay.classList.remove("changepass-open");
      }
    });
  }
});

// view profile modal
(function () {
  const modal = document.getElementById("viewProfileModal");
  const closeBtn = document.getElementById("closeProfileModal");

  function openProfileModal() {
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeProfileModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  // Only "View Profile" buttons
  document
    .querySelectorAll('[data-action="view-profile"]')
    .forEach(function (btn) {
      btn.addEventListener("click", openProfileModal);
    });

  closeBtn.addEventListener("click", closeProfileModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeProfileModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open"))
      closeProfileModal();
  });
})();

// View Reviews Modal
(function () {
  const modal = document.getElementById("viewReviewsModal");
  const closeBtn = document.getElementById("closeReviewsModal");

  function open() {
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".services-view-reviews").forEach(function (btn) {
    btn.addEventListener("click", open);
  });

  closeBtn.addEventListener("click", close);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) close();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });
})();
