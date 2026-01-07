//-------------firebase-----------

//-------------references----------
var notifyBtn = document.getElementById('notifyBtn');
var email = document.getElementById('email');

//-------------functions------------
function notifyMe(){
  const refdb = ref(db)
  set(ref(db, "Emails/"), {
    Email: email.value
  })
  .then(()=>{
     document.getElementById('notification').classList.add('active');
  })
  .catch((error)=>{
    alert(error);
  })
}
notifyBtn.addEventListener('click', notifyMe)
