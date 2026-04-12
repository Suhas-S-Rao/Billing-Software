import { useEffect, useState } from "react";
import { useApi } from "../api/api";
import CheckboxInput from "../components/inputs/checkboxInput";
import NumberInput from "../components/inputs/numberInput";
import RadioInput from "../components/inputs/radioInput";
import SearchableSelect from "../components/inputs/searchableSelect";
import TextAreaInput from "../components/inputs/textAreaInput";
import TextInput from "../components/inputs/textInput";
import UploadImage from "../components/inputs/uploadImage";
import PrintPreview from "../components/printPreview/printPreview";
import SectionHeader from "../components/sectionHeader";
import { VerticalLine } from "../components/separatorLines";
import { classes, FONT_FAMILIES_OPTIONS, multiPagePreview, singlePagePreview } from "../constants";
import { useData } from "../context/dataContext";
import { getImageURL } from "../helper";
import { useToast } from "../hooks/useToast";
import type { CompanySettings, ConfirmModalProps, PrintSettings, ResetLoginData } from "../types";
import { defaultConfirmationModalData, defaultRestLoginData } from "../defaultValues";
import ConfirmModal from "../modals/confirmation";

const titlePositions = [
    { id: "Left", value: "Left" },
    { id: "Center", value: "Center" },
    { id: "Right", value: "Right" },
];

const logoSize = [
    { id: "Small", value: "Small" },
    { id: "Medium", value: "Medium" },
    { id: "Large", value: "Large" },
];

const logoPositions = [
    { id: "Left", value: "Left" },
    { id: "Right", value: "Right" },
];

const qrCodeType = [
    { id: "With Total", value: "With Total" },
    { id: "Without Total", value: "Without Total" },
];

type paperSize = { id: string; value: string };

const Settings = () => {
    const { printSettings, companySettings, setCompanySettings, setPrintSettings } = useData();

    const [paperSizes, setPaperSizes] = useState<paperSize[]>([]);
    const [selectedPrintSetting, setSelectedPrintSetting] = useState<PrintSettings | undefined>();
    const [companySettingsData, setCompanySettingsData] = useState<CompanySettings | undefined>();
    const [imageUploads, setImageUploads] = useState<Record<string, { name: string; file: File; url: string }>>({});
    const [invoicePreviewType, setInvoicePreviewType] = useState<string>("Single Page");
    const api = useApi();
    const toast = useToast();
    const [resetLoginDetails, setResetLoginDetails] = useState<ResetLoginData>(defaultRestLoginData);
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [confirmationModalData, setConfirmationModalData] = useState<ConfirmModalProps>(defaultConfirmationModalData);

    useEffect(() => {
        setPaperSizes(
            printSettings.map((printSet) => ({
                id: printSet.paperSize,
                value: printSet.paperSize,
            })),
        );
        setSelectedPrintSetting((prev) => {
            if (!prev) return printSettings[0];
            return printSettings.find((p) => p.paperSize === prev.paperSize) || printSettings[0];
        });

        setCompanySettingsData(companySettings);
    }, [printSettings, companySettings]);

    const onCompanySettingsChange = (name: string, value: string) => {
        setCompanySettingsData((prev) => {
            if (!prev) return prev;
            return {
                ...prev,
                [name]: value,
            };
        });
    };

    const onPrintSettingsChange = (name: string, value: any) => {
        if (selectedPrintSetting) {
            if (name.includes("margin")) {
                value = value < 0 ? 0 : value > 26 ? 26 : value;
            }
            setSelectedPrintSetting((prev) => {
                if (!prev) return prev;
                return {
                    ...prev,
                    [name]: value,
                };
            });
        }
    };

    const onLoginDataChange = (name: string, value: any) => {
        setResetLoginDetails((prev) => {
            if (!prev) return prev;
            return {
                ...prev,
                [name]: value,
            };
        });
    };

    const downloadBackup = () => {};

    const handleImageUpload = (file: File | undefined, name: string, type: "company" | "print" | "upiQRcode") => {
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            alert("Please upload an image file");
            return;
        }
        const url = URL.createObjectURL(file);
        setImageUploads((prev) => ({
            ...prev,
            [type]: { name, file, url },
        }));
    };

    const saveCompanySettings = async () => {
        if (!companySettingsData) return;
        let updatedData = { ...companySettingsData };
        const upload = imageUploads?.company;
        if (upload) {
            await api.uploadImage(upload.file, upload.name);
            updatedData.logo = upload.name;
            setImageUploads((prev) => {
                const updated = { ...prev };
                delete updated.company;
                return updated;
            });
        }
        const updatedCompanySettings = await api.updateCompanySettings(updatedData);
        if (updatedCompanySettings) setCompanySettings(updatedCompanySettings);
    };

    const savePrintSettings = async () => {
        if (!selectedPrintSetting) return;
        let updatedData = { ...selectedPrintSetting };
        const upload = imageUploads?.print;
        if (upload) {
            await api.uploadImage(upload.file, upload.name);
            updatedData.signature = upload.name;
            setImageUploads((prev) => {
                const updated = { ...prev };
                delete updated.print;
                return updated;
            });
        }
        const updatedPrintSettings = await api.updatePrintSettings(updatedData);
        if (updatedPrintSettings)
            setPrintSettings((prev) =>
                prev.map((print) => {
                    if (print.id === updatedPrintSettings.id) {
                        return updatedPrintSettings;
                    }
                    return print;
                }),
            );
    };

    const onSaveLoginData = async () => {
        const { currentUsername, newUsername, currentPassword, newPassword, rememberUsername } = resetLoginDetails;
        const loginData = await window.electronAPI.app.getLoginData();

        if (loginData) {
            if (loginData.currentUsername && loginData.currentPassword) {
                if (currentUsername.trim() === "" || currentPassword.trim() === "") {
                    return toast.showToast("Current username and password are required.", "error");
                }
                const isUsernameChanged = newUsername.trim() !== "";
                const isPasswordChanged = newPassword.trim() !== "";
                const isRememberChanged = loginData.rememberUsername !== rememberUsername;

                if (!isUsernameChanged && !isPasswordChanged && !isRememberChanged) {
                    return toast.showToast("No changes to update.", "error");
                }
                if (newUsername.trim() !== "") {
                    if (newUsername.length < 3) {
                        return toast.showToast("Username must be at least 3 characters.", "error");
                    }
                    if (currentUsername === newUsername) {
                        return toast.showToast("New username must be different.", "error");
                    }
                }
                if (newPassword.trim() !== "") {
                    if (newPassword.length < 6) {
                        return toast.showToast("Password must be at least 6 characters.", "error");
                    }
                    if (currentPassword === newPassword) {
                        return toast.showToast("New password must be different.", "error");
                    }
                    if (newPassword !== confirmPassword) {
                        return toast.showToast("New password and confirm password do not match.", "error");
                    }
                }
                if (loginData.currentUsername !== currentUsername) {
                    return toast.showToast("Current username does not match.", "error");
                }
                if (loginData.currentPassword !== currentPassword) {
                    return toast.showToast("Current password does not match.", "error");
                }
                try {
                    const isUpdated = await window.electronAPI.app.resetLoginData({
                        username: newUsername || loginData.currentUsername,
                        password: newPassword || loginData.currentPassword,
                        rememberUsername: rememberUsername,
                    });

                    if (isUpdated) {
                        toast.showToast("Login details updated successfully.", "success");

                        setResetLoginDetails(defaultRestLoginData);
                        setConfirmPassword("");
                    } else {
                        toast.showToast("Failed to update login details.", "error");
                    }
                } catch (error) {
                    console.error(error);
                    toast.showToast("Something went wrong. Please try again.", "error");
                }
            } else {
                if (newUsername.trim() === "" || newPassword.trim() === "") {
                    return toast.showToast("Username and password are required.", "error");
                }
                if (newUsername.length < 3) {
                    return toast.showToast("Username must be at least 3 characters.", "error");
                }
                if (newPassword.length < 6) {
                    return toast.showToast("Password must be at least 6 characters.", "error");
                }
                if (newPassword !== confirmPassword) {
                    return toast.showToast("Password and confirm password do not match.", "error");
                }
                try {
                    const isCreated = await window.electronAPI.app.resetLoginData({
                        username: newUsername,
                        password: newPassword,
                        rememberUsername: false,
                    });
                    if (isCreated) {
                        toast.showToast("Login created successfully.", "success");
                        setResetLoginDetails(defaultRestLoginData);
                        setConfirmPassword("");
                    } else {
                        toast.showToast("Failed to create login.", "error");
                    }
                } catch (error) {
                    console.error(error);
                    toast.showToast("Something went wrong. Please try again.", "error");
                }
            }
        }
    };

    const onRemoveLoginClick = async () => {
        const { currentUsername, currentPassword } = resetLoginDetails;

        if (currentUsername.trim() === "" || currentPassword.trim() === "") {
            return toast.showToast("Current username and password are required.", "error");
        }
        const loginData = await window.electronAPI.app.getLoginData();
        if (loginData) {
            if (loginData.currentUsername !== currentUsername) {
                return toast.showToast("Current username does not match.", "error");
            }

            if (loginData.currentPassword !== currentPassword) {
                return toast.showToast("Current password does not match.", "error");
            }
            try {
                setConfirmationModalData({
                    isOpen: true,
                    header: "Remove Login",
                    message: "Are you sure you want to remove login? This will allow direct access to the app without authentication.",
                    buttons: [
                        {
                            label: "Cancel",
                            variant: "secondary",
                            onClick: () => setConfirmationModalData(defaultConfirmationModalData),
                        },
                        {
                            label: "Remove",
                            variant: "danger",
                            onClick: async () => {
                                const isUpdated = await window.electronAPI.app.resetLoginData({
                                    username: "",
                                    password: "",
                                });

                                if (isUpdated) {
                                    toast.showToast("Login details removed successfully.", "success");
                                    setResetLoginDetails(defaultRestLoginData);
                                    setConfirmPassword("");
                                } else {
                                    toast.showToast("Failed to remove login details.", "error");
                                }
                                setConfirmationModalData(defaultConfirmationModalData);
                            },
                        },
                    ],
                });
            } catch (error) {
                console.error(error);
                toast.showToast("Something went wrong. Please try again.", "error");
            }
        }
    };

    if (!selectedPrintSetting) {
        return null;
    }

    return (
        <>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-4 md:space-y-6">
                    <div className="bg-white rounded-lg border border-gray-200">
                        <SectionHeader header="Company Details" />
                        <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                            <TextInput label="Company Name" placeholder="Enter Company Name" required value={companySettingsData?.name} onChange={(value) => onCompanySettingsChange("name", value)} />
                            <TextAreaInput label="Address" required value={companySettingsData?.address} onChange={(value) => onCompanySettingsChange("address", value)} />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                <TextInput label="Phone" placeholder="Enter Company Phone" required value={companySettingsData?.phone} onChange={(value) => onCompanySettingsChange("phone", value)} type="tel" />
                                <TextInput label="Email" placeholder="Enter Company Email" value={companySettingsData?.email} onChange={(value) => onCompanySettingsChange("email", value)} type="email" />
                                <TextInput label="GSTIN" placeholder="Enter Company GSTIN" value={companySettingsData?.gstin} onChange={(value) => onCompanySettingsChange("gstin", value)} />
                                <TextInput label="PAN" placeholder="Enter Company PAN" value={companySettingsData?.pan} onChange={(value) => onCompanySettingsChange("pan", value)} />
                            </div>
                            <UploadImage
                                label="Company Logo"
                                onChange={(file) => {
                                    if (!file) return;
                                    const ext = file.name.split(".").pop();
                                    handleImageUpload(file, `company-logo.${ext}`, "company");
                                }}
                                buttonLabel="Upload Logo"
                                previewSize="h-36"
                                preview={imageUploads.company?.url || (companySettingsData?.logo ? `${getImageURL(companySettingsData?.logo)}?v=${Date.now()}` : "")}
                            />
                            <button type="button" onClick={saveCompanySettings} className={classes.primaryButton}>
                                Save Changes
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200">
                        <SectionHeader header="Database Backup" />
                        <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                            <button onClick={downloadBackup} className={classes.primaryButton}>
                                <i className="ri-download-line"></i>
                                <span className="text-sm font-semibold">Download Backup</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="space-y-4 md:space-y-6">
                    <div className="bg-white rounded-lg border border-gray-200">
                        <SectionHeader header="Bank Details" />
                        <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                <TextInput label="Bank Name" placeholder="Enter Bank Name" value={companySettingsData?.bank} onChange={(value) => onCompanySettingsChange("bank", value)} />
                                <TextInput label="Branch" placeholder="Enter Branch Name" value={companySettingsData?.branch} onChange={(value) => onCompanySettingsChange("branch", value)} />
                                <TextInput label="Account Number" placeholder="Enter Company Account Number" value={companySettingsData?.accountNo} onChange={(value) => onCompanySettingsChange("accountNo", value)} />
                                <TextInput label="IFSC Code" placeholder="Enter Branch IFSC" value={companySettingsData?.ifscCode} onChange={(value) => onCompanySettingsChange("ifscCode", value)} />
                                <TextInput label="UPI Id" placeholder="Enter Company UPI Id" value={companySettingsData?.upiId} onChange={(value) => onCompanySettingsChange("upiId", value)} />
                            </div>
                            <button type="button" onClick={saveCompanySettings} className={classes.primaryButton}>
                                Save Changes
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200">
                        <SectionHeader header="Update Login Details" />
                        <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                            <div className="flex w-full h-full gap-5 justify-between">
                                <div className="flex flex-col gap-5 w-full">
                                    <label className={`${classes.label} text-xl`}>Change Username</label>
                                    <div className="w-full flex flex-col gap-5">
                                        <TextInput type="text" placeholder="Enter Current Username" label="Current Username" value={resetLoginDetails.currentUsername} onChange={(val) => onLoginDataChange("currentUsername", val)} />
                                        <TextInput type="text" placeholder="Enter New Username" label="New Username" value={resetLoginDetails.newUsername} onChange={(val) => onLoginDataChange("newUsername", val)} />
                                        <div className="flex items-center gap-3">
                                            <CheckboxInput label="Remember username on this device" id="rememberUsername" onChange={(val) => onLoginDataChange("rememberUsername", val)} value={resetLoginDetails.rememberUsername} />
                                        </div>
                                    </div>
                                </div>
                                <VerticalLine />
                                <div className="flex flex-col gap-5 w-full">
                                    <label className={`${classes.label} text-xl`}>Change Password</label>
                                    <div className="w-full flex flex-col gap-5">
                                        <TextInput type={showPassword ? "text" : "password"} placeholder="Enter Current Password" label="Current Password" value={resetLoginDetails.currentPassword} onChange={(val) => onLoginDataChange("currentPassword", val)} />
                                        <TextInput type={showPassword ? "text" : "password"} placeholder="Enter New Password" label="New Password" value={resetLoginDetails.newPassword} onChange={(val) => onLoginDataChange("newPassword", val)} />
                                        <TextInput type={showPassword ? "text" : "password"} placeholder="Confirm New Password" label="Confirm New Password" value={confirmPassword} onChange={(val) => setConfirmPassword(val)} />
                                        <CheckboxInput id="showPassword" label="Show Password" value={showPassword} onChange={() => setShowPassword((prev) => !prev)} />
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex flex-col items-start gap-3">
                                <p className="font-semibold text-emerald-900">Important Instructions</p>
                                <ul className="list-disc ml-4 mt-2 text-sm text-emerald-700 space-y-1">
                                    <li>If login exists, current username and password are required to make any changes.</li>
                                    <li>If no login is set, enter a new username and password to create one.</li>
                                    <li>Username must be at least 3 characters.</li>
                                    <li>Password must be at least 6 characters.</li>
                                    <li>To remove login and enable direct access, current credentials are required.</li>
                                </ul>
                            </div>
                            <div className="w-full flex justify-between items-center">
                                <button className={classes.primaryButton} onClick={() => onSaveLoginData()}>
                                    Save Changes
                                </button>
                                <button className={`${classes.dangerButton} w-max`} onClick={() => onRemoveLoginClick()}>
                                    Remove Login
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
                <div className="bg-white rounded-lg border border-gray-200 ">
                    <SectionHeader header="Print Settings" />
                    <div className="p-4 md:p-6 space-y-6 max-h-[100rem] overflow-y-auto">
                        <SearchableSelect options={paperSizes} value={selectedPrintSetting.paperSize} onChange={(value) => setSelectedPrintSetting(printSettings.find((x) => x.paperSize === value))} label="Paper Size" />
                        <div>
                            <label className={classes.label}>Margins (mm)</label>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                <NumberInput label="Top:" value={selectedPrintSetting.marginTop} onChange={(value) => onPrintSettingsChange("marginTop", value)} />
                                <NumberInput label="Botom:" value={selectedPrintSetting.marginBottom} onChange={(value) => onPrintSettingsChange("marginBottom", value)} />
                                <NumberInput label="Left:" value={selectedPrintSetting.marginLeft} onChange={(value) => onPrintSettingsChange("marginLeft", value)} />
                                <NumberInput label="Right:" value={selectedPrintSetting.marginRight} onChange={(value) => onPrintSettingsChange("marginRight", value)} />
                            </div>
                        </div>
                        <SearchableSelect options={FONT_FAMILIES_OPTIONS} value={selectedPrintSetting.font} onChange={(value) => onPrintSettingsChange("font", value)} label="Font" />
                        <TextInput label="Bill Title" placeholder="Enter bill title." value={selectedPrintSetting.billTitle} onChange={(value) => onPrintSettingsChange("billTitle", value)} />
                        <div className="h-px w-full bg-gray-200 my-6"></div>
                        <div className="space-y-3">
                            <div className="grid grid-cols-3 space-y-3">
                                <CheckboxInput label="Show Header" id="showHeader" value={selectedPrintSetting.showHeader} onChange={(value) => onPrintSettingsChange("showHeader", value)} />
                                <CheckboxInput label="Show Address" id="showAddress" value={selectedPrintSetting.showAddress} onChange={(value) => onPrintSettingsChange("showAddress", value)} disabled={!selectedPrintSetting.showHeader} />
                                <CheckboxInput label="Show Phone" id="showPhone" value={selectedPrintSetting.showPhone} onChange={(value) => onPrintSettingsChange("showPhone", value)} disabled={!selectedPrintSetting.showHeader} />
                                <CheckboxInput label="Show Email" id="showEmail" value={selectedPrintSetting.showEmail} onChange={(value) => onPrintSettingsChange("showEmail", value)} disabled={!selectedPrintSetting.showHeader} />
                                <CheckboxInput label="Show Logo" id="showLogo" value={selectedPrintSetting.showLogo} onChange={(value) => onPrintSettingsChange("showLogo", value)} disabled={!selectedPrintSetting.showHeader} />
                            </div>
                            <div className="flex flex-col md:flex-row gap-3">
                                <SearchableSelect options={logoSize} value={selectedPrintSetting.logoSize} onChange={(value) => onPrintSettingsChange("logoSize", value)} label="Logo Size" />
                                <SearchableSelect options={logoPositions} value={selectedPrintSetting.logoPosition} onChange={(value) => onPrintSettingsChange("logoPosition", value)} label="Logo Position" />
                            </div>
                            <SearchableSelect options={titlePositions} value={selectedPrintSetting.titlePosition} onChange={(value) => onPrintSettingsChange("titlePosition", value)} label="Title Alignment" />
                        </div>
                        <div className="h-px w-full bg-gray-200 my-6"></div>
                        <div className="grid grid-cols-3 space-y-3">
                            <CheckboxInput label="Show Client Details" id="showClientDetails" value={selectedPrintSetting.showClientDetails} onChange={(value) => onPrintSettingsChange("showClientDetails", value)} />
                            <CheckboxInput label="Show Client Address" id="showClientAddress" value={selectedPrintSetting.showClientAddress} onChange={(value) => onPrintSettingsChange("showClientAddress", value)} disabled={!selectedPrintSetting.showClientDetails} />
                            <CheckboxInput label="Show Client Phone" id="showClientPhone" value={selectedPrintSetting.showClientPhone} onChange={(value) => onPrintSettingsChange("showClientPhone", value)} disabled={!selectedPrintSetting.showClientDetails} />
                            <CheckboxInput label="Show Client Email" id="showClientEmail" value={selectedPrintSetting.showClientEmail} onChange={(value) => onPrintSettingsChange("showClientEmail", value)} disabled={!selectedPrintSetting.showClientDetails} />
                        </div>
                        <div className="h-px w-full bg-gray-200 my-6"></div>
                        <div className="grid grid-cols-3 space-y-3">
                            <CheckboxInput label="Show Bank Details" id="showBankDetails" value={selectedPrintSetting.showBankDetails} onChange={(value) => onPrintSettingsChange("showBankDetails", value)} />
                            <CheckboxInput label="Show UPI QR Code" id="showUpiQRcode" value={selectedPrintSetting.showUpiQRcode} onChange={(value) => onPrintSettingsChange("showUpiQRcode", value)} disabled={!selectedPrintSetting.showBankDetails} />
                            <SearchableSelect options={qrCodeType} value={selectedPrintSetting.qrCodeType} onChange={(value) => onPrintSettingsChange("qrCodeType", value)} label="QR Code Type" disabled={!selectedPrintSetting.showUpiQRcode || !selectedPrintSetting.showBankDetails} />
                        </div>
                        <div className="h-px w-full bg-gray-200 my-6"></div>
                        <div className="space-y-3">
                            <CheckboxInput label="Show Signature" id="showSignature" value={selectedPrintSetting.showSignature} onChange={(value) => onPrintSettingsChange("showSignature", value)} />
                            <UploadImage
                                label="Signature"
                                onChange={(file) => {
                                    if (!file) return;
                                    const ext = file.name.split(".").pop();
                                    handleImageUpload(file, `${selectedPrintSetting.paperSize}-signature.${ext}`, "print");
                                }}
                                buttonLabel="Upload Signature"
                                previewSize="h-36"
                                preview={imageUploads.print?.url || (selectedPrintSetting.signature ? `${getImageURL(selectedPrintSetting.signature)}?v=${Date.now()}` : "")}
                                disabled={!selectedPrintSetting.showSignature}
                            />
                        </div>
                        <div className="h-px w-full bg-gray-200 my-6"></div>
                        <div className="space-y-3">
                            <CheckboxInput label="Show Footer Message" id="showFooter" value={selectedPrintSetting.showFooterText} onChange={(value) => onPrintSettingsChange("showFooterText", value)} />
                            <TextInput label="Footer Text" value={selectedPrintSetting.footerText} onChange={(value) => onPrintSettingsChange("footerText", value)} disabled={!selectedPrintSetting.showFooterText} />
                        </div>
                        <button className={classes.primaryButton} onClick={() => savePrintSettings()}>
                            Save Changes
                        </button>
                    </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 h-full">
                    <SectionHeader header="Print Preview" />
                    <div className="flex flex-col items-center bg-gray-100 rounded-b-lg p-4 md:p-6 flex-1 h-[100rem] overflow-y-auto">
                        <div className="w-full flex flex-row justify-end mb-5">
                            <RadioInput label="Invoice Type" required={true} value={invoicePreviewType} onChange={(val) => setInvoicePreviewType(val)} options={["Single Page", "Multi Page"]} />
                            <button className={`${classes.primaryButton} w-max `} onClick={() => window.electronAPI.window.print()}>
                                Test Print
                            </button>
                        </div>
                        {companySettingsData && <PrintPreview key={invoicePreviewType} printSettings={selectedPrintSetting} companySettings={companySettingsData} data={invoicePreviewType === "Multi Page" ? multiPagePreview : singlePagePreview} settingsPreview={true} />}{" "}
                    </div>
                </div>
            </div>
            <ConfirmModal {...confirmationModalData} />
        </>
    );
};

export default Settings;
