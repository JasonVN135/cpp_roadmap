export function setToggleSidebarButton() {
    const toggleButton = document.getElementById("toggle-sidebar-button");

    toggleButton.addEventListener("click", () => {

        const sidebar = document.getElementById("sidebar");
        
        if (!sidebar.classList.contains("hide")) {

            changeToggleIcon(toggleButton, false);    
        }
        else {
            changeToggleIcon(toggleButton, true);
        }
        sidebar.classList.toggle("hide");

        const main = document.querySelector("main");
        main.classList.toggle("expand");
    });
}

function changeToggleIcon(button, opening) {
    const span = button.querySelector(".icon-btn");

    if (opening) {
        button.title = "Collapse Sidebar";
        span.classList.remove("icon-btn--open-sidebar");
        span.classList.add("icon-btn--close-sidebar");
    }
    else {
        button.title = "Open Sidebar";
        span.classList.remove("icon-btn--close-sidebar");
        span.classList.add("icon-btn--open-sidebar");
    }
}