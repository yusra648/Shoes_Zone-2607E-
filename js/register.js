$(document).ready(function(){
    $('#submit').submit(function(e){
    e.preventDefault();
         let name = $('#name').val().trim();
         let email = $('#email').val().trim();
          let pass =  $('#pass').val().trim();

         if(name === "" || email === "" ||pass === ""){
            alert("Please First fill all details");
         }

          let users = JSON.parse(localStorage.getItem("users")) || []
         users.push({
            name ,
            email,
            pass
         });
         localStorage.setItem('users',JSON.stringify(users));
         window.location.href = 'login.html';

    })
})