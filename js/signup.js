let users = JSON.parse(localStorage.getItem("users")) || [];
let lastName = document.getElementById("lastname");
let firstName = document.getElementById("firstname");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirm = document.getElementById("confirm");
let term = document.getElementById("term");
let form = document.getElementById("form-register");

form.addEventListener("submit", function(event){
   event.preventDefault();
   let lastNameValue = form.lastName.value.trim();
   let firstNameValue = form.firstName.value.trim();
   let emailValue = form.email.value.trim();
   let passValue = form.password.value.trim();
   let confirmValue = form.confirm.value.trim();
   let checkEmail = users.some(function(u){
      return u.email === emailValue ;
   });
   if (checkEmail === true){
      alert("Email trùng không đăng ký được!");
      return;
   } 
   
   ///họ tên không để trống ///
   if (lastNameValue === "" || firstNameValue === ""){
    alert("Hãy nhập họ tên đăng ký");
    return;
   } 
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
   /////mật khẩu phải từ 8 ký tự trở lên ///
   if (passValue.length < 8){
    alert("Mật khẩu phải có ít nhất 8 ký tự");
    return;
   }
   /// mật khẩu xác nhận không để trống ///
   if (confirmValue === ""){
      alert("Hãy nhập mật khẩu xác nhận");
      return;
     }
   /// mật khẩu không trùng khớp ///
   if (passValue !== confirmValue ){
      alert("Mật khẩu không trùng khớp");
      return;
     }
  if (!term.checked) {
      alert("Hãy đồng ý với điều khoản");
      return;
   }
   alert("Đăng ký thành công ");

   const newuser = {
      lastname:lastNameValue,
      firstName:firstNameValue,  
      email: emailValue,
      password: passValue,
      confirm: confirmValue
     }
    users.push(newuser);

     localStorage.setItem("users",JSON.stringify(users));
     location.href = "login.html";
   
})