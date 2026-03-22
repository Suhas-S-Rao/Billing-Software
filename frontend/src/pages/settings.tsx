import { useEffect, useState } from "react";
import { api } from "../api/api";
import CheckboxInput from "../components/inputs/checkboxInput";
import NumberInput from "../components/inputs/numberInput";
import SearchableSelect from "../components/inputs/searchableSelect";
import TextAreaInput from "../components/inputs/textAreaInput";
import TextInput from "../components/inputs/textInput";
import UploadImage from "../components/inputs/uploadImage";
import PrintPreview from "../components/printPreview";
import SectionHeader from "../components/sectionHeader";
import { classes } from "../constants";
import { useData } from "../context/dataContext";
import type { CompanySettings, PrintSettings } from "../types";
import { getImageURL } from "../helper";

const titlePositions = [
    { id: "Left", value: "Left" },
    { id: "Center", value: "Center" },
    { id: "Right", value: "Right" }
];

const logoSize = [
    { id: "Small", value: "Small" },
    { id: "Medium", value: "Medium" },
    { id: "Large", value: "Large" }
];

const logoPositions = [
    { id: "Left", value: "Left" },
    { id: "Right", value: "Right" }
];

type paperSize = { id: string, value: string };

const Settings = () => {
    const { printSettings, companySettings, refreshCompanySettings, refreshPrintSettings } = useData();

    const [paperSizes, setPaperSizes] = useState<paperSize[]>([]);
    const [selectedPrintSetting, setSelectedPrintSetting] = useState<PrintSettings | undefined>();
    const [companySettingsData, setCompanySettingsData] = useState<CompanySettings | undefined>();
    const [imageUploads, setImageUploads] = useState<Record<string, { name: string, file: File, url: string }>>({});

    useEffect(() => {
        setPaperSizes(
            printSettings.map((printSet) => ({
                id: printSet.paperSize,
                value: printSet.paperSize
            }))
        );
        setSelectedPrintSetting(prev => {
            if (!prev) return printSettings[0];
            return printSettings.find(p => p.paperSize === prev.paperSize) || printSettings[0];
        });

        setCompanySettingsData(companySettings);
    }, [printSettings, companySettings]);

    const onCompanySettingsChange = (name: string, value: string) => {
        setCompanySettingsData(prev => {
            if (!prev) return prev;
            return {
                ...prev,
                [name]: value
            };
        });
    };

    const onPrintSettingsChange = (name: string, value: any) => {
        if (selectedPrintSetting) {
            setSelectedPrintSetting(prev => {
                if (!prev) return prev;
                return {
                    ...prev,
                    [name]: value
                };
            });
        }
    };

    const downloadBackup = () => { };

    const handleImageUpload = (file: File | undefined, name: string, type: "company" | "print") => {
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            alert("Please upload an image file");
            return;
        }
        const url = URL.createObjectURL(file);
        setImageUploads(prev => ({
            ...prev,
            [type]: { name, file, url }
        }));
    };

    const saveCompanySettings = async () => {
        if (!companySettingsData) return;
        let updatedData = { ...companySettingsData };
        const upload = imageUploads?.company;
        if (upload) {
            await api.uploadImage(upload.file, upload.name);
            updatedData.logo = upload.name;
            setImageUploads(prev => {
                const updated = { ...prev };
                delete updated.company;
                return updated;
            });
        }
        await api.updateCompanySettings(updatedData);
        await refreshCompanySettings();
    };

    const savePrintSettings = async () => {
        if (!selectedPrintSetting) return;
        let updatedData = { ...selectedPrintSetting };
        const upload = imageUploads?.print;
        if (upload) {
            await api.uploadImage(upload.file, upload.name);
            updatedData.signature = upload.name;
            setImageUploads(prev => {
                const updated = { ...prev };
                delete updated.print;
                return updated;
            });
        }
        await api.updatePrintSettings(updatedData);
        await refreshPrintSettings();
    };

    return (
        <>
            {companySettingsData && selectedPrintSetting &&
                <>
                    {/* TOP SECTION */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
                        {/* Company */}
                        <div >
                            <div className="bg-white rounded-lg border border-gray-200">
                                <SectionHeader header="Company Details" />
                                <form className="p-4 md:p-6 space-y-3 md:space-y-4">
                                    <TextInput label="Company Name" required value={companySettingsData.name} onChange={(value) => onCompanySettingsChange("name", value)} />
                                    <TextAreaInput label="Address" required value={companySettingsData.address} onChange={(value) => onCompanySettingsChange("address", value)} />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                        <TextInput label="Phone" required value={companySettingsData.phone} onChange={(value) => onCompanySettingsChange("phone", value)} type="tel" />
                                        <TextInput label="Email" value={companySettingsData.email} onChange={(value) => onCompanySettingsChange("email", value)} type="email" />
                                        <TextInput label="GSTIN" value={companySettingsData.gstin} onChange={(value) => onCompanySettingsChange("gstin", value)} />
                                        <TextInput label="PAN" value={companySettingsData.pan} onChange={(value) => onCompanySettingsChange("pan", value)} />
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
                                        preview={imageUploads.company?.url || `${getImageURL(companySettingsData.logo)}?v=${Date.now()}`}
                                    />
                                    <button type="button" onClick={saveCompanySettings} className={classes.primaryButton}>
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Backup */}
                        <div className="space-y-4 md:space-y-6">
                            <div className="bg-white rounded-lg border border-gray-200">
                                <SectionHeader header="Database Backup" />
                                <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                                    <button onClick={downloadBackup} className={classes.primaryButton}>
                                        <i className="ri-download-line"></i>
                                        <span className="text-sm font-medium">Download Backup</span>
                                    </button>
                                    <label className="block w-full cursor-pointer">
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg px-4 py-3 text-center hover:border-gray-400">
                                            <i className="ri-upload-line text-2xl text-gray-400"></i>
                                            <p className="text-sm text-gray-600 mt-2">Restore from Backup</p>
                                        </div>
                                        <input type="file" accept=".json" className="hidden" onChange={() => null} />
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PRINT SETTINGS */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
                        {/* Settings */}
                        <div className="bg-white rounded-lg border border-gray-200">
                            <SectionHeader header="Print Settings" />
                            <div className="p-4 md:p-6 space-y-6">
                                <SearchableSelect options={paperSizes} value={selectedPrintSetting.paperSize} onChange={(value) => setSelectedPrintSetting(printSettings.find(x => x.paperSize === value))} label="Paper Size" />
                                <div>
                                    <label className={classes.label}>Margins (mm)</label>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                        <NumberInput label="Top:" value={selectedPrintSetting.marginTop} onChange={(value) => onPrintSettingsChange("marginTop", value)} />
                                        <NumberInput label="Botom:" value={selectedPrintSetting.marginBottom} onChange={(value) => onPrintSettingsChange("marginBottom", value)} />
                                        <NumberInput label="Left:" value={selectedPrintSetting.marginLeft} onChange={(value) => onPrintSettingsChange("marginLeft", value)} />
                                        <NumberInput label="Right:" value={selectedPrintSetting.marginRight} onChange={(value) => onPrintSettingsChange("marginRight", value)} />
                                    </div>
                                </div>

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

                                <div className="space-y-3">
                                    <CheckboxInput label="Show Footer" id="showFooter" value={selectedPrintSetting.showFooter} onChange={(value) => onPrintSettingsChange("showFooter", value)} />
                                    <TextInput label="Footer message" value={selectedPrintSetting.footerText} onChange={(value) => onPrintSettingsChange("footerText", value)} disabled={!selectedPrintSetting.showFooter} />
                                    <CheckboxInput label="Show Signature" id="showSignature" value={selectedPrintSetting.showSignature} onChange={(value) => onPrintSettingsChange("showSignature", value)} disabled={!selectedPrintSetting.showFooter} />

                                    <UploadImage
                                        label="Signature"
                                        onChange={(file) => {
                                            if (!file) return;
                                            const ext = file.name.split(".").pop();
                                            handleImageUpload(file, `${selectedPrintSetting.paperSize}-signature.${ext}`, "print");
                                        }}
                                        buttonLabel="Upload Signature"
                                        previewSize="h-36"
                                        preview={imageUploads.print?.url || `${getImageURL(selectedPrintSetting.signature)}?v=${Date.now()}`}
                                        disabled={!selectedPrintSetting.showFooter || !selectedPrintSetting.showSignature}
                                    />

                                    <CheckboxInput label="Show Page Number" id="showPageNumber" value={selectedPrintSetting.showPageNumber} onChange={(value) => onPrintSettingsChange("showPageNumber", value)} disabled={!selectedPrintSetting.showFooter} />
                                </div>

                                <button className={classes.primaryButton} onClick={() => savePrintSettings()}>
                                    Save Print Settings
                                </button>
                            </div>
                        </div>

                        {/* Preview */}
                        <div className="bg-white rounded-lg border border-gray-200">
                            <SectionHeader header="Print Preview" />
                            <div className="bg-gray-100 rounded-b-lg p-4 md:p-6 flex justify-center overflow-auto">
                                <PrintPreview printSettings={selectedPrintSetting} companySettings={companySettingsData} />
                            </div>
                        </div>

                    </div>
                </>
            }
        </>
    );
};

export default Settings;