export default class DashboardUI {

    /**
     * 
     * @param {HTMLElement} element 
     */
    constructor(manager, element) {
        this.manager = manager;
        this.element = element; // HTML Dashboard

        // Stats Containers
        this.statComplete = element.querySelector(".dashboard__stat--completed");
        this.statProgress = element.querySelector(".dashboard__stat--progress");
        this.statStretch = element.querySelector(".dashboard__stat--stretch");

        // Progress Container
        this.projectProgressHeading = element.querySelector(".dashboard__progress-heading");
        this.projectProgressBar = element.querySelector("#projects-completed");

        // Breakdown Containers
        this.breakdownComplete = element.querySelector(".dashboard__breakdown-stat--completed");
        this.breakdownProgress = element.querySelector(".dashboard__breakdown-stat--progress");
        this.breakdownIncomplete = element.querySelector(".dashboard__breakdown-stat--incomplete");

        // Requirement Containers
        this.requirementMandatory = element.querySelector(".dashboard-requirement--mandatory");
        this.requirementStretch = element.querySelector(".dashboard-requirement--stretch");

        this.resetButton = element.querySelector(".dashboard__reset-button");

    }

    update() {
        // Data
        const completedProjects = this.manager.projects.filter(
            project => project.status === "Complete"
        ).length;
        const inProgressProjects = this.manager.projects.filter(
            project => project.status === "In Progress"
        ).length;
        const notStartedProjects = this.manager.projects.filter(
            project => project.status === "Not Started"
        ).length;
        const totalProjects = this.manager.projects.length;
        const mandatoryTaskCount = this.manager.getMandatoryTaskCount();
        const mandatoryTaskCompleted = this.manager.getMandatoryTasksCompleted();
        const stretchGoalCount = this.manager.getStretchGoalCount();
        const stretchGoalsCompleted = this.manager.getStretchGoalsCompleted();

        this._updateStats(this.statComplete, completedProjects, totalProjects);
        this._updateStats(this.statProgress, mandatoryTaskCompleted, mandatoryTaskCount);
        this._updateStats(this.statStretch, stretchGoalsCompleted, stretchGoalCount);

        this._updateProgress(completedProjects, totalProjects);

        this._updateBreakdown(this.breakdownComplete, completedProjects);
        this._updateBreakdown(this.breakdownProgress, inProgressProjects);
        this._updateBreakdown(this.breakdownIncomplete, notStartedProjects);

        this._updateRequirements(this.requirementMandatory, mandatoryTaskCompleted, mandatoryTaskCount);
        this._updateRequirements(this.requirementStretch, stretchGoalsCompleted, stretchGoalCount);


    }

    _updateStats(container, completed, count) {
        const valueElement = container.querySelector(".dashboard__stat-value");

        if (container === this.statComplete) {
            valueElement.innerHTML = `${completed}/${count}`;
        }
        else {
            const percent = ((completed / count) * 100);
            valueElement.innerHTML = (Math.round(percent * 10) / 10) + '%';
        }
    }

    _updateProgress(completed, count) {

        const span = this.projectProgressHeading.querySelector("span");
        span.innerHTML = `${completed} / ${count}`;

        const fill = this.projectProgressBar.querySelector(".fill");
        fill.style.width = ((completed / count) * 100) + '%';

    }

    _updateBreakdown(statElement, value) {
        const valueElement = statElement.querySelector(".dashboard__breakdown-value");
        valueElement.innerHTML = value;
    }

    _updateRequirements(reqElement, completed, count) {
        const span = reqElement.querySelector("span");
        span.innerHTML = `${completed} / ${count}`;

        const fill = reqElement.querySelector(".fill");
        fill.style.width = ((completed / count) * 100) + '%';
    }
}