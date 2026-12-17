<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CampusLab - Workshop Management</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="style.css" rel="stylesheet">
</head>
<body>
    <header class="site-header">
        <a class="brand" href="index.html" aria-label="CampusLab home">
            <span class="brand-mark" aria-hidden="true">C</span>
            <span class="brand-name">CAMPUSLAB</span>
        </a>
    </header>

    <div class="container page-container">
        <div class="row g-4">
            <aside class="col-lg-3">
                <nav class="sidebar-card" aria-label="Sections">
                    <button type="button" class="sidebar-link active" data-view="workshops" aria-current="page">Workshops</button>
                    <button type="button" class="sidebar-link" data-view="contests">Contests</button>
                </nav>
            </aside>

            <main class="col-lg-9">
                <section id="workshops-view" aria-labelledby="workshops-heading">
                    <h1 id="workshops-heading" class="page-title">Workshop Management</h1>
                    <p class="page-subtitle">Organize and manage learning workshops.</p>

                    <section class="panel-card" aria-labelledby="form-heading">
                        <h2 id="form-heading" class="panel-title">Add New Workshop</h2>
                        <form id="workshop-form" novalidate>
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label for="workshop-title" class="form-label">Workshop Title *</label>
                                    <input type="text" class="form-control" id="workshop-title" placeholder="e.g. React Basics" aria-describedby="workshop-title-error">
                                    <div class="field-error" id="workshop-title-error" role="alert"></div>
                                </div>
                                <div class="col-md-6">
                                    <label for="workshop-instructor" class="form-label">Instructor *</label>
                                    <input type="text" class="form-control" id="workshop-instructor" placeholder="e.g. Alex Nguyen" aria-describedby="workshop-instructor-error">
                                    <div class="field-error" id="workshop-instructor-error" role="alert"></div>
                                </div>
                                <div class="col-md-6">
                                    <label for="workshop-fee" class="form-label">Fee (USD) *</label>
                                    <input type="number" class="form-control" id="workshop-fee" placeholder="e.g. 25" min="0" step="any" aria-describedby="workshop-fee-error">
                                    <div class="field-error" id="workshop-fee-error" role="alert"></div>
                                </div>
                                <div class="col-md-6">
                                    <label for="workshop-category" class="form-label">Category *</label>
                                    <select class="form-select" id="workshop-category" aria-describedby="workshop-category-error">
                                        <option value="">Select a category</option>
                                        <option value="Front-end">Front-end</option>
                                        <option value="Design">Design</option>
                                        <option value="Data">Data</option>
                                    </select>
                                    <div class="field-error" id="workshop-category-error" role="alert"></div>
                                </div>
                                <div class="col-md-6">
                                    <label for="workshop-datetime" class="form-label">Date and Time *</label>
                                    <input type="datetime-local" class="form-control" id="workshop-datetime" aria-describedby="workshop-datetime-error">
                                    <div class="field-error" id="workshop-datetime-error" role="alert"></div>
                                </div>
                                <div class="col-md-6">
                                    <label for="workshop-location" class="form-label">Location *</label>
                                    <input type="text" class="form-control" id="workshop-location" placeholder="e.g. Room A101" aria-describedby="workshop-location-error">
                                    <div class="field-error" id="workshop-location-error" role="alert"></div>
                                </div>
                                <div class="col-12">
                                    <label for="workshop-poster" class="form-label">Poster URL *</label>
                                    <input type="url" class="form-control" id="workshop-poster" placeholder="e.g. https://example.com/image.jpg" aria-describedby="workshop-poster-error">
                                    <div class="field-error" id="workshop-poster-error" role="alert"></div>
                                </div>
                            </div>
                            <div class="form-actions">
                                <button type="submit" class="btn btn-primary-custom">Add Workshop</button>
                            </div>
                        </form>
                    </section>

                    <section class="explore-section" aria-labelledby="explore-heading">
                        <div class="explore-header">
                            <div>
                                <h2 id="explore-heading" class="panel-title">Explore Workshops</h2>
                                <p class="explore-subtitle">Discover a program that matches your interests.</p>
                            </div>
                            <div class="filter-group">
                                <label for="filter-category" class="filter-label">Category</label>
                                <select class="form-select filter-select" id="filter-category">
                                    <option value="">All Categories</option>
                                    <option value="Front-end">Front-end</option>
                                    <option value="Design">Design</option>
                                    <option value="Data">Data</option>
                                </select>
                                <button type="button" class="btn btn-primary-custom" id="filter-button">Filter</button>
                            </div>
                        </div>
                        <div class="row g-4" id="workshop-list" aria-live="polite"></div>
                        <p class="empty-message d-none" id="workshop-empty">No workshops found in this category.</p>
                    </section>
                </section>

                <section id="contests-view" class="d-none" aria-labelledby="contests-heading">
                    <h1 id="contests-heading" class="page-title">Contest Management</h1>
                    <p class="page-subtitle">Organize and manage campus contests.</p>
                    <div class="panel-card">
                        <p class="empty-message">No contests available yet.</p>
                    </div>
                </section>
            </main>
        </div>
    </div>

    <footer class="site-footer">
        <p>&copy; 2026 CampusLab. Workshop Manager.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>

:root {
    --navy: #1a3653;
    --teal: #0e868c;
    --teal-dark: #0a6d72;
    --page-bg: #f1f5fc;
    --surface: #ffffff;
    --soft-bg: #f0f4fa;
    --text-main: #1a3653;
    --text-muted: #5c6b7a;
    --danger: #d9342b;
    --border: #cfd6df;
}

body {
    background-color: var(--page-bg);
    color: var(--text-main);
    font-family: "Inter", "Roboto", "Segoe UI", Arial, sans-serif;
}

.site-header {
    background-color: var(--navy);
    display: flex;
    justify-content: center;
    padding: 20px 16px;
}

.brand {
    align-items: center;
    display: inline-flex;
    gap: 18px;
    text-decoration: none;
}

.brand-mark {
    align-items: center;
    background-color: var(--teal);
    border-radius: 10px;
    color: var(--surface);
    display: inline-flex;
    font-size: 22px;
    font-weight: 800;
    height: 44px;
    justify-content: center;
    width: 44px;
}

.brand-name {
    color: var(--surface);
    font-size: 24px;
    font-weight: 900;
    letter-spacing: 1px;
}

.page-container {
    max-width: 1400px;
    padding-bottom: 32px;
    padding-top: 52px;
}

.sidebar-card {
    background-color: var(--surface);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    height: 100%;
    padding: 34px 22px;
}

.sidebar-link {
    background-color: transparent;
    border: 0;
    border-radius: 10px;
    color: var(--text-main);
    font-size: 17px;
    font-weight: 700;
    padding: 15px 13px;
    text-align: left;
}

.sidebar-link:hover {
    background-color: var(--soft-bg);
}

.sidebar-link.active {
    background-color: var(--soft-bg);
    color: var(--teal);
}

.page-title {
    font-size: 34px;
    font-weight: 400;
    margin-bottom: 10px;
}

.page-subtitle {
    color: var(--text-muted);
    font-size: 17px;
    margin-bottom: 26px;
}

.panel-card {
    background-color: var(--surface);
    border-radius: 20px;
    padding: 26px;
}

.panel-title {
    font-size: 24px;
    font-weight: 400;
    margin-bottom: 4px;
}

.form-label {
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 10px;
}

.form-control,
.form-select {
    border-color: var(--border);
    font-size: 17px;
    padding: 8px 13px;
}

.form-control:focus,
.form-select:focus {
    border-color: var(--teal) !important;
    box-shadow: 0 0 0 3px rgba(14, 134, 140, 0.18) !important;
}

.form-control.field-invalid,
.form-select.field-invalid {
    border-color: var(--danger);
}

.field-error {
    color: var(--danger);
    font-size: 13px;
    margin-top: 6px;
    min-height: 20px;
}

.form-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
}

.btn-primary-custom {
    background-color: var(--teal) !important;
    border-color: var(--teal) !important;
    border-radius: 8px;
    color: var(--surface) !important;
    font-size: 15px;
    font-weight: 700;
    padding: 10px 18px;
}

.btn-primary-custom:hover,
.btn-primary-custom:focus {
    background-color: var(--teal-dark) !important;
    border-color: var(--teal-dark) !important;
}

.explore-section {
    margin-top: 30px;
}

.explore-header {
    align-items: flex-end;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: space-between;
    margin-bottom: 18px;
}

.explore-subtitle {
    color: var(--text-muted);
    font-size: 15px;
    margin-bottom: 0;
}

.filter-group {
    align-items: center;
    display: flex;
    gap: 8px;
}

.filter-label {
    font-size: 15px;
    font-weight: 700;
}

.filter-select {
    width: auto;
}

.workshop-card {
    background-color: var(--surface);
    border-radius: 18px;
    height: 100%;
    overflow: hidden;
}

.workshop-poster {
    background-color: var(--navy);
    display: block;
    height: 190px;
    object-fit: cover;
    width: 100%;
}

.workshop-title {
    background-color: var(--teal);
    color: var(--surface);
    font-size: 21px;
    font-weight: 800;
    margin: 0;
    padding: 22px 24px;
}

.workshop-body {
    padding: 18px 24px 22px;
}

.workshop-badge {
    background-color: var(--soft-bg);
    border-radius: 999px;
    color: var(--teal);
    display: inline-block;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 12px;
    padding: 4px 13px;
}

.workshop-detail {
    color: var(--text-muted);
    font-size: 17px;
    margin-bottom: 12px;
}

.workshop-fee {
    color: var(--teal);
    font-size: 22px;
    font-weight: 900;
    margin: 0;
}

.empty-message {
    color: var(--text-muted);
    margin: 0;
    padding: 12px 0;
}

.site-footer {
    color: var(--text-muted);
    font-size: 14px;
    padding: 12px 16px 28px;
    text-align: center;
}

.site-footer p {
    margin: 0;
}

@media (max-width: 991.98px) {
    .page-container {
        padding-top: 28px;
    }

    .sidebar-card {
        flex-direction: row;
        padding: 14px;
    }
}

let workshops = [
    {
        title: "React UI Sprint",
        instructor: "Linh Tran",
        fee: 25,
        category: "Front-end",
        datetime: "2026-12-05T09:00",
        location: "Room A101",
        poster: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80"
    },
    {
        title: "UX Research Basics",
        instructor: "An Nguyen",
        fee: 35,
        category: "Design",
        datetime: "2026-12-12T14:00",
        location: "Room B202",
        poster: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80"
    },
    {
        title: "Data Storytelling",
        instructor: "Minh Pham",
        fee: 20,
        category: "Data",
        datetime: "2026-12-19T09:00",
        location: "Room C103",
        poster: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80"
    },
    {
        title: "Design Systems",
        instructor: "Bao Hoang",
        fee: 40,
        category: "Design",
        datetime: "2026-12-26T14:00",
        location: "Room B202",
        poster: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80"
    }
];
let activeCategory = "";

const workshopForm = document.getElementById("workshop-form");
const workshopList = document.getElementById("workshop-list");
const workshopEmpty = document.getElementById("workshop-empty");
const filterCategory = document.getElementById("filter-category");
const filterButton = document.getElementById("filter-button");
const sidebarLinks = document.querySelectorAll(".sidebar-link");

const fields = {
    title: document.getElementById("workshop-title"),
    instructor: document.getElementById("workshop-instructor"),
    fee: document.getElementById("workshop-fee"),
    category: document.getElementById("workshop-category"),
    datetime: document.getElementById("workshop-datetime"),
    location: document.getElementById("workshop-location"),
    poster: document.getElementById("workshop-poster")
};

function formatDateTime(value) {
    return value.replace("T", " ");
}

function isValidUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
        return false;
    }
}

function getFieldError(name, value) {
    if (name === "category") {
        return value === "" ? "Please select a category." : "";
    }
    if (value === "") {
        return "Please enter this field.";
    }
    if (name === "fee" && (Number.isNaN(Number(value)) || Number(value) < 0)) {
        return "Please enter a valid fee.";
    }
    if (name === "poster" && !isValidUrl(value)) {
        return "Please enter a valid URL.";
    }
    return "";
}

function showFieldError(field, message) {
    const errorBox = document.getElementById(field.id + "-error");
    errorBox.textContent = message;
    field.classList.toggle("field-invalid", message !== "");
    field.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

function validateField(name) {
    const field = fields[name];
    const message = getFieldError(name, field.value.trim());
    showFieldError(field, message);
    return message === "";
}

function validateForm() {
    let isValid = true;
    Object.keys(fields).forEach(function (name) {
        if (!validateField(name)) {
            isValid = false;
        }
    });
    return isValid;
}

function createDetail(label, value) {
    const detail = document.createElement("p");
    detail.className = "workshop-detail";
    detail.textContent = label + ": " + value;
    return detail;
}

function createWorkshopCard(workshop) {
    const column = document.createElement("div");
    column.className = "col-md-6";

    const card = document.createElement("article");
    card.className = "workshop-card";

    const poster = document.createElement("img");
    poster.className = "workshop-poster";
    poster.src = workshop.poster;
    poster.alt = workshop.title + " poster";

    const title = document.createElement("h3");
    title.className = "workshop-title";
    title.textContent = workshop.title;

    const body = document.createElement("div");
    body.className = "workshop-body";

    const badge = document.createElement("span");
    badge.className = "workshop-badge";
    badge.textContent = workshop.category;

    const fee = document.createElement("p");
    fee.className = "workshop-fee";
    fee.textContent = "$" + workshop.fee;

    body.append(
        badge,
        createDetail("Instructor", workshop.instructor),
        createDetail("Date and time", formatDateTime(workshop.datetime)),
        createDetail("Location", workshop.location),
        fee
    );
    card.append(poster, title, body);
    column.append(card);
    return column;
}

function renderWorkshops() {
    const visibleWorkshops = workshops.filter(function (workshop) {
        return activeCategory === "" || workshop.category === activeCategory;
    });
    workshopList.replaceChildren(...visibleWorkshops.map(createWorkshopCard));
    workshopEmpty.classList.toggle("d-none", visibleWorkshops.length > 0);
}

function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) {
        return;
    }
    workshops.push({
        title: fields.title.value.trim(),
        instructor: fields.instructor.value.trim(),
        fee: Number(fields.fee.value),
        category: fields.category.value,
        datetime: fields.datetime.value,
        location: fields.location.value.trim(),
        poster: fields.poster.value.trim()
    });
    workshopForm.reset();
    renderWorkshops();
}

function handleFilter() {
    activeCategory = filterCategory.value;
    renderWorkshops();
}

function showView(viewName) {
    sidebarLinks.forEach(function (link) {
        const isActive = link.dataset.view === viewName;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
        document.getElementById(link.dataset.view + "-view").classList.toggle("d-none", !isActive);
    });
}

function bindEvents() {
    workshopForm.addEventListener("submit", handleSubmit);
    filterButton.addEventListener("click", handleFilter);
    Object.keys(fields).forEach(function (name) {
        const eventName = fields[name].tagName === "SELECT" ? "change" : "input";
        fields[name].addEventListener(eventName, function () {
            if (fields[name].classList.contains("field-invalid")) {
                validateField(name);
            }
        });
    });
    sidebarLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            showView(link.dataset.view);
        });
    });
}

bindEvents();
renderWorkshops();



#   M o t i o n E x a m  
 