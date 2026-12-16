const routes = {};

export function addRoute(path, callback) {
    routes[path] = callback;
}

export function navigate(path) {
    window.location.hash = path;
}

export function handleRoute() {
    const path = window.location.hash.slice(1) || "home";

    const route = path.split("/")[0];

    if (routes[route]) {
        routes[route]();
    } else {
        routes["not-found"]();
    }
}

export function initRouter() {
    window.addEventListener("hashchange", handleRoute);
    handleRoute();
}