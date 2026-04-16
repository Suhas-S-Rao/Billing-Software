let appData;
let licenceInputValue = "";
let rememberUsername = false;
async function getData() {
    appData = await window.electronAPI.app.getAppData();
    if (appData.rememberUsername) {
        document.getElementById("username").value = appData.username;
    }
}
function onInput() {
    document.getElementById("loginError").classList.add("invisible");
}
function onShowPasswordChange(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}
async function onLoginClick() {
    if (document.getElementById("username").value === appData.username && document.getElementById("password").value === appData.password) {
        await window.electronAPI.app.loginSuccess();
    } else {
        document.getElementById("loginError").classList.remove("invisible");
    }
}
function onForgotPasswordClick() {
    document.getElementById("forgotScreen").classList.remove("hidden");
    document.getElementById("loginScreen").classList.add("hidden");
    onLicenceInput("");
}
function showLoginScreen() {
    getData();
    document.getElementById("forgotScreen").classList.add("hidden");
    document.getElementById("resetScreen").classList.add("hidden");
    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("password").value = "";
}
function onLicenceInput(val) {
    document.getElementById("licenceError").classList.add("invisible");

    const raw = val
        .replace(/[^a-zA-Z0-9]/g, "")
        .toUpperCase()
        .substring(0, 16);
    licenceInputValue = raw;
    const fmt = raw.match(/.{1,4}/g)?.join("-") || "";
    document.getElementById("licenceSpaceText").innerText = fmt;
    document.getElementById("licencePlaceholder").innerText = "XXXX-XXXX-XXXX-XXXX".slice(fmt.length);
    const input = document.getElementById("licenceInput");
    if (input.value !== fmt) {
        input.value = fmt;
    }
}
function onVerifyLicenceClick() {
    if (licenceInputValue === appData.licence) {
        const reset = document.getElementById("resetScreen");
        const forgot = document.getElementById("forgotScreen");

        reset.classList.remove("hidden");
        forgot.classList.add("hidden");

        requestAnimationFrame(() => {
            document.querySelectorAll(".overflow-y-auto").forEach((el) => {
                el.scrollTop = 0;
            });

            window.scrollTo(0, 0);
        });
    } else {
        document.getElementById("licenceError").classList.remove("invisible");
    }
}
function onCredentialInput() {
    document.getElementById("resetError").classList.add("invisible");
}
async function onResetSaveClick() {
    const username = document.getElementById("resetUsername").value;
    const password = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    let error = "";
    if (username.length < 3) {
        error = "Username must be at least 3 characters";
    } else if (password.length < 6) {
        error = "Password must be at least 6 characters";
    } else if (password !== confirmPassword) {
        error = "New password and confirm password do not match.";
    }
    if (error !== "") {
        let resetError = document.getElementById("resetError");
        resetError.classList.remove("invisible");
        resetError.innerText = error;
        return;
    } else {
        const reset = await window.electronAPI.app.resetLoginData({ username: username, password: password, rememberUsername: rememberUsername });
        if (reset) {
            showLoginScreen();
        }
    }
}
function onRememberUsernameChange(val) {
    rememberUsername = val;
}
function onKeyDown(screen, key) {
    if (key === "Enter") {
        if (screen === "loginScreen") {
            onLoginClick();
        } else if (screen === "forgotScreen") {
            onVerifyLicenceClick();
        } else if (screen === "resetScreen") {
            onResetSaveClick();
        }
    }
}
getData();

document.addEventListener("DOMContentLoaded", () => {
    // =============================
    // CLICK EVENTS (delegation)
    // =============================
    document.addEventListener("click", (e) => {
        // Login
        if (e.target.closest("#loginBtn")) return onLoginClick();

        // Forgot password
        if (e.target.closest("#forgotPasswordBtn")) return onForgotPasswordClick();

        // Verify licence
        if (e.target.closest("#verifyLicenceBtn")) return onVerifyLicenceClick();

        // Back to login (both places)
        if (e.target.closest("#backToLoginBtn")) return showLoginScreen();

        // Reset save
        if (e.target.closest("#resetSaveBtn")) return onResetSaveClick();

        // Toggle password
        if (e.target.closest("#togglePassword")) return onShowPasswordChange("password");
        if (e.target.closest("#toggleNewPassword")) return onShowPasswordChange("newPassword");
        if (e.target.closest("#toggleConfirmPassword")) return onShowPasswordChange("confirmPassword");
    });
    // =============================
    // INPUT EVENTS
    // =============================
    document.addEventListener("input", (e) => {
        const target = e.target;
        const id = target.id;

        if (!id) return;

        switch (id) {
            case "username":
            case "password":
                return onInput();

            case "licenceInput":
                return onLicenceInput(target.value);

            case "resetUsername":
            case "newPassword":
            case "confirmPassword":
                return onCredentialInput();
        }
    });

    // =============================
    // CHANGE EVENTS
    // =============================
    document.addEventListener("change", (e) => {
        const id = e.target.id;
        if (!id) return;
        if (id === "rememberUsername") {
            return onRememberUsernameChange(e.target.checked);
        }
    });

    // =============================
    // CHANGE EVENTS
    // =============================
    document.addEventListener("keydown", (e) => {
        const screen = document.getElementById("loginScreen").classList.contains("hidden") === false ? "loginScreen" : document.getElementById("forgotScreen").classList.contains("hidden") === false ? "forgotScreen" : "resetScreen";
        onKeyDown(screen, e.key);
    });
});
