"use strict";

(function () {
    const MIN = 1;
    const MAX = 60;

    const dataNode = document.getElementById("lessonData");

    if (!dataNode) return;

    let lesson;

    try {
        lesson = JSON.parse(dataNode.textContent);
    }
    catch (error) {
        console.error("Сабақ деректерін оқу қатесі:", error);
        return;
    }

    const storageKey = "darkhan_students_" + lesson.id;

    let studentCount = 25;

    try {
        const saved = Number(localStorage.getItem(storageKey));

        if (Number.isInteger(saved) &&
            saved >= MIN &&
            saved <= MAX) {
            studentCount = saved;
        }
    }
    catch (error) {
        console.warn("Оқушы саны сақталмады:", error);
    }

    function distribute(count) {
        const base = Math.floor(count / 3);
        const remainder = count % 3;

        return [
            base + (remainder >= 1 ? 1 : 0),
            base + (remainder >= 2 ? 1 : 0),
            base
        ];
    }

    function panelMarkup() {
        return `
        <section class="darkhan-student-panel">
            <h3>👥 Оқушылар санын басқару</h3>

            <div class="darkhan-student-controls">
                <button type="button"
                    data-student-action="minus"
                    aria-label="Бір оқушыны азайту">−</button>

                <input type="number"
                    class="darkhan-student-number"
                    min="1"
                    max="60"
                    step="1"
                    value="${studentCount}"
                    aria-label="Оқушылар саны">

                <button type="button"
                    data-student-action="plus"
                    aria-label="Бір оқушыны қосу">+</button>
            </div>

            <div class="darkhan-team-counts">
                <div class="darkhan-team-count">
                    <span>1-команда</span>
                    <strong data-team-count="0"></strong>
                    <span>оқушы</span>
                </div>

                <div class="darkhan-team-count">
                    <span>2-команда</span>
                    <strong data-team-count="1"></strong>
                    <span>оқушы</span>
                </div>

                <div class="darkhan-team-count">
                    <span>3-команда</span>
                    <strong data-team-count="2"></strong>
                    <span>оқушы</span>
                </div>
            </div>

            <p class="darkhan-student-note">
                1–60 оқушы. Командалар автоматты түрде
                тең бөлінеді.
            </p>
        </section>`;
    }

    const hero = document.querySelector("#page0 .hero");
    const game = document.getElementById("page7");

    if (hero) {
        hero.insertAdjacentHTML(
            "afterend",
            panelMarkup()
        );
    }

    if (game) {
        const scores = game.querySelector("#scoreCards");

        if (scores) {
            scores.insertAdjacentHTML(
                "beforebegin",
                panelMarkup()
            );
        }
    }

    function updateStudentCount(next) {
        const value = Number(next);

        if (!Number.isFinite(value)) return;

        studentCount = Math.max(
            MIN,
            Math.min(MAX, Math.round(value))
        );

        const counts = distribute(studentCount);

        // Негізгі ойын жүйесінің 3 командасы
        if (typeof teams !== "undefined" &&
            Array.isArray(teams) &&
            teams.length === 3) {

            teams.forEach((team, index) => {
                team.members = counts[index];
            });

            if (typeof renderScores === "function") {
                renderScores();
            }
        }

        // Барлық басқару панельдерін жаңарту
        document.querySelectorAll(
            ".darkhan-student-number"
        ).forEach(input => {
            input.value = studentCount;
        });

        document.querySelectorAll(
            "[data-team-count]"
        ).forEach(element => {
            const index = Number(element.dataset.teamCount);
            element.textContent = counts[index];
        });

        document.querySelectorAll(
            '[data-student-action="minus"]'
        ).forEach(button => {
            button.disabled = studentCount <= MIN;
        });

        document.querySelectorAll(
            '[data-student-action="plus"]'
        ).forEach(button => {
            button.disabled = studentCount >= MAX;
        });

        // Басты экрандағы 25 оқушы жазуын жаңарту
        if (hero) {
            const paragraphs = hero.querySelectorAll("p");

            paragraphs.forEach(paragraph => {
                if (/\d+\s*оқушы/.test(paragraph.textContent)) {
                    paragraph.textContent =
                        paragraph.textContent.replace(
                            /\d+\s*оқушы/,
                            studentCount + " оқушы"
                        );
                }
            });
        }

        try {
            localStorage.setItem(
                storageKey,
                String(studentCount)
            );
        }
        catch (error) {
            console.warn("Сақтау мүмкін болмады:", error);
        }
    }

    document.querySelectorAll(
        "[data-student-action]"
    ).forEach(button => {

        button.addEventListener("click", () => {
            const delta =
                button.dataset.studentAction === "plus"
                    ? 1
                    : -1;

            updateStudentCount(studentCount + delta);
        });
    });

    document.querySelectorAll(
        ".darkhan-student-number"
    ).forEach(input => {

        input.addEventListener("change", () => {
            updateStudentCount(input.value);
        });
    });

    updateStudentCount(studentCount);
})();