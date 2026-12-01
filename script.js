document.addEventListener("DOMContentLoaded", function () {
    console.log("OCC landing page loaded.");

    var menuBtn = document.getElementById("menuBtn");
    var nav = document.getElementById("nav");
    var loginModal = document.getElementById("loginModal");
    var loginForm = document.getElementById("loginForm");
    var loginMsg = document.getElementById("loginMsg");
    var enrollForm = document.getElementById("enrollForm");
    var enrollReceipt = document.getElementById("enrollReceipt");
    var courseSelect = document.getElementById("courseSelect");
    var contactForm = document.getElementById("contactForm");
    var contactMsg = document.getElementById("contactMsg");

    function openModal() {
        if (!loginModal) return;
        loginModal.classList.add("open");
        loginModal.style.display = "flex";
        if (loginMsg) loginMsg.textContent = "";
        var idInput = document.getElementById("userid");
        if (idInput) idInput.focus();
        console.log("Login modal opened.");
    }

    function closeModal() {
        if (!loginModal) return;
        loginModal.classList.remove("open");
        loginModal.style.display = "none";
        console.log("Login modal closed.");
    }

    document.addEventListener("click", function (e) {
        var target = e.target;

        if (target.id === "navLoginBtn" || target.id === "heroLoginBtn") {
            e.preventDefault();
            openModal();
        }

        if (target.id === "closeModalBtn" || target === loginModal) {
            closeModal();
        }

        var enrollBtn = target.closest(".enroll-select-btn");
        if (enrollBtn) {
            var chosenCourse = enrollBtn.getAttribute("data-course");
            if (courseSelect && chosenCourse) {
                courseSelect.value = chosenCourse;
            }
            var enrollSection = document.getElementById("enroll");
            if (enrollSection) {
                enrollSection.scrollIntoView({ behavior: "smooth" });
            }
            console.log("Selected program for enrollment:", chosenCourse);
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && loginModal && loginModal.classList.contains("open")) {
            closeModal();
        }
    });

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", function () {
            nav.classList.toggle("show");
            console.log("Mobile menu toggled.");
        });

        var links = nav.querySelectorAll("a");
        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener("click", function () {
                nav.classList.remove("show");
            });
        }
    }

    if (enrollForm) {
        enrollForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var lastName = document.getElementById("lastName").value.trim();
            var firstName = document.getElementById("firstName").value.trim();
            var studentType = document.getElementById("studentType").value;
            var course = courseSelect ? courseSelect.value : "";
            var yearLevel = document.getElementById("yearLevel").value;
            var refCode = "OCC-2026-" + Math.floor(10000 + Math.random() * 90000);

            if (enrollReceipt) {
                enrollReceipt.style.display = "block";
                enrollReceipt.innerHTML =
                    "<strong>Pre-Enrollment Application Submitted!</strong><br>" +
                    "Reference No.: <strong>" + refCode + "</strong><br>" +
                    "Applicant: " + firstName + " " + lastName + " (" + studentType + ")<br>" +
                    "Program: " + course + " (" + yearLevel + ")<br>" +
                    "Please present this reference number at the OCC Registrar's Office for document verification.";
            }

            console.log("Pre-enrollment submitted:", refCode, firstName + " " + lastName, course);
            enrollForm.reset();
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var role = document.getElementById("role").value;
            var userid = document.getElementById("userid").value.trim();
            var password = document.getElementById("password").value;

            if (!userid || !password) {
                loginMsg.style.color = "#b03a2e";
                loginMsg.textContent = "Please enter both ID number and password.";
                console.warn("Login failed: missing ID number or password.");
                return;
            }

            loginMsg.style.color = "#1e8449";
            loginMsg.textContent = "Checking " + role + " account (" + userid + ")...";
            console.log("Login attempt:", role, userid);

            setTimeout(function () {
                loginMsg.textContent = "Welcome, " + role + " (" + userid + ").";
                console.log("Login success:", role, userid);
            }, 900);
        });
    }

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var name = document.getElementById("name").value.trim();
            var dept = document.getElementById("dept").value;

            if (contactMsg) {
                contactMsg.style.color = "#1e8449";
                contactMsg.textContent = "Thank you, " + name + ". Your inquiry for " + dept + " has been recorded.";
            }

            console.log("Inquiry sent:", name, dept);
            contactForm.reset();
        });
    }
});