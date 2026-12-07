// Get saved users
let users = JSON.parse(localStorage.getItem("users")) || [];

// Get saved skills
let skills = JSON.parse(localStorage.getItem("skills")) || [];

// Current logged-in user
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;


// ==========================
// REGISTER
// ==========================

function register() {

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if (name === "" || email === "" || password === "") {
        document.getElementById("registerMessage").innerText =
            "Please fill all fields.";
        return;
    }

    let existingUser = users.find(user => user.email === email);

    if (existingUser) {
        document.getElementById("registerMessage").innerText =
            "Email already registered.";
        return;
    }

    let newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    showLogin();
}


// ==========================
// LOGIN
// ==========================

function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = users.find(
        user => user.email === email && user.password === password
    );

    if (user) {

        currentUser = user;

        localStorage.setItem(
            "currentUser",
            JSON.stringify(user)
        );

        showDashboard();

    } else {

        document.getElementById("loginMessage").innerText =
            "Invalid email or password.";
    }
}


// ==========================
// LOGOUT
// ==========================

function logout() {

    localStorage.removeItem("currentUser");

    currentUser = null;

    document.getElementById("dashboardPage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");
}


// ==========================
// PAGE NAVIGATION
// ==========================

function showRegister() {

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.remove("hidden");
}


function showLogin() {

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");
}


function showDashboard() {

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("dashboardPage")
        .classList.remove("hidden");

    showSection("dashboard");

    updateDashboard();

    showProfile();
}


// ==========================
// SHOW SECTIONS
// ==========================

function showSection(sectionName) {

    let sections = [
        "dashboard",
        "addSkill",
        "searchSkill",
        "profile"
    ];

    sections.forEach(section => {

        document.getElementById(section)
            .classList.add("hidden");

    });

    document.getElementById(sectionName)
        .classList.remove("hidden");

    if (sectionName === "dashboard") {
        updateDashboard();
    }

    if (sectionName === "searchSkill") {
        displaySkills(skills);
    }

    if (sectionName === "profile") {
        showProfile();
    }
}


// ==========================
// ADD SKILL
// ==========================

function addSkill() {

    let skillName =
        document.getElementById("skillName").value;

    let category =
        document.getElementById("skillCategory").value;

    let experience =
        document.getElementById("experience").value;

    let location =
        document.getElementById("location").value;

    let phone =
        document.getElementById("phone").value;

    let description =
        document.getElementById("description").value;


    if (
        skillName === "" ||
        category === "" ||
        experience === "" ||
        location === "" ||
        phone === ""
    ) {

        document.getElementById("skillMessage").innerText =
            "Please fill all required fields.";

        return;
    }


    let newSkill = {

        id: Date.now(),

        userEmail: currentUser.email,

        userName: currentUser.name,

        skillName: skillName,

        category: category,

        experience: experience,

        location: location,

        phone: phone,

        description: description

    };


    skills.push(newSkill);

    localStorage.setItem(
        "skills",
        JSON.stringify(skills)
    );


    alert("Skill saved successfully!");


    document.getElementById("skillName").value = "";
    document.getElementById("skillCategory").value = "";
    document.getElementById("experience").value = "";
    document.getElementById("location").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("description").value = "";


    showSection("dashboard");
}


// ==========================
// SEARCH SKILLS
// ==========================

function searchSkills() {

    let searchText =
        document.getElementById("searchInput")
        .value
        .toLowerCase();


    let filteredSkills = skills.filter(skill =>

        skill.skillName
            .toLowerCase()
            .includes(searchText)

        ||

        skill.category
            .toLowerCase()
            .includes(searchText)

        ||

        skill.location
            .toLowerCase()
            .includes(searchText)
    );


    displaySkills(filteredSkills);
}


// ==========================
// DISPLAY SKILLS
// ==========================

function displaySkills(skillList) {

    let result =
        document.getElementById("skillResults");

    result.innerHTML = "";


    if (skillList.length === 0) {

        result.innerHTML =
            "<p>No skills found.</p>";

        return;
    }


    skillList.forEach(skill => {

        result.innerHTML += `

            <div class="skill-card">

                <h3>${skill.skillName}</h3>

                <p><b>Person:</b> ${skill.userName}</p>

                <p><b>Category:</b> ${skill.category}</p>

                <p><b>Experience:</b> ${skill.experience}</p>

                <p><b>Location:</b> ${skill.location}</p>

                <p><b>About:</b> ${skill.description}</p>

                <p><b>Contact:</b> ${skill.phone}</p>

            </div>

        `;
    });
}


// ==========================
// DASHBOARD
// ==========================

function updateDashboard() {

    document.getElementById("totalUsers")
        .innerText = users.length;

    document.getElementById("totalSkills")
        .innerText = skills.length;


    let mySkillCount = skills.filter(
        skill => skill.userEmail === currentUser.email
    ).length;


    document.getElementById("mySkills")
        .innerText = mySkillCount;


    updateChart();
}


// ==========================
// CHART
// ==========================

function updateChart() {

    let categories = {

        Tailoring: 0,

        Electrical: 0,

        Cooking: 0,

        Carpentry: 0,

        Other: 0
    };


    skills.forEach(skill => {

        if (categories[skill.category] !== undefined) {

            categories[skill.category]++;

        }

    });


    let total = skills.length || 1;


    document.getElementById("tailoringBar").style.width =
        (categories.Tailoring / total * 100) + "%";


    document.getElementById("electricalBar").style.width =
        (categories.Electrical / total * 100) + "%";


    document.getElementById("cookingBar").style.width =
        (categories.Cooking / total * 100) + "%";


    document.getElementById("carpentryBar").style.width =
        (categories.Carpentry / total * 100) + "%";


    document.getElementById("otherBar").style.width =
        (categories.Other / total * 100) + "%";
}


// ==========================
// PROFILE
// ==========================

function showProfile() {

    if (!currentUser) return;


    document.getElementById("profileName")
        .innerText = currentUser.name;

    document.getElementById("profileEmail")
        .innerText = currentUser.email;


    let mySkills = skills.filter(
        skill => skill.userEmail === currentUser.email
    );


    let list =
        document.getElementById("mySkillList");

    list.innerHTML = "";


    if (mySkills.length === 0) {

        list.innerHTML =
            "<p>You have not added any skills yet.</p>";

        return;
    }


    mySkills.forEach(skill => {

        list.innerHTML += `

            <div class="my-skill">

                <h3>${skill.skillName}</h3>

                <p>Category: ${skill.category}</p>

                <p>Experience: ${skill.experience}</p>

                <p>Location: ${skill.location}</p>

                <p>Contact: ${skill.phone}</p>

            </div>

        `;

    });
}


// ==========================
// AUTO LOGIN
// ==========================

if (currentUser) {

    showDashboard();

}