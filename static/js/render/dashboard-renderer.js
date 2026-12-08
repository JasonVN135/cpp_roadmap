export function renderDashboard(manager) {


    // Data
    const completedProjects = manager.projects.filter(
        project => project.status === "Complete"
    ).length;
    const totalProjects = manager.projects.length;
    const mandatoryTaskCount = manager.getMandatoryTaskCount();
    const mandatoryTaskCompleted = manager.getMandatoryTasksCompleted();
    const stretchGoalCount = manager.getStretchGoalCount();
    const stretchGoalsCompleted = manager.getStretchGoalsCompleted();


    // Statistics
    _updateStatisticFraction(completedProjects, totalProjects);
    _updateStatisticPercent("progress", mandatoryTaskCompleted, mandatoryTaskCount);
    _updateStatisticPercent("stretch", stretchGoalsCompleted, stretchGoalCount);

    // Project Progress Bar
    const progressBar = document.querySelector("#projects-completed");
    const progressFill = progressBar.querySelector(".dashboard__progress-bar-fill");
    progressFill.style.width = ((completedProjects / totalProjects) * 100) + '%';

    // Project Breakdown
    const inProgressProjects = manager.projects.filter(
        project => project.status === "In Progress"
    ).length;
    const notStartedProjects = manager.projects.filter(
        project => project.status === "Not Started"
    ).length;
    _updateBreakdownStat("completed", completedProjects);
    _updateBreakdownStat("progress", inProgressProjects);
    _updateBreakdownStat("incomplete", notStartedProjects);

    // Requirement Bars
    _updateRequirement("mandatory", mandatoryTaskCompleted, mandatoryTaskCount);
    _updateRequirement("stretch", stretchGoalsCompleted, stretchGoalCount);
    
}

function _updateStatisticFraction(complete, total) {
    const statisticsCompleted = document.querySelector(".dashboard__stat--completed");
    const completeValue = statisticsCompleted.querySelector(".dashboard__stat-value");
    completeValue.innerHTML = `${complete}/${total}`;
}
    

function _updateStatisticPercent(statType, completed, count) {
    const statElement = document.querySelector(`.dashboard__stat--${statType}`);
    const valueElement = statElement.querySelector(".dashboard__stat-value");
    const percent = ((completed / count) * 100);
    valueElement.innerHTML = (Math.round(percent * 10) / 10) + '%';
}

function _updateBreakdownStat(statType, value) {
    const statElement = document.querySelector(`.dashboard__breakdown-stat--${statType}`);
    const valueElement = statElement.querySelector(".dashboard__breakdown-value");
    valueElement.innerHTML = value;
}

function _updateRequirement(statType, completed, count) {
    const requirementElement = document.querySelector(`.dashboard-requirement--${statType}`);
    const spanElement = requirementElement.querySelector("span");
    spanElement.innerHTML = `${completed} / ${count}`;

    const progressBarFill = requirementElement.querySelector(".dashboard__progress-bar-fill");
    progressBarFill.style.width = ((completed / count) * 100) + '%';
}