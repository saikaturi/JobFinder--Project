/* ---------------- LOGIN & ROLE REDIRECT ---------------- */

function login() {
    const role = document.getElementById("role").value;

    if (role === "seeker") {
        window.location.href = "seeker-dashboard.html";
    } else {
        window.location.href = "employer-dashboard.html";
    }
}

/* ---------------- JOB DATA (FRONTEND ONLY) ---------------- */

const jobs = [
    {
        title: "Frontend Developer",
        location: "Bangalore",
        exp: "1–3 Years",
        skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
        title: "Java Developer",
        location: "Hyderabad",
        exp: "2–4 Years",
        skills: ["Java", "Spring", "Hibernate", "MySQL"]
    },
    {
        title: "Python Developer",
        location: "Remote",
        exp: "0–2 Years",
        skills: ["Python", "Django", "Flask", "REST API"]
    },
    {
        title: "Data Analyst",
        location: "Pune",
        exp: "0–3 Years",
        skills: ["SQL", "Excel", "Python", "Power BI"]
    },
    {
        title: "Data Scientist",
        location: "Bangalore",
        exp: "2–5 Years",
        skills: ["Python", "Machine Learning", "Pandas", "NumPy"]
    },
    {
        title: "SQL Developer",
        location: "Chennai",
        exp: "1–4 Years",
        skills: ["SQL", "PL/SQL", "Joins", "Indexes"]
    },
    {
        title: "DotNet Developer",
        location: "Hyderabad",
        exp: "2–5 Years",
        skills: [".NET", "C#", "ASP.NET", "SQL Server"]
    },
    {
        title: "SAP Developer",
        location: "Mumbai",
        exp: "3–6 Years",
        skills: ["SAP ABAP", "SAP HANA", "FICO"]
    },
    {
        title: "Software Engineer",
        location: "Bangalore",
        exp: "0–2 Years",
        skills: ["DSA", "OOPs", "Git", "Problem Solving"]
    },
    {
        title: "Salesforce Developer",
        location: "Remote",
        exp: "1–4 Years",
        skills: ["Apex", "LWC", "SOQL", "Salesforce"]
    },
    {
        title: "HR Recruiter",
        location: "Delhi",
        exp: "1–3 Years",
        skills: ["Recruitment", "Communication", "ATS", "Screening"]
    }
];

/* ---------------- LOAD JOBS DYNAMICALLY ---------------- */

function loadJobs() {
    const jobList = document.getElementById("jobList");
    if (!jobList) return;

    jobList.innerHTML = "";

    jobs.forEach(job => {
        const skillsText = job.skills.join(", ");

        jobList.innerHTML += `
            <div class="card p-3 mb-3 job-card shadow-sm">
                
                <!-- Job Title -->
                <h5 class="fw-bold mb-1">${job.title}</h5>

                <!-- Skills BELOW role -->
                <p class="text-muted mb-2">
                    <strong>Skills:</strong> ${skillsText}
                </p>

                <!-- Location & Experience -->
                <div class="mb-2">
                    <span class="badge bg-secondary">${job.location}</span>
                    <span class="badge bg-info text-dark">${job.exp}</span>
                </div>

                <!-- Actions -->
                <button class="btn btn-primary btn-sm" onclick="applyJob('${job.title}')">Apply</button>
                <button class="btn btn-outline-secondary btn-sm ms-2" onclick="saveJob('${job.title}')">Save</button>
            </div>
        `;
    });
}

loadJobs();

/* ---------------- JOB SEARCH FILTER ---------------- */

document.addEventListener("keyup", function () {
    let input = document.getElementById("searchInput");
    if (!input) return;

    let filter = input.value.toLowerCase();
    let jobCards = document.getElementsByClassName("job-card");

    for (let job of jobCards) {
        job.style.display = job.innerText.toLowerCase().includes(filter) ? "" : "none";
    }
});

/* ---------------- APPLY JOB MODAL ---------------- */

let selectedJob = "";

function applyJob(job) {
    selectedJob = job;
    document.getElementById("jobTitle").innerText = "Applying for: " + job;

    let modal = new bootstrap.Modal(document.getElementById("applyModal"));
    modal.show();
}

function confirmApply() {
    alert("Applied successfully for " + selectedJob);
}

/* ---------------- SAVE JOB ---------------- */

function saveJob(job) {
    alert(job + " saved successfully!");
}

/* ---------------- LOGIN VALIDATION ---------------- */

function validateLogin() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    login();
}
