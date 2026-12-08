async function loadComponent(id, file) {
    console.log("Loading:", file);

    const response = await fetch(file);

    console.log("Status:", response.status);

    const html = await response.text();

    document.getElementById(id).innerHTML = html;
}

loadComponent("header-placeholder", "components/header.html");
loadComponent("footer-placeholder", "components/footer.html");