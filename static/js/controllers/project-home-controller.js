
import { createTaskElement } from "../render/project-task-renderer.js";
import { renderDashboard } from "../render/dashboard-renderer.js";

export function initializeProjectHomeController(manager) {
    const projects = document.querySelector("#projects");

    // Listen for changes anywhere inside the dashboard
    projects.addEventListener("change", (event) => {
        const select = event.target.closest(
            ".project-card__task-select"
        );

        if (!select) return;

        updateTask(manager, select);
        updateProjectCard(manager, select);
        renderDashboard(manager);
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

    // Populate next task, but hidden
    populateNextTask(manager, projectId);

    const handleTransitionEnd = (event) => {
        // Only respond to height transition
        if (event.propertyName !== "height") return;

        taskElement.removeEventListener(
            "transitionend",
            handleTransitionEnd
        );

        // Remove completed task
        taskElement.remove();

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

    // Retrieve next task
    const project = manager.getProject(projectId);
    const nextTask = project.getNextTask(1, displayedTaskIds)[0];

    if (!nextTask) return;

    // Create and append new task
    const taskElement = createTaskElement(nextTask, true);


    taskList.appendChild(taskElement);

    // Expand on next animation frame
    requestAnimationFrame(() => {
        taskElement.classList.remove("project-card__task--hide");
    });

}

function updateProjectCard(manager, select) {
    const projectElement = select.closest(".project-card");
    const taskElement = select.closest(".project-card__task");
    const projectId = projectElement.id.replace("project-", "");
    const project = manager.getProject(projectId);
    const taskId = taskElement.dataset.taskId;
    
    // Overall Progress
    const heading = projectElement.querySelector(".project-card__progress-heading");
    const requirementSpan = heading.querySelector("span");
    const requirementCount = project.getRequirementCount();
    const requirementsCompleted = project.getRequirementsCompleted();
    requirementSpan.innerHTML = `${requirementsCompleted} / ${requirementCount} Requirements`;

    const projectBarFill = projectElement.querySelector(".project-card__progress-bar-fill");
    projectBarFill.style.width = ((requirementsCompleted / requirementCount) * 100) + '%';

    // Breakdown Stats
    const breakdownSection = projectElement.querySelector(".project-card__breakdown-stats");

    if (taskId.includes("FR") || taskId.includes("TR") || taskId.includes("DE") || taskId.includes("CC")) {
        const statField = breakdownSection.querySelector(".project-card__breakdown-stat--core");
        const valueField = statField.querySelector(".project__breakdown-value")
        valueField.innerHTML = `${project.getCoreRequirementsCompleted()} / ${project.getCoreRequirementCount()}`;
    }
    else if (taskId.includes("PS")) {
        const statField = breakdownSection.querySelector(".project-card__breakdown-stat--standards");
        const valueField = statField.querySelector(".project__breakdown-value")
        valueField.innerHTML = `${project.getProjectStandardsCompleted()} / ${project.getProjectStandardCount()}`;
    }
    else if (taskId.includes("SG")) {
        const statField = breakdownSection.querySelector(".project-card__breakdown-stat--stretch");
        const valueField = statField.querySelector(".project__breakdown-value")
        valueField.innerHTML = `${project.getStretchGoalsCompleted()} / ${project.getStretchGoalCount()}`;
    }

    // Project Status Badge
    const projectStatusElement = projectElement.querySelector(".project-card__status");
    const status = project.status;


    if (status === "Complete") {
        projectStatusElement.className = "project-card__status project-card__status--complete";
        projectStatusElement.innerHTML = "Complete";
    }
    else if (status === "In Progress") {
        projectStatusElement.className = "project-card__status project-card__status--in-progress";
        projectStatusElement.innerHTML = "In Progress";
    }
    else {
        projectStatusElement.className = "project-card__status project-card__status--not-started";
        projectStatusElement.innerHTML = "Not Started";
    }
    

}

function updateDashboard(manager) {
    const dashboard = document.getElementById("dashboard");
    
    // Projects completed

    // Project breakdown

    // Mandatory Requirements

    // Stretch goals
}