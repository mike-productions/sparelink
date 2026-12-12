const reportRows = [...document.querySelectorAll(".report-row")];
const reportSearch = document.querySelector("#report-search");
const globalSearch = document.querySelector("#global-search");
const statusFilter = document.querySelector("#status-filter");
const tableEmpty = document.querySelector("#table-empty");
const visibleCount = document.querySelector("#visible-report-count");
const toast = document.querySelector("#admin-toast");
const reportDialog = document.querySelector("#report-dialog");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function filterReports() {
  const query = reportSearch.value.trim().toLowerCase();
  const status = statusFilter.value;
  let visible = 0;

  reportRows.forEach((row) => {
    const matchesText = row.textContent.toLowerCase().includes(query);
    const matchesStatus = status === "all" || row.dataset.status === status;
    const show = matchesText && matchesStatus;
    row.hidden = !show;
    if (show) visible += 1;
  });

  visibleCount.textContent = String(visible);
  tableEmpty.hidden = visible > 0;
}

reportSearch.addEventListener("input", () => {
  globalSearch.value = reportSearch.value;
  filterReports();
});

globalSearch.addEventListener("input", () => {
  reportSearch.value = globalSearch.value;
  filterReports();
});

statusFilter.addEventListener("change", filterReports);
document.querySelector("#clear-report-filters").addEventListener("click", () => {
  reportSearch.value = "";
  globalSearch.value = "";
  statusFilter.value = "all";
  filterReports();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    globalSearch.focus();
  }
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    const title = link.textContent.trim().replace(/\s+\d+$/, "");
    document.querySelector(".breadcrumb strong").textContent = title;
  });
});

function openReportDetails(button) {
  const row = button.closest("tr");
  const cells = [...row.querySelectorAll("td")];
  const details = [
    ["Report ID", cells[0].querySelector(".report-id").textContent],
    ["Vehicle", cells[1].querySelector("strong").textContent],
    ["Part requested", cells[1].querySelector("small").textContent],
    ["Customer", cells[2].textContent],
    ["Location", cells[3].textContent],
    ["Submitted", cells[4].textContent],
    ["Status", row.dataset.status],
  ];
  const container = document.querySelector("#report-detail-content");
  container.replaceChildren();
  const list = document.createElement("div");
  list.className = "detail-list";
  details.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "detail-item";
    const name = document.createElement("span");
    name.textContent = label;
    const content = document.createElement("strong");
    content.textContent = value;
    item.append(name, content);
    list.append(item);
  });
  container.append(list);
  document.querySelector("#report-dialog-title").textContent = `Report ${button.dataset.report}`;
  reportDialog.showModal();
}

document.querySelectorAll(".view-report").forEach((button) => {
  button.addEventListener("click", () => openReportDetails(button));
});

document.querySelector(".dialog-close").addEventListener("click", () => reportDialog.close());
document.querySelector("#close-report-dialog").addEventListener("click", () => reportDialog.close());

document.querySelectorAll(".seller-state").forEach((button) => {
  button.addEventListener("click", () => {
    const sellerName = button.closest(".seller-item").querySelector(".seller-copy strong").textContent;
    const paused = button.classList.toggle("is-paused");
    button.textContent = paused ? "Paused" : "Active";
    button.setAttribute("aria-label", `${paused ? "Resume" : "Pause"} ${sellerName}`);
    showToast(`${sellerName} marked ${paused ? "paused" : "active"} in this demo.`);
  });
});

document.querySelector("#export-reports").addEventListener("click", () => {
  const rows = reportRows.filter((row) => !row.hidden);
  if (!rows.length) {
    showToast("There are no visible reports to export.");
    return;
  }
  const csvEscape = (value) => `"${value.replaceAll('"', '""')}"`;
  const header = ["Report", "Vehicle", "Part", "Customer", "Location", "Submitted", "Status"];
  const lines = rows.map((row) => {
    const cells = [...row.querySelectorAll("td")];
    return [
      cells[0].querySelector(".report-id").textContent,
      cells[1].querySelector("strong").textContent,
      cells[1].querySelector("small").textContent,
      cells[2].textContent,
      cells[3].textContent,
      cells[4].textContent,
      row.dataset.status,
    ];
  });
  const csv = [header, ...lines].map((line) => line.map(csvEscape).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const download = document.createElement("a");
  download.href = url;
  download.download = "sparelink-breakdown-reports.csv";
  document.body.append(download);
  download.click();
  download.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`${rows.length} demo report${rows.length === 1 ? "" : "s"} exported.`);
});

document.querySelector("#view-all-reports").addEventListener("click", () => {
  showToast("Showing sample reports. Connect the admin API to load all reports.");
});

document.querySelector("#notifications-button").addEventListener("click", () => {
  showToast("You’re all caught up on demo notifications.");
});

document.querySelector("#admin-menu").addEventListener("click", () => {
  showToast("Administrator account menu is a demo control.");
});
