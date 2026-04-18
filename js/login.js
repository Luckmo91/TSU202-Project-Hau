window.addEventListener("resize", function(){
  let h2Update = document.getElementsByTagName("h2")[0];///chọn thẻ h2 đầu tiên

  if (window.innerWidth <= 576){
     h2Update.innerText = "Đăng nhập tài khoản để sử dụng dịch vụ";
  }else {
    h2Update.innerText= "Đăng nhập tài khoản để sử dụng hệ thống quản lý";
  }
})
// let email = document.getElementById("email");
// let password = document.getElementById("password");
let form = document.getElementById("form-register");

form.addEventListener("submit" , function(event){
  event.preventDefault();
  let emailValue = form.email.value.trim();
  let passValue = form.password.value.trim();
  let users = JSON.parse(localStorage.getItem("users")) || []; //// vào localStorage tìm dữ liệu
  /////email không để trống ///
  if (emailValue === ""){
     alert("Hãy nhập email đăng ký");
     return;
  }
  ////mật khẩu không để trống///
  if (passValue === ""){
   alert("Hãy nhập mật khẩu");
   return;
  }
  // 3. Kiểm tra nếu chưa có bất kỳ dữ liệu nào (Local Storage trống)
  if (users.length === 0) {
    alert("Hệ thống chưa có tài khoản nào. Hãy đăng ký tài khoản!");
    return; 
}
////////////////////////Kiểm tra khi có dữ liệu/////////////////
  let checkLogin = users.some((u) => {    ///duyệt phần tử trong mảng
      return u.email === emailValue && u.password === passValue;
    });
    if (checkLogin == true) {
        let isLogin = true;
        localStorage.setItem("isLogin", JSON.stringify(isLogin));
        alert("Đăng nhập thành công!");
        location.href ="../index.html";
    } else {
      alert("Email hoặc mật khẩu không chính xác!");
    }

});