export function renderDashboard(manager) {

    const completedProjects = manager.projects.filter(
        project => project.status === "Complete"
    ).length;

    const progressBar = document.querySelector("#projects-completed");
    progressBar.value = completedProjects;
}