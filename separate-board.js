"use strict";

(function () {
    const canvas = document.getElementById("board");
    const boardPage = document.getElementById("page8");
    const bottom = document.querySelector(".bottom");
    const next = document.getElementById("next");
    const previous = document.getElementById("previous");

    if (!canvas || !boardPage || !bottom || !next || !previous) {
        console.warn("Интерактивті тақтаның элементтері табылмады.");
        return;
    }

    if (document.getElementById("darkhanBoardModal")) return;

    const boardCard = canvas.closest(".card");

    if (!boardCard) return;

    // Тақтаның жеке терезесі
    const modal = document.createElement("div");
    modal.id = "darkhanBoardModal";
    modal.className = "darkhan-board-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Интерактивті тақта");

    modal.innerHTML = `
        <div class="darkhan-board-header">
            <h2>✏️ Интерактивті тақта</h2>
            <button class="btn danger" id="closeDarkhanBoard">
                ✕ Жабу
            </button>
        </div>

        <div class="darkhan-board-inner"
             id="darkhanBoardInner"></div>

        <div class="darkhan-board-footer">
            <span>Қаламмен немесе тышқанмен жазыңыз</span>
            <button class="btn secondary"
                    id="closeDarkhanBoardBottom">
                ← Сабаққа оралу
            </button>
        </div>
    `;

    document.body.appendChild(modal);

    const inner = document.getElementById("darkhanBoardInner");

    // Бұрынғы тақтаны барлық батырмаларымен бірге көшіреміз.
    // Ескі JavaScript оқиғалары сақталады.
    inner.appendChild(boardCard);

    const tools = boardCard.querySelector(".tools");

    // Батырмалар міндетті түрде тақтаның астында тұрады
    if (tools) {
        boardCard.appendChild(canvas);
        boardCard.appendChild(tools);
    }

    // Тақтаны ашатын батырма
    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.id = "openDarkhanBoard";
    openButton.className = "btn darkhan-open-board";
    openButton.textContent = "✏️ Интерактивті тақта";

    // Төменгі навигацияға қосу
    next.before(openButton);

    const navButton = document.querySelector(
        '.nav[data-page="8"]'
    );

    // Интерактивті тақта енді бөлек сабақ беті емес
    if (navButton) {
        navButton.remove();
    }

    function openBoard() {
        modal.classList.add("open");
        document.body.classList.add("darkhan-board-open");

        // Тақтаның нақты өлшемін жаңарту
        requestAnimationFrame(() => {
            if (typeof resizeBoard === "function") {
                resizeBoard();
            }
        });

        document.getElementById("closeDarkhanBoard").focus();
    }

    function closeBoard() {
        modal.classList.remove("open");
        document.body.classList.remove("darkhan-board-open");
        openButton.focus();
    }

    openButton.addEventListener("click", openBoard);

    document.getElementById("closeDarkhanBoard")
        .addEventListener("click", closeBoard);

    document.getElementById("closeDarkhanBoardBottom")
        .addEventListener("click", closeBoard);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeBoard();
        }
    });

    // 8-бетке кірмей, 7-беттен тікелей 9-бетке өту
    // Ойын -> Үй тапсырмасы
    next.addEventListener("click", event => {
        const active = document.querySelector(".screen.active");

        if (active && active.id === "page7") {
            event.preventDefault();
            event.stopImmediatePropagation();

            const target = document.querySelector(
                '.nav[data-page="9"]'
            );

            if (target) target.click();
        }
    }, true);

    // Үй тапсырмасы -> Ойын
    previous.addEventListener("click", event => {
        const active = document.querySelector(".screen.active");

        if (active && active.id === "page9") {
            event.preventDefault();
            event.stopImmediatePropagation();

            const target = document.querySelector(
                '.nav[data-page="7"]'
            );

            if (target) target.click();
        }
    }, true);

    // Экран санағышы: тақтаны қоспағанда 10 бет
    const counter = document.getElementById("counter");

    function updateCounter() {
        if (!counter) return;

        const active = document.querySelector(".screen.active");

        if (!active) return;

        const oldNumber = Number(active.id.replace("page", ""));

        if (!Number.isInteger(oldNumber)) return;

        const visibleNumber =
            oldNumber > 8 ? oldNumber : oldNumber + 1;

        counter.textContent = visibleNumber + " / 10";
    }

    const pages = document.getElementById("pages");

    if (pages && counter) {
        const observer = new MutationObserver(updateCounter);

        observer.observe(pages, {
            subtree:true,
            attributes:true,
            attributeFilter:["class"]
        });

        updateCounter();
    }
})();