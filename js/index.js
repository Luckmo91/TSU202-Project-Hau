// let isLogin = localStorage.getItem("isLogin");
// if (!isLogin) {
//     location.href ="login.html";
// }


let btnLogout = document.getElementById("btn-logout");

btnLogout.addEventListener("click", () => {
    if (confirm("Bạn có chắc chắn muốn Logout không ?")) {
        localStorage.removeItem("isLogin");
        window.location.href = "pages/login.html"
    }
});