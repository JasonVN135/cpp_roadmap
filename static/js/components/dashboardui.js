export default class DashboardUI {

    /**
     * 
     * @param {HTMLElement} element 
     */
    constructor(element) {
        this.element = element; // HTML Dashboard

        this.statComplete = element.querySelector("dashboard__stat--completed");

    }
}