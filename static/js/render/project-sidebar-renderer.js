/**
 * Create the entire Project Card Element
 *
 * @param {Manager} manager The manager to retrieve specific data
 * @param {Project} project The project to create a card on
 * @returns {HTMLElement} The HTML element for the entire project card
 */
export function createProjectNavCard(manager, project) {
    const projectElement = document.createElement("article");
    projectElement.classList = "project-nav-card";
    projectElement.id = "project-" + project.id;

    projectElement.appendChild(_createProjectInfo(project));
    projectElement.appendChild(_createProjectProgress(project));

    projectElement.addEventListener("click", () => {
        window.location.href = `project.html?id=${project.id}`;
    });

    return projectElement;
}

function _createProjectInfo(project) {
    const section = document.createElement("section");
    section.className = "project-nav-card__info";

    const header = document.createElement("div");
    header.className = "project-nav-card__header";

    const idElement = document.createElement("p");
    idElement.className = "project-nav-card__id";
    idElement.innerHTML = (project.id < 10) ? `Project 0${project.id}` : `Project ${project.id}`;
    header.appendChild(idElement);

    const projectStatus = document.createElement("span");
    projectStatus.className = "project-nav-card__status";
    if (project.status === "Complete") {
        projectStatus.classList.add("project-nav-card__status--complete");
        projectStatus.innerHTML = "Complete";
    } else if (project.status === "In Progress") {
        projectStatus.classList.add("project-nav-card__status--in-progress");
        projectStatus.innerHTML = "In Progress";
    } else {
        projectStatus.classList.add("project-nav-card__status--not-started");
        projectStatus.innerHTML = "Not Started";
    }
    header.appendChild(projectStatus);
    section.append(header);
    
    const nameElement = document.createElement("p");
    nameElement.className = "project-nav-card__name";
    nameElement.innerHTML = project.name;
    section.appendChild(nameElement);

    return section;
    
}

function _createProjectProgress(project) {
    const section = document.createElement("section");
    section.className = "project-nav-card__progress";
    section.ariaLabel = "Project progress";

    const heading = document.createElement("div");
    heading.className = "project-nav-card__progress-heading";
    const complete = project.getRequirementsCompleted();
    const count = project.getRequirementCount();
    heading.innerHTML = `<label>Progress</label><span>${complete} / ${count}`;

    section.appendChild(heading);

    const progressBar = document.createElement("div");
    progressBar.className = "project-nav-card__progress-bar";
    progressBar.role = "progressBar";
    progressBar.ariaValueNow = complete;
    progressBar.ariaValueMin = 0;
    progressBar.ariaValueMax = count;

    const fill = document.createElement("div");
    fill.className = "project-nav-card__progress-bar-fill";
    fill.style.width = ((complete / count) * 100) + '%';
    progressBar.appendChild(fill);

    section.appendChild(progressBar);

    return section

}