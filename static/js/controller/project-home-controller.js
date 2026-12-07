
import { createTaskElement } from "../render/project-task-renderer.js";


export function initializeProjectHomeController(manager) {
    const projects = document.querySelector("#projects");

    // Listen for changes anywhere inside the dashboard
    projects.addEventListener("change", (event) => {
        const select = event.target.closest(
            ".project-card__task-select"
        );

        if (!select) return;

        updateTask(manager, select);
    });
}


// Handles task select changes
function updateTask(manager, select) {
    const taskElement = select.closest(".project-card__task");
    const projectElement = select.closest(".project-card");

    const projectId = projectElement.id.replace("project-", "");
    const taskId = taskElement.dataset.taskId;

    // Update the actual project data
    manager.updateTaskStatus(projectId, taskId, select.value);

    // Update select styling
    select.classList.remove(
        "project-card__task-select--complete",
        "project-card__task-select--in-progress",
        "project-card__task-select--not-started"
    );

    select.classList.add(
        `project-card__task-select--${select.value}`
    );

    // Only remove completed tasks
    if (select.value !== "complete") return;

    // Begin collapse animation
    taskElement.classList.add("project-card__task--hide");

    const handleTransitionEnd = (event) => {
        // Only respond to height transition
        if (event.propertyName !== "height") return;

        taskElement.removeEventListener(
            "transitionend",
            handleTransitionEnd
        );

        // Remove completed task
        taskElement.remove();

        // Populate next task
        populateNextTask(manager, projectId);
    };

    taskElement.addEventListener(
        "transitionend",
        handleTransitionEnd
    );
}


// Retrieves and displays the next available task
function populateNextTask(manager, projectId) {
    const projectElement = document.querySelector(
        `#project-${projectId}`
    );

    const taskList = projectElement.querySelector(
        ".project-card__tasks"
    );

    // Get IDs of tasks currently displayed
    const displayedTaskIds = Array.from(
        taskList.querySelectorAll(".project-card__task")
    ).map(task => task.dataset.taskId);

    // Retrieve next task from manager
    const nextTask = manager.getNextTask(
        projectId,
        displayedTaskIds
    );

    if (!nextTask) return;

    // Create and append new task
    const taskElement = createTaskElement(nextTask);

    taskList.appendChild(taskElement);
}
