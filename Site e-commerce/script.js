function toggleRead(btn) {
  const moreContent = btn.parentElement.querySelector('.more-content');
  if (moreContent.style.display === "block") {
    moreContent.style.display = "none";
    btn.textContent = "Lire plus";
  } else {
    moreContent.style.display = "block";
    btn.textContent = "Cacher";
  }
}

function toggleSummary(btn) {
  const summaryContent = btn.parentElement.querySelector('.summary-content');
  if (summaryContent.style.display === "block") {
    summaryContent.style.display = "none";
    btn.textContent = "Résumé";
  } else {
    summaryContent.style.display = "block";
    btn.textContent = "Cacher résumé";
  }
}
