import { createTaskElement } from "./home-task-renderer.js";
/** @import {Manager} from "../classes/manager.js" */
/** @import {Project} from "../classes/project.js" */

/**
 * Create the entire Project Card Element
 *
 * @param {Manager} manager The manager to retrieve specific data
 * @param {Project} project The project to create a card on
 * @returns {HTMLElement} The HTML element for the entire project card
 */
export function createProjectCard(manager, project) {
    const projectElement = document.createElement("article");
    projectElement.classList = "project-card";
    projectElement.id = "project-" + project.id;
    projectElement.appendChild(createProjectCardHeader(project));
    projectElement.appendChild(createProjectCardContent(manager, project));

    return projectElement;
}

/**
 * Create the entire project header
 *
 * @param {Project} project The project element
 * @returns {HTMLHeadingElement} The HTML element for the header
 */
function createProjectCardHeader(project) {
    const projectHeader = document.createElement("header");
    projectHeader.className = "project-card__header";

    const projectTitle = document.createElement("h3");
    projectTitle.className = "project-card__title";
    if (project.id <= 9) {
        projectTitle.innerHTML = `Project 0${project.id} - ${project.name}`;
    } else {
        projectTitle.innerHTML = `Project ${project.id} - ${project.name}`;
    }
    projectHeader.appendChild(projectTitle);

    const projectStatus = document.createElement("span");
    projectStatus.className = "project-card__status status-badge";
    if (project.status === "Complete") {
        projectStatus.classList.add("status-badge--complete");
        projectStatus.innerHTML = "Complete";
    } else if (project.status === "In Progress") {
        projectStatus.classList.add("status-badge--in-progress");
        projectStatus.innerHTML = "In Progress";
    } else {
        projectStatus.classList.add("status-badge--not-started");
        projectStatus.innerHTML = "Not Started";
    }
    projectHeader.appendChild(projectStatus);

    return projectHeader;
}

/**
 * Create the main body of the project bard.
 * 
 * @param {Manager} manager The manager to pull additonal data from
 * @param {Project} project The project used to retrieve data the element is based on
 * @returns {HTMLDivElement} The Project Card Content element.
 */
function createProjectCardContent(manager, project) {
    const projectContent = document.createElement("div");
    projectContent.className = "project-card__content";

    projectContent.appendChild(_createSubtitle(manager, project));
    projectContent.appendChild(_createDescription(project));
    projectContent.appendChild(_createProgress(project));
    projectContent.appendChild(_createBreakdownStats(project));
    projectContent.appendChild(_createTasks(project, 3));
    projectContent.appendChild(_createNavigation(project));

    return projectContent;
}

/**
 * Create the subtitle element for the project content.
 *
 * @param {Manager} manager The Manager instance to retrieve Phase data
 * @param {Project} project The Project instance
 * @returns {HTMLParagraphElement} The subtitle element for the project content
 */
function _createSubtitle(manager, project) {
    const subtitle = document.createElement("p");
    subtitle.className = "project-card__subtitle";

    // Retrieve phase here.
    const phaseData = manager.phases[project.phase];

    subtitle.innerHTML = phaseData.name;

    return subtitle;
}

/**
 * Create the description element for the project content.
 *
 * @param {Project} project The project instance to retrieve the description from
 * @returns {HTMLParagraphElement} The description element for the project content
 */
function _createDescription(project) {
    const description = document.createElement("p");
    description.className = "project-card__description";
    description.innerHTML = project.objective;

    return description;
}

/**
 * Create the project progress section for the project content.
 *
 * @param {Project} project The project instance to retrieve the progress content from
 * @returns {HTMLElement} The progress section element for the project content
 */
function _createProgress(project) {
    const section = document.createElement("section");
    section.ariaLabel = "Project progress";
    section.className = "project-card__progress";

    /* HEADING */
    const progressHeading = document.createElement("div");
    progressHeading.className = "project-card__progress-heading";
    progressHeading.innerHTML = "<label>Overall Progress</label>";
    section.appendChild(progressHeading);

    const requirementSpan = document.createElement("span");
    const requirementCount = project.getRequirementCount();
    const requirementsCompleted = project.getRequirementsCompleted();
    requirementSpan.innerHTML = `${requirementsCompleted} / ${requirementCount} Requirements`;
    progressHeading.appendChild(requirementSpan);

    section.appendChild(progressHeading);

    /* PROGRESS BAR */
    const progressBar = document.createElement("div");
    progressBar.className = "project-card__progress-bar";
    progressBar.setAttribute("role", "progressbar");
    progressBar.setAttribute("aria-valuenow", requirementsCompleted);
    progressBar.setAttribute("aria-valuemin", 0);
    progressBar.setAttribute("aria-valuemax", requirementCount);

    const progressFill = document.createElement("div");
    progressFill.className = "project-card__progress-bar-fill";
    progressFill.style.width = ((requirementsCompleted / requirementCount) * 100) + '%';
    progressBar.appendChild(progressFill);

    section.appendChild(progressBar);

    return section;
}

/**
 * Create the project breakdown stats section for the project content.
 *
 * @param {Project} project The project instance to retrieve the project's breakdown stats from
 * @returns {HTMLElement} The project breakdown stat section element for the project content
 */
function _createBreakdownStats(project) {
    function _createStat(statType, labelText, completed, total) {
        const stat = document.createElement("article");
        stat.className = `project-card__breakdown-stat project-card__breakdown-stat--${statType}`;
        stat.appendChild(_createLabel(labelText));
        stat.appendChild(_createValue(completed, total));
        return stat;
    }

    function _createLabel(innerText) {
        const label = document.createElement("p");
        label.className = "project__breakdown-label";
        label.innerHTML = innerText;
        return label;
    }

    function _createValue(completed, total) {
        const value = document.createElement("p");
        value.className = "project__breakdown-value";
        value.innerHTML = `${completed} / ${total}`;
        return value;
    }

    const section = document.createElement("section");
    section.ariaLabel = "Project breakdown";
    section.className = "project-card__breakdown-stats";

    /* Core Requirements */
    const coreCompleted = project.getCoreRequirementsCompleted();
    const coreCount = project.getCoreRequirementCount();
    const statsCore = _createStat(
        "core",
        "Core Requirements",
        coreCompleted,
        coreCount,
    );
    section.appendChild(statsCore);

    /* Project Standards */
    const standardsCompleted = project.getProjectStandardsCompleted();
    const standardsCount = project.getProjectStandardCount();
    const statsStandards = _createStat(
        "standards",
        "Project Standards",
        standardsCompleted,
        standardsCount,
    );
    section.appendChild(statsStandards);

    /* Test Cases */
    const testsCompleted = project.getTestCasesCompleted();
    const testsCount = project.getTestCaseCount();
    const statsTest = _createStat(
        "test",
        "Test Cases",
        testsCompleted,
        testsCount,
    );
    section.appendChild(statsTest);

    /* Stretch Goals */
    const stretchCompleted = project.getStretchGoalsCompleted();
    const stretchCount = project.getStretchGoalCount();
    const statsStretch = _createStat(
        "stretch",
        "Stretch Goals",
        stretchCompleted,
        stretchCount,
    );
    section.appendChild(statsStretch);


    return section;
}

/**
 * Create the tasks section for the Project Content section.
 * 
 * @param {Project} project The project to create tasks for
 * @param {number} count The number of tasks to create
 * @returns {HTMLElement} The Tasks Section Element of the Project Content 
 */
function _createTasks(project, count) {
    const section = document.createElement("section");
    section.className = "project-card__tasks";
    section.ariaLabel = "Project tasks";

    const header = document.createElement("h2");
    header.className = "dashboard__section-title";

    const incompleteCount = project.getRemainingTaskCount();

    header.innerHTML =
        incompleteCount === 0 ? "All Tasks Completed" : "Upcoming Tasks";
    section.appendChild(header);

    const tasks = project.getNextTask(count);

    tasks.forEach((task) => {
        section.appendChild(createTaskElement(task));
    });

    return section;
}


/**
 * Create the navigation section element for the project content which is used to navigate to full view of the project.
 * 
 * @param {Project} project The project to create the navigation for 
 * @returns {HTMLElement} The navigation section element for the project
 */
function _createNavigation(project) {
    const section = document.createElement("section");
    section.ariaLabel = "Project navigation";
    section.className = "project-card__navigation";

    const button = document.createElement("button");
    button.className = "project-card__navigation-button";
    button.innerHTML = "View Project Information";
    section.appendChild(button);

    button.addEventListener("click", () => {
        window.location.href = `project.html?id=${project.id}`;
    });

    return section;
}
