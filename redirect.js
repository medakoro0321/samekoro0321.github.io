function redirectWebpage() {
    let nowLocation = window.location.pathname;
    let redirect = "https://lupusrain.work";

    if (nowLocation == "/contact/contact.html") redirect = "https://lupusrain.work/contact/contact";

    window.location.replace(redirectUrl);
}

redirectWebpage();