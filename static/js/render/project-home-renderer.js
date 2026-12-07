/**
 * Create the entire Project Card Element
 * 
 * @param {*} manager The manager to retrieve specific data
 * @param {*} project The project to create a card on
 * @returns The HTML element for the entire project card
 */
export function createProjectCard(manager, project) {
    const projectElement = document.createElement("article");
    projectElement.classList = "project-card";
    projectElement.id = "project-" + project.id;

    projectElement.appendChild(createProjectCardHeader(project));
    projectElement.appendChild(createProjectCardContent(manager, project));

    return projectElement;
}

export function updateTask() {

}

/**
 * Create the entire project header
 * 
 * @param {*} project The project element
 * @returns The HTML element for the header
 */
function createProjectCardHeader(project) {
    const projectHeader = document.createElement("header");
    projectHeader.className = "project-card__header";

    const projectTitle = document.createElement("h3");
    projectTitle.className = "project-card__title";
    if (project.id <= 9) {
        projectTitle.innerHTML = `Project 0${project.id} - ${project.name}`;
    }
    else {
        projectTitle.innerHTML = `Project ${project.id} - ${project.name}`;
    }
    projectHeader.appendChild(projectTitle);

    const projectStatus = document.createElement("span");
    projectStatus.className = "project-card__status";
    if (project.status === "Complete") {
        projectStatus.classList.add("project-card__status--complete");
        projectStatus.innerHTML = "Complete";
    } else if (project.status === "In Progress") {
        projectStatus.classList.add("project-card__status--in-progress");
        projectStatus.innerHTML = "In Progress";
    } else {
        projectStatus.classList.add("project-card__status--not-started");
        projectStatus.innerHTML = "Not Started";
    }
    projectHeader.appendChild(projectStatus);

    return projectHeader;
}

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
 * Create the subtitle element for the project content
 * 
 * @param {*} manager The Manager instance to retrieve Phase data
 * @param {*} project The Project instance
 * @returns The subtitle element for the project content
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
 * Create the description element for the project content
 * 
 * @param {*} project The project instance to retrieve the description from
 * @returns The description element for the project content
 */
function _createDescription(project) {
    const description = document.createElement("p");
    description.className = "project-card__description";
    description.innerHTML = project.objective;

    return description
}

/**
 * Create the project progress section for the project content
 * 
 * @param {*} project The project instance to retrieve the progress content from
 * @returns The progress section element for the project content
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
    const progressBar = document.createElement("progress");
    progressBar.className = "project-card__progress-bar project-card__progress-bar--complete";
    progressBar.value = requirementsCompleted;
    progressBar.max = requirementCount;

    section.appendChild(progressBar);

    return section;
}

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
    const statsCore = _createStat("core", "Core Requirements", coreCompleted, coreCount);
    section.appendChild(statsCore);

    /* Stretch Goals */
    const stretchCompleted = project.getStretchGoalsCompleted();
    const stretchCount = project.getStretchGoalCount();
    const statsStretch = _createStat("stretch", "Stretch Goals", stretchCompleted, stretchCount);
    section.appendChild(statsStretch);

    /* Test Cases */
    const testsCompleted = project.getTestCasesCompleted();
    const testsCount = project.getTestCaseCount();
    const statsTest = _createStat("test", "Test Cases", testsCompleted, testsCount);
    section.appendChild(statsTest);

    /* Project Standards */
    const standardsCompleted = project.getProjectStandardsCompleted();
    const standardsCount = project.getProjectStandardCount();
    const statsStandards = _createStat("standards", "Project Standards", standardsCompleted, standardsCount);
    section.appendChild(statsStandards);

    return section;
}

function _createTasks(project, count) {
    const section = document.createElement("section");
    section.className = "project-card__tasks";
    section.ariaLabel = "Project tasks";

    const header = document.createElement("h2");
    header.className = "dashboard__section-title";
    header.innerHTML = (project.status === "Complete") ? "No Upcoming Tasks" : "Upcoming Tasks";
    section.appendChild(header);

    const tasks = _getTasks(project, count);
    console.log(tasks);

    tasks.forEach(task => {
        section.appendChild(_createTaskElement(task));
    })

    return section;
}

function _getTasks(project, count) {
    const tasks = [];

    // Helper: Alternate functional and technical tasks
    function addAlternatingTasks(status) {
        const functional = project.functionalRequirements.filter(
            entry => entry.status === status
        );

        const technical = project.technicalRequirements.filter(
            entry => entry.status === status
        );

        for (let i = 0; i < Math.max(functional.length, technical.length); i++) {
            if (functional[i]) tasks.push(functional[i]);
            if (technical[i]) tasks.push(technical[i]);
        }
    }

    // Helper: Add remaining task categories in order
    function addRemainingTasks(status) {
        const remaining = [
            ...project.deliverables,
            ...project.completionCriteria,
            ...project.projectStandards
        ];

        tasks.push(
            ...remaining.filter(entry => entry.status === status)
        );
    }

    // 1. Functional / Technical - In Progress
    addAlternatingTasks("In Progress");

    // 2. Remaining categories - In Progress
    addRemainingTasks("In Progress");

    // 3. Functional / Technical - Not Started
    addAlternatingTasks("Not Started");

    // 4. Remaining categories - Not Started
    addRemainingTasks("Not Started");

    return tasks.slice(0, count);
}


function _createTaskElement(task) {

    function createOption(value, inner) {
        const option = document.createElement("option");
        option.value = value;
        option.innerHTML = inner;
        console.log(option);
        return option;
        
    }

    function setSelectValue(select, status) {
        if (status === "Complete") {
            select.value = "complete";
            select.classList.add("project-card__task-select--complete");
        }
        else if (status === "In Progress") {
            select.value = "in-progress";
            select.classList.add("project-card__task-select--in-progress");
        }
        else {
            select.value = "not-started";
            select.classList.add("project-card__task-select--not-started");
        }
    }

    const taskElement = document.createElement("div");
    taskElement.className = "project-card__task";

    const select = document.createElement("select");
    select.className = "project-card__task-select";
    
    select.appendChild(createOption("complete", "Complete"));
    select.appendChild(createOption("in-progress", "In Progress"));
    select.appendChild(createOption("not-started", "Not Started"));

    setSelectValue(select, task.status);

    // Event Listener
    select.addEventListener("change", () => {
        // Remove previous status classes
        select.classList.remove(
            "project-card__task-select--complete",
            "project-card__task-select--in-progress",
            "project-card__task-select--not-started"
        );

        // Apply new status class
        select.classList.add(
            `project-card__task-select--${select.value}`
        );
    });

    taskElement.appendChild(select);

    const infoElement = document.createElement("div");
    infoElement.className = "project-card__task-info";

    const idElement = document.createElement("p");
    idElement.className = "project-card__task-id";
    idElement.innerHTML = task.id;
    infoElement.appendChild(idElement);

    const descriptionElement = document.createElement("p");
    descriptionElement.className = "project-card__task-description";
    descriptionElement.innerHTML = task.name;
    infoElement.appendChild(descriptionElement);

    taskElement.appendChild(infoElement);

    return taskElement;
}


function _createNavigation(project) {
    const section = document.createElement("section");
    section.ariaLabel = "Project navigation";
    section.className = "project-card__navigation";

    const button = document.createElement("button");
    button.className = "project-card__navigation-button";
    button.innerHTML = "View Project Information";
    section.appendChild(button);

    return section;
}