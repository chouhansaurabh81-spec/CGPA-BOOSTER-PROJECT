// CHECK LOGIN ON PAGE LOAD
window.onload = function () {
    let loggedIn =
        localStorage.getItem("loggedIn");

    if (loggedIn === "true") {

        document.getElementById("loginPage")
            .style.display = "none";

        document.getElementById("mainApp")
            .style.display = "block";

        addRow();
    }
};
// REGISTER FUNCTION
function registerUser() {
    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    if (username === "" || password === "") {

        document.getElementById("message")
            .innerText = "Please fill all fields";
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    document.getElementById("message")
        .innerText =
        "Registration Successful! Now Login.";
}

// LOGIN FUNCTION
function login() {

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;


    let savedUsername =
        localStorage.getItem("username");

    let savedPassword =
        localStorage.getItem("password");

    // NO ACCOUNT
    if (savedUsername === null ||
        savedPassword === null) {

        document.getElementById("message")
            .innerText =
            "No account found! Please Register First.";

        return;
    }

    // LOGIN SUCCESS

    if (username === savedUsername &&
        password === savedPassword) {

        localStorage.setItem("loggedIn", "true");


        document.getElementById("loginPage")
            .style.display = "none";

        document.getElementById("mainApp")
            .style.display = "block";
        
        addRow();
    }

    else {

        document.getElementById("message")
            .innerText =
            "Invalid Username or Password";
    }
}

// LOGOUT

function logout() {

    localStorage.removeItem("loggedIn");

    location.reload();
}



// ADD SUBJECT ROW

function addRow() {

    let table =
        document.getElementById("table");

    let row = table.insertRow();


    row.innerHTML = `

        <td>
            <input type="text"
                   placeholder="Subject">
        </td>

        <td>
            <input type="number"
                   class="credit"
                   min="1"
                   placeholder="Credits">
        </td>

        <td>

            <select class="grade">

                <option value="10">O</option>
                <option value="9">A+</option>
                <option value="8">A</option>
                <option value="7">B+</option>
                <option value="6">B</option>
                <option value="5">C</option>
                <option value="0">F</option>

            </select>

        </td>

        <td>

            <button onclick="removeRow(this)">
                X
            </button>

        </td>
    `;
}



// REMOVE ROW

function removeRow(btn) {

    btn.parentElement.parentElement.remove();
}



// CALCULATE CGPA

function calculateCGPA() {

    let credits =
        document.querySelectorAll(".credit");

    let grades =
        document.querySelectorAll(".grade");


    let totalCredits = 0;

    let totalPoints = 0;


    for (let i = 0; i < credits.length; i++) {

        let credit =
            Number(credits[i].value);

        let grade =
            Number(grades[i].value);


        if (credit > 0) {

            totalCredits += credit;

            totalPoints += credit * grade;
        }
    }


    if (totalCredits === 0) {

        document.getElementById("result")
            .innerText = "Enter valid data!";

        return;
    }


    let cgpa =
        totalPoints / totalCredits;


    let percentage =
        (cgpa - 0.75) * 10;


    document.getElementById("result")
        .innerHTML =

        `
        CGPA: ${cgpa.toFixed(2)}
        <br>
        Percentage: ${percentage.toFixed(2)}%
        `;
}