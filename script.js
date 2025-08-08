document.getElementById('post').addEventListener('submit',function(e){
    e.preventDefault();
    document.querySelectorAll('.error-message').forEach(span => span.textContent = "");
    document.querySelectorAll('input, select').forEach(el => el.classList.remove('error'));

    const Fname = document.getElementById('Fname');
    const Lname = document.getElementById('Lname');
    const email = document.getElementById('Email');
    const age = document.getElementById('age');
    const gender = document.getElementById('gender');
    const role = document.getElementById('role');

    let valid = true;

    [Fname,Lname,email,age,gender,role].forEach(el => el.classList.remove('error'));

    if (Fname.value.length < 3 || !/^[a-zA-Z\s]+$/.test(Fname.value)) {
        document.getElementById('FnameError').textContent = "First name must be at least 3 letters.";
        Fname.classList.add('error');
        valid = false;
    }

    if (Lname.value.length < 1 || !/^[a-zA-Z\s]+$/.test(Lname.value)) {
        document.getElementById('LnameError').textContent = "Please enter the last name.";
        Lname.classList.add('error');
        valid = false;
    }

    const emailpattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
    if (!emailpattern.test(email.value)) {
        document.getElementById('EmailError').textContent = "Enter a valid email.";
        email.classList.add('error');
        valid = false;
    }

    if (parseInt(age.value) < 18) {
        document.getElementById('AgeError').textContent = "Age must be 18 or above.";
        age.classList.add('error');
        valid = false;
    }

    if (!gender.value) {
        document.getElementById('GenderError').textContent = "Please select a gender.";
        gender.classList.add('error');
        valid = false;
    }

    if (!role.value) {
        document.getElementById('RoleError').textContent = "Please select a role.";
        role.classList.add('error');
        valid = false;
    }

    if (valid) {
        alert("Registration Successful!");
        this.reset();
    }
});