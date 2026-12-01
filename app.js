document.addEventListener("DOMContentLoaded", () => {
    const businessCardView = document.getElementById("business-card-view");
    const portfolioView = document.getElementById("portfolio-view");

    // URL 쿼리 파라미터 분석
    const params = new URLSearchParams(window.location.search);
    const companyKey = params.get("to");

    // 유효한 키 검증 및 화면 분기
    if (companyKey && Object.prototype.hasOwnProperty.call(companies, companyKey)) {
        const companyData = companies[companyKey];
        renderPortfolio(companyData);

        businessCardView.style.display = "none";
        portfolioView.style.display = "block";
        document.title = `Jihye's Portfolio | ${companyKey.split("_")[0].toUpperCase()}`;

        initDragInteractions();
    } else {
        // 기본 접속 또는 유효하지 않은 키 입력 시 명함 페이지만 노출
        portfolioView.style.display = "none";
        businessCardView.style.display = "flex";
    }

    initCopyButtons();
});

/**
 * 기업 맞춤형 포트폴리오 본문 및 프로젝트 카드 동적 렌더링
 */
function renderPortfolio(companyData) {
    const badgeEl = document.getElementById("company-badge");
    const titleEl = document.getElementById("company-title");
    const descEl = document.getElementById("company-desc");
    const tagsEl = document.getElementById("company-tags");
    const projectListEl = document.getElementById("project-list");

    if (companyData.badge) badgeEl.textContent = companyData.badge;
    if (companyData.title) titleEl.innerHTML = companyData.title;
    if (companyData.desc) descEl.textContent = companyData.desc;

    if (Array.isArray(companyData.tags)) {
        tagsEl.innerHTML = companyData.tags
            .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`)
            .join("");
    }

    // 지정된 projectIds 순서 및 개수대로 카드 생성
    projectListEl.innerHTML = "";
    const validIds = (companyData.projectIds || []).filter((id) => allProjects[id]);

    validIds.forEach((projectId, index) => {
        const project = allProjects[projectId];
        const card = createProjectCard(project, index + 1);
        projectListEl.appendChild(card);
    });

    const techStackBodyEl = document.getElementById("tech-stack-body");
    if (techStackBodyEl && companyData.techStack) {
        const categoriesHtml = (companyData.techStack.categories || [])
            .map((item) => `<p><strong>${escapeHtml(item.label)}:</strong> ${escapeHtml(item.skills)}</p>`)
            .join("");

        const pillsHtml = (companyData.techStack.pills || [])
            .map((pill) => `<span class="tag-pill">${escapeHtml(pill)}</span>`)
            .join("");

        techStackBodyEl.innerHTML = `${categoriesHtml}<div class="tag-row">${pillsHtml}</div>`;
    }
}

/**
 * 개별 프로젝트 카드 DOM 생성
 */
function createProjectCard(project, orderNumber) {
    const article = document.createElement("article");
    article.className = "white-block project-card";

    const numStr = String(orderNumber).padStart(2, "0");

    // KPI 블록 HTML (존재할 경우에만 렌더링)
    const kpiHtml = project.kpis && project.kpis.length > 0
        ? `<div class="kpi-grid">
            ${project.kpis.map((kpi) => `
                <div class="kpi-card">
                    <div class="kpi-value">${escapeHtml(kpi.value)}</div>
                    <div class="kpi-label">${escapeHtml(kpi.label)}</div>
                </div>
            `).join("")}
           </div>`
        : "";

    // 상세 설명 HTML
    const detailsHtml = project.details && project.details.length > 0
        ? project.details.map((detail) => `<p>${detail}</p>`).join("")
        : "";

    // 기술 태그 HTML
    const tagsHtml = project.tags && project.tags.length > 0
        ? `<div class="tag-row">
            ${project.tags.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join("")}
           </div>`
        : "";

    // 링크 버튼 HTML
    const linksHtml = project.links && project.links.length > 0
        ? `<div class="link-row">
            ${project.links.map((link) => `
                <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="${link.primary ? "btn-black" : "btn-outline"}">
                    <i class="${escapeHtml(link.icon)}" aria-hidden="true"></i> ${escapeHtml(link.label)}
                </a>
            `).join("")}
           </div>`
        : "";

    article.innerHTML = `
        <div class="project-body">
            <div class="block-header">
                <span class="block-label">PROJECT ${numStr} · ${escapeHtml(project.badge)}</span>
                <span class="drag-handle"><i class="fa-solid fa-grip-vertical" aria-hidden="true"></i> DRAG</span>
            </div>
            <h2>${escapeHtml(project.title)}</h2>
            <p>${escapeHtml(project.summary)}</p>
            ${kpiHtml}
            ${detailsHtml}
            ${tagsHtml}
        </div>
        ${linksHtml}
    `;

    return article;
}

/**
 * 이메일 및 전화번호 클립보드 복사
 */
function initCopyButtons() {
    bindCopyAction("copyEmailBtn", "contactEmail", "copyStatus");
    bindCopyAction("copyPhoneBtn", "cardPhone", "cardCopyStatus");
}

function bindCopyAction(btnId, targetId, statusId) {
    const btn = document.getElementById(btnId);
    const target = document.getElementById(targetId);
    const status = document.getElementById(statusId);

    if (!btn || !target || !status) return;

    btn.addEventListener("click", async () => {
        const text = target.textContent.trim();
        try {
            await navigator.clipboard.writeText(text);
            status.textContent = "복사 완료";
        } catch {
            status.textContent = "복사 실패";
        }
        setTimeout(() => {
            status.textContent = "";
        }, 2000);
    });
}

/**
 * 데스크톱 환경 블록 드래그 인터랙션
 */
function initDragInteractions() {
    const blocks = document.querySelectorAll("#portfolio-view .white-block");
    let highestZ = 10;
    const isDesktopDragEnabled = () => window.innerWidth > 900;

    blocks.forEach((block) => {
        const header = block.querySelector(".block-header");
        if (!header) return;

        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let currentY = 0;

        const onPointerDown = (e) => {
            if (!isDesktopDragEnabled()) return;
            if (e.target.closest("a, button")) return;

            isDragging = true;
            highestZ += 1;
            block.style.zIndex = highestZ;
            block.classList.add("dragging");

            const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

            startX = clientX - currentX;
            startY = clientY - currentY;
        };

        const onPointerMove = (e) => {
            if (!isDragging) return;
            if (e.cancelable) e.preventDefault();

            const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

            currentX = clientX - startX;
            currentY = clientY - startY;

            block.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        };

        const onPointerUp = () => {
            if (!isDragging) return;
            isDragging = false;
            block.classList.remove("dragging");
        };

        header.addEventListener("mousedown", onPointerDown);
        window.addEventListener("mousemove", onPointerMove);
        window.addEventListener("mouseup", onPointerUp);

        header.addEventListener("touchstart", onPointerDown, { passive: true });
        window.addEventListener("touchmove", onPointerMove, { passive: false });
        window.addEventListener("touchend", onPointerUp);
    });

    window.addEventListener("resize", () => {
        if (!isDesktopDragEnabled()) {
            blocks.forEach((block) => {
                block.style.transform = "";
                block.style.zIndex = "";
                block.classList.remove("dragging");
            });
        }
    });
}

function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
