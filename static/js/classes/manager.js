import Project from './project.js';

export default class Manager extends EventTarget {

    constructor(data = {}) {
        super();
        
        this.projects = (data.projects || []).map(
            (projectData) => new Project(projectData)
        );

        this.phases = data.phases;
    }

    // Singleton pattern, retrive the instance of the Manager.
    // If not found, create a new manager with the saved data if present, or no data if not present.
    static getInstance() {
        if (!Manager._instance) {
            const savedData = localStorage.getItem('managerState');
            const parsedData = savedData ? JSON.parse(savedData) : {};
            Manager._instance = new Manager(parsedData);
        }
        return Manager._instance;
    }

    // Initialize Manager
    // If the manager data is not present, load new data from the template.
    async initialize() {
        // Only load template if no saved data exists
        if (!localStorage.getItem("managerState")) {
            await this.loadTemplate();
            this.save();
        }
    }

    // Load default template
    async loadTemplate() {
        const response = await fetch("./project-data.json");

        if (!response.ok) {
            throw new Error("Fail to load project data project-data.json.");
        }

        const data = await response.json();

        this.projects = data.projects.map(
            projectData => new Project(projectData)
        );

        this.phases = Object.fromEntries(
            (data.curriculumPhases || []).map(
                phase => [phase.id, phase]
            )
        );
    }

    save() {
        localStorage.setItem("managerState", JSON.stringify(this));
    }
    
    notifyChange() {
        this.save();
        this.dispatchEvent(new Event("change"));
    }

    /**
     * 
     * @param {Number} projectId The project Id
     * @returns The project class
     */
    getProject(projectId) {

        const project = this.projects.find(
            project => String(project.id) === String(projectId)
        );

        return project;
    }

    /**
     * 
     * @param {Number} phaseId The phase Id
     * @returns The phase data
     */
    getPhase(phaseId) {

        return this.phases[phaseId];
    }

    updateTaskStatus(projectId, taskId, status) {
        const project = this.getProject(projectId);

        if (!project) return false;

        const statusMap = {
            "complete": "Complete",
            "in-progress": "In Progress",
            "not-started": "Not Started"
        }

        const newStatus = statusMap[status];

        if (!newStatus) return false;

        const task = project.getTask(taskId);

        if (!task) return false;

        task.status = newStatus;
        project.update();
        this.notifyChange();

        return true;
    }

    getMandatoryTaskCount() {
        return this.projects.reduce((sum, item) => sum + item.getRequirementCount(), 0);
    }

    getMandatoryTasksCompleted() {
        return this.projects.reduce((sum, item) => sum + item.getRequirementsCompleted(), 0);
    }

    getStretchGoalCount() {
        return this.projects.reduce((sum, item) => sum + item.getStretchGoalCount(), 0);
    }

    getStretchGoalsCompleted() {
        return this.projects.reduce((sum, item) => sum + item.getStretchGoalsCompleted(), 0);
    }

    async resetData() {
        await this.loadTemplate();
    }

    
}
