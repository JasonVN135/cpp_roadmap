export default class Project {
    constructor(data = {}) {
        this.id = data.id;
        this.name = data.name;
        this.status = data.status;
        this.difficulty = data.difficulty;
    }

    // Method name (no function keyword needed)
    greet() {

    }
}