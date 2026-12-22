
import { createTaskElement } from "../render/home-task-renderer.js";

export function initializeProjectHomeController(dashboardUI, projectCardUIs) {

    // Listen for changes anywhere inside the dashboard

    projectCardUIs.forEach(card => {
        card.element.addEventListener("change", (event) => {
            const select = event.target.closest(
                ".project-card__task-select"
            );

            if (!select) return;

            card.updateTask(select);
            card.update();
            dashboardUI.update();
        });
    });
}