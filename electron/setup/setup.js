let currentStep = 1;
let progressStep = 1;
let liceneceNumber = "L8F3K2X99A7BX1P8";
let confirmPassword = "";
let formData = {
    invoicePrefix: "",
    licence: "",
    username: "",
    password: "",
    invoiceFormat: "",
    agreedToTerms: false,
    dbChoice: "",
    rememberUsername: false,
};
let checks;

const progressPercentage = {
    1: 3,
    2: 14,
    3: 31,
    4: 40,
    5: 68,
    6: 90,
    7: 100,
};
const newDate = new Date();
const year = newDate.getFullYear();
const month = newDate.getMonth() + 1;
const monthName = newDate.toLocaleString("en-GB", { month: "short" }).toUpperCase();
const monthDigit = month.toString().padStart(2, "0");
const date = newDate.getDate().toString().padStart(2, "0");
const steps = [
    {
        id: 1,
        title: "Start",
        icon: "ri-play-line",
        header: "System Ready",
        description: "Welcome! Click Continue to start installation.",
    },
    {
        id: 2,
        title: "Terms",
        icon: "ri-file-shield-2-line",
        header: "Terms & Privacy",
        description: "Read and accept the licence agreement.",
    },
    {
        id: 3,
        title: "Licence",
        icon: "ri-key-2-line",
        header: "Licence Key",
        description: "Your unique 16-digit activation code.",
    },
    {
        id: 4,
        title: "System",
        icon: "ri-database-2-line",
        header: "System Config",
        description: "Verifying your system configuration before setup",
    },
    {
        id: 5,
        title: "Invoice",
        icon: "ri-ruler-2-line",
        header: "Invoice Format",
        description: "Select how IDs are generated.",
    },
    {
        id: 6,
        title: "Admin",
        icon: "ri-user-settings-line",
        header: "Account",
        description: "Set username and password.",
    },
    {
        id: 7,
        title: "Ready",
        icon: "ri-airplay-line",
        header: "You're all set!",
        description: "Deyaka has been successfully installed and is ready to use.",
    },
];
const dbOptionsKey = ["existing", "upload", "new"];
const checkItems = [
    {
        key: "portOpen",
        label: "Required port is available",
        failColor: "text-red-400",
    },
    {
        key: "dbExists",
        label: "Existing database detected",
        failColor: "text-slate-400",
    },
    {
        key: "diskOk",
        label: "Sufficient storage available",
        failColor: "text-red-400",
    },
    {
        key: "write",
        label: "Permission to read and write",
        failColor: "text-red-400",
    },
    {
        key: "folder",
        label: "Application folder ready",
        failColor: "text-red-400",
    },
];
const systemDetails = [
    {
        key: "os",
        label: "OS Version",
    },
    {
        key: "ram",
        label: "RAM",
    },
    {
        key: "storage",
        label: "Available Storage",
    },
    {
        key: "deviceId",
        label: "Device Id",
    },
    {
        key: "cpu",
        label: "CPU",
    },
];

function isInvoiceLocked() {
    return formData.dbChoice === "existing" || formData.dbChoice === "upload";
}
function getFinancialYear() {
    let startYear, endYear;
    if (month >= 4) {
        startYear = year;
        endYear = year + 1;
    } else {
        startYear = year - 1;
        endYear = year;
    }
    return `${String(startYear).slice(-2)}-${String(endYear).slice(-2)}`;
}
function getErrors() {
    const username = formData.username.trim();
    const password = formData.password.trim();
    const hasUsername = username.length > 0;
    const hasPassword = password.length > 0;
    return {
        username: !hasUsername && hasPassword ? "Username is required when password is set" : hasUsername && username.length < 3 ? "Username must be at least 3 characters" : "",
        password: !hasPassword && hasUsername ? "Password is required when username is set" : hasPassword && password.length < 6 ? "Password must be at least 6 characters" : "",
        confirmPassword: hasPassword && confirmPassword.trim() !== password ? "Password and confirm password do not match." : "",
    };
}

function closeError() {
    document.getElementById("licenceError").classList.add("hidden");
}
async function handleNext() {
    if (currentStep === 3 && formData.licence !== liceneceNumber) {
        document.getElementById("licenceError").classList.remove("hidden");
        document.getElementById("licenceSpaceText").innerText = "";
        document.getElementById("licencePlaceholder").innerText = "XXXX-XXXX-XXXX-XXXX";
        document.getElementById("licenceInput").value = "";
        updateField("licence", "");
        return;
    } else if (currentStep === 3 && formData.licence === liceneceNumber) {
        document.getElementById("licenceError").classList.add("hidden");
    }
    if (currentStep < steps.length) {
        currentStep++;
    } else {
        await window.electronAPI.app.saveAppData(formData);
    }
    render();
    scrollAllToTop();
}
function handleBack() {
    if (currentStep > 1) {
        currentStep--;
    }
    render();
    scrollAllToTop();
}
function scrollAllToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const scrollables = document.querySelectorAll(".overflow-y-auto");
    scrollables.forEach((el) => {
        el.scrollTo({ top: 0, behavior: "smooth" });
    });
}
function updateField(field, value) {
    formData[field] = value;
    renderFooter();
}
function render() {
    renderSidebar();
    renderHeader();
    renderContent();
    renderFooter();
}
function onAgreeTerms(val) {
    updateField("agreedToTerms", val);
}
function onLicenceInput(val) {
    const raw = val
        .replace(/[^a-zA-Z0-9]/g, "")
        .toUpperCase()
        .substring(0, 16);
    updateField("licence", raw);
    updateLicence(raw);
}
function updateLicence(val) {
    const fmt = val.match(/.{1,4}/g)?.join("-") || "";
    document.getElementById("licenceSpaceText").innerText = fmt;
    document.getElementById("licencePlaceholder").innerText = "XXXX-XXXX-XXXX-XXXX".slice(fmt.length);
    const input = document.getElementById("licenceInput");
    if (input.value !== fmt) {
        input.value = fmt;
    }
}
const invoiceFormatExample = {
    SEQ: "0001",
    YEAR: `${year}-0001`,
    FY: `${getFinancialYear()}-0001`,
    MY: `${monthDigit}-${year}-0001`,
    DATE: `${date}-${monthDigit}-${year}-0001`,
    FYM: `${getFinancialYear()}-${monthName}-0001`,
    UUID: "550E84B0",
};
function onInvoicePrefixInput(val) {
    const value = val.substring(0, 5).toUpperCase();
    updateField("invoicePrefix", value);
    document.getElementById("invoicePrefixInput").value = value;
    Object.keys(invoiceFormatExample).forEach((code) => {
        updateInvoiceFormatExample(code);
    });
}
function onInvoiceFormatClick(code) {
    updateField("invoiceFormat", code);
    Object.keys(invoiceFormatExample).forEach((key) => {
        document.getElementById("invoiceFormat-row-" + key).classList.remove("bg-indigo-50/70");
        document.getElementById("invoiceFormat-" + key + "-checkbox").checked = false;
    });
    document.getElementById("invoiceFormat-row-" + code).classList.add("bg-indigo-50/70");
    document.getElementById("invoiceFormat-" + code + "-checkbox").checked = true;
}
function updateInvoiceFormatExample(code) {
    document.getElementById("invoiceFormat-" + code + "-Example").innerText = (formData.invoicePrefix ? formData.invoicePrefix + "-" : "") + invoiceFormatExample[code];
}
function onUsernameInput(val) {
    document.getElementById("usernameInput").value = val;
    updateField("username", val);
    updateErrors();
}
function onPasswordInput(val) {
    document.getElementById("newPasswordInput").value = val;
    updateField("password", val);
    updateErrors();
}
function applyErrorStyles(element, messageElement, message) {
    const hasError = message.length !== 0;
    element.classList.toggle("border-red-400", hasError);
    element.classList.toggle("focus:ring-red-400", hasError);
    element.classList.toggle("border-slate-200", !hasError);
    element.classList.toggle("focus:ring-indigo-500", !hasError);
    messageElement.classList.toggle("hidden", !hasError);
    messageElement.innerText = message;
}
function updateErrors() {
    const nameInput = document.getElementById("usernameInput");
    const passInput = document.getElementById("newPasswordInput");
    const conPassInput = document.getElementById("confirmPasswordInput");
    const nameErrorMsg = document.getElementById("usernameErrorMsg");
    const passErrorMsg = document.getElementById("passwordErrorMsg");
    const conPassErrorMsg = document.getElementById("confirmPasswordErrorMsg");
    applyErrorStyles(nameInput, nameErrorMsg, getErrors().username);
    applyErrorStyles(passInput, passErrorMsg, getErrors().password);
    applyErrorStyles(conPassInput, conPassErrorMsg, getErrors().confirmPassword);
}
function onShowPasswordChange(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}
function onRememberUsernameChange(val) {
    updateField("rememberUsername", val);
}
function onConfirmPasswordInput(val) {
    confirmPassword = val;
    updateErrors();
}
function onDatabaseSetupChange(value) {
    updateField("dbChoice", value);
    dbOptionsKey.forEach((key) => {
        const isSelected = key === value;
        const databaseSetupOpt = document.getElementById("databaseSetup-" + key);
        databaseSetupOpt.classList.toggle("border-indigo-600", isSelected);
        databaseSetupOpt.classList.toggle("bg-indigo-50", isSelected);
        databaseSetupOpt.classList.toggle("border-slate-200", !isSelected);
        document.getElementById("databaseSetupInput-" + key).checked = isSelected;
    });
    document.getElementById("dbWarningMsg").classList.toggle("hidden", !(checks.dbExists && (value === "upload" || value === "new")));
}
function renderSidebar() {
    const nav = document.getElementById("sideMenu");
    nav.innerHTML = steps
        .map(
            (step, i) => `
                <div class="flex items-center space-x-4">
                    <div class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${i + 1 <= currentStep ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "bg-white text-slate-400 border border-slate-200"}">
                    ${i + 1 < currentStep ? "<i class='ri-check-line text-lg'></i>" : `<i class="${step.icon} text-lg"></i>`}
                    </div>
                    <div>
                        <p class="text-xs font-bold uppercase tracking-widest ${i + 1 === currentStep ? "text-indigo-600" : "text-slate-400"}"> Step ${i + 1} </p>
                        <p class="text-sm font-semibold ${i + 1 === currentStep ? "text-slate-900" : "text-slate-500"}"> ${step.title} </p>
                    </div>
                </div>
            `,
        )
        .join("");
}
function renderHeader() {
    const step = steps.find((s) => s.id === currentStep);
    const header = document.getElementById("stepHeader");
    header.innerHTML = `<h2 class="text-3xl font-extrabold tracking-tight mb-3">${step.header}</h2><p class="text-slate-500 text-lg">${step.description}</p>`;
}
function renderContent() {
    for (let i = 1; i <= 6; i++) {
        if (i !== currentStep) {
            const step = document.getElementById("step-" + i);
            step.classList.remove("flex");
            step.classList.add("hidden");
        }
    }
    if (currentStep === 1) {
        const step1 = document.getElementById("step-1");
        step1.classList.remove("hidden");
        step1.classList.add("flex");
    } else if (currentStep === 2) {
        const step2 = document.getElementById("step-2");
        step2.classList.remove("hidden");
        step2.classList.add("flex");
        document.getElementById("termsCheckBox").checked = formData.agreedToTerms;
        document.getElementById("progress-bar-container").classList.remove("hidden");
    } else if (currentStep === 3) {
        const step3 = document.getElementById("step-3");
        step3.classList.remove("hidden");
        step3.classList.add("flex");
        updateLicence(formData.licence);
    } else if (currentStep === 4) {
        const step4 = document.getElementById("step-4");
        step4.classList.remove("hidden");
        step4.classList.add("flex");
        document.getElementById("systemDetails").innerHTML = systemDetails
            .map(
                (item) =>
                    `
                        <div class="flex justify-between w-full">
                            <span class="text-slate-500 w-[40%]">${item.label}</span>
                            <span class="font-semibold text-slate-800 w-[60%] text-wrap overflow-hidden wrap-break-word">${system[item.key]} ${item.key === "storage" ? "GB Free" : item.key === "ram" ? "GB" : ""}</span>
                        </div>
                    `,
            )
            .join("");
        document.getElementById("checkList").innerHTML = checkItems
            .map(
                (item) =>
                    `<div class="flex items-center gap-2">
                        ${checks[item.key] ? `<i class="ri-check-line text-green-500"></i>` : `<i class='ri-close-line ${item.failColor}'></i>`}
                        <span class="text-slate-600 text-sm">${item.label}</span>
                    </div>`,
            )
            .join("");
        if (checks.dbExists && (formData.dbChoice === "upload" || formData.dbChoice === "new")) {
            document.getElementById("dbWarningMsg").classList.remove("hidden");
        }
        if (!checks.dbExists) {
            document.getElementById("noDatabaseMsg").innerText = "No database found. Choose how to proceed:";
        } else {
            document.getElementById("noDatabaseMsg").innerText = "Existing database found. What would you like to do?";
        }
        dbOptionsKey.forEach((key) => {
            if (checks.dbExists) {
                document.getElementById("databaseSetup-" + key).classList.add("flex");
                document.getElementById("databaseSetup-" + key).classList.remove("hidden");
            }
            document.getElementById("databaseSetup-" + key).classList.add(formData.dbChoice === key ? "border-indigo-600 bg-indigo-50" : "border-slate-200");
            document.getElementById("databaseSetupInput-" + key).checked = formData.dbChoice === key;
        });
    } else if (currentStep === 5) {
        const step5 = document.getElementById("step-5");
        step5.classList.remove("hidden");
        step5.classList.add("flex");
        const disable = isInvoiceLocked();
        document.getElementById("invoiceDisableMessage").classList.toggle("hidden", !disable);
        document.getElementById("invoiceFormatContainer").classList.toggle("opacity-50", disable);
        document.getElementById("invoiceFormatContainer").classList.toggle("pointer-events-none", disable);
        document.getElementById("invoicePrefixInput").value = formData.invoicePrefix;
        if (formData.invoiceFormat) {
            onInvoiceFormatClick(formData.invoiceFormat);
        }
        Object.keys(invoiceFormatExample).forEach((code) => {
            updateInvoiceFormatExample(code);
        });
    } else if (currentStep === 6) {
        const step6 = document.getElementById("step-6");
        step6.classList.remove("hidden");
        step6.classList.add("flex");
        document.getElementById("usernameInput").value = formData.username;
        document.getElementById("newPasswordInput").value = formData.password;
        document.getElementById("confirmPasswordInput").value = confirmPassword;
        updateErrors();
    } else if (currentStep === 7) {
        const step7 = document.getElementById("step-7");
        step7.classList.remove("hidden");
        step7.classList.add("flex");
        7;
    }
    if (progressStep < currentStep) {
        progressStep = currentStep;
        updateProgressbar();
    }
}
function renderFooter() {
    const backBtn = document.getElementById("stepBackBtn");
    if (currentStep === 1) {
        backBtn.classList.add("invisible");
        backBtn.classList.remove("text-slate-400", "hover:text-slate-800");
    } else {
        backBtn.classList.remove("invisible");
        backBtn.classList.add("text-slate-400", "hover:text-slate-800");
    }
    const nextBtn = document.getElementById("stepNextBtn");
    if (currentStep === steps.length) {
        nextBtn.classList.add("bg-emerald-500", "hover:bg-emerald-600");
        nextBtn.classList.remove("bg-indigo-600", "hover:bg-indigo-700");
    } else {
        nextBtn.classList.add("bg-indigo-600", "hover:bg-indigo-700");
        nextBtn.classList.remove("bg-emerald-500", "hover:bg-emerald-600");
    }
    const disabled = (currentStep === 2 && !formData.agreedToTerms) || (currentStep === 3 && formData.licence.length < 16) || (currentStep === 4 && formData.dbChoice === "") || (currentStep === 5 && !isInvoiceLocked() && !formData.invoiceFormat) || (currentStep === 6 && (getErrors().username !== "" || getErrors().password !== "" || getErrors().confirmPassword !== ""));
    nextBtn.disabled = disabled;
    const backBtnText = document.getElementById("stepNextBtnText");
    backBtnText.innerText = currentStep === 7 ? "Finish & Launch" : "Continue";
    const icon = document.getElementById("stepNextBtnIcon");
    icon.classList.remove("ri-rocket-2-line", "ri-arrow-right-s-line");
    icon.classList.add(currentStep === steps.length ? "ri-rocket-2-line" : "ri-arrow-right-s-line");
}
async function loadData() {
    const data = await window.electronAPI.app.runSystemCheck();
    checks = data.checks;
    system = data.system;
    render();
}
function updateProgressbar() {
    const value = progressPercentage[progressStep];
    const bar = document.getElementById("progress-bar");
    const progressPerEle = document.getElementById("progressPercentage");
    bar.style.width = value + "%";
    progressPerEle.innerText = value + "%";
}
loadData();

document.addEventListener("DOMContentLoaded", () => {
    // =============================
    // CLICK EVENTS (delegation)
    // =============================
    document.addEventListener("click", (e) => {
        // NEXT BUTTON (works even if clicking child)
        if (e.target.closest("#stepNextBtn")) return handleNext();

        // BACK BUTTON
        if (e.target.closest("#stepBackBtn")) return handleBack();

        // CLOSE ERROR
        if (e.target.closest("#closeErrorBtn")) return closeError();

        // INVOICE FORMAT ROW
        const row = e.target.closest("[id^='invoiceFormat-row-']");
        if (row) return onInvoiceFormatClick(row.id.replace("invoiceFormat-row-", ""));

        // DB SETUP
        const db = e.target.closest("[id^='databaseSetup-']");
        if (db && !db.id.includes("Input")) return onDatabaseSetupChange(db.id.replace("databaseSetup-", ""));

        // PASSWORD TOGGLE
        if (e.target.closest("#toggleNewPassword")) return onShowPasswordChange("newPasswordInput");
        if (e.target.closest("#toggleConfirmPassword")) return onShowPasswordChange("confirmPasswordInput");
    });

    // =============================
    // INPUT EVENTS
    // =============================
    document.addEventListener("input", (e) => {
        const target = e.target;
        const id = target.id;
        if (!id) return;
        switch (id) {
            case "licenceInput":
                onLicenceInput(target.value);
                break;

            case "invoicePrefixInput":
                onInvoicePrefixInput(target.value);
                break;

            case "usernameInput":
                onUsernameInput(target.value);
                break;

            case "newPasswordInput":
                onPasswordInput(target.value);
                break;

            case "confirmPasswordInput":
                onConfirmPasswordInput(target.value);
                break;
        }
    });

    // =============================
    // CHANGE EVENTS
    // =============================
    document.addEventListener("change", (e) => {
        const target = e.target;
        const id = target.id;
        if (!id) return;
        switch (id) {
            case "termsCheckBox":
                onAgreeTerms(e.target.checked);
                return;

            case "rememberUsername":
                onRememberUsernameChange(e.target.checked);
                return;
        }
    });
});
