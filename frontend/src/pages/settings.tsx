import { useEffect, useState } from "react";
import SearchableSelect from "../components/inputs/searchableSelect";
import { classes } from "../constants";
import type { CompanySettings, PrintSettings } from "../types";
import PrintPreview from "../components/printPreview";
import CheckboxInput from "../components/inputs/checkboxInput";
import TextInput from "../components/inputs/textInput";
import NumberInput from "../components/inputs/numberInput";
import TextAreaInput from "../components/inputs/textAreaInput";
import UploadImage from "../components/inputs/uploadImage";
import SectionHeader from "../components/sectionHeader";
import { useData } from "../context/dataContext";
import { api } from "../api/api";

const titlePositions = [
    { id: "Left", value: "Left" },
    { id: "Center", value: "Center" },
    { id: "Right", value: "Right" }
];
const logoSize = [
    { id: "Small", value: "Small" },
    { id: "Medium", value: "Medium" },
    { id: "Large", value: "Large" }
]
const logoPositions = [
    { id: "Left", value: "Left" },
    { id: "Right", value: "Right" }
]

type paperSize = { id: string, value: string };

const Settings = () => {
    const { printSettings, companySettings, refreshCompanySettings, refreshPrintSettings } = useData();
    const [paperSizes, setPaperSizes] = useState<paperSize[]>([]);
    const [selectedPrintSetting, setSelectedPrintSetting] = useState<PrintSettings | undefined>();
    const [companySettingsData, setCompanySettingsData] = useState<CompanySettings | undefined>()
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

    const handleChange = (name: string, value: string) => {
        setCompanySettingsData(prev => {
            if (!prev) return prev;
            return {
                ...prev,
                [name]: value
            };
        });
    };

    const handleSubmit = async () => {
        if (companySettingsData) {
            await api.updateCompanySettings(companySettingsData);
            await refreshCompanySettings();
        }
    };

    const downloadBackup = () => {

    };

    const updatePrint = (name: string, value: any) => {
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

    const handleUpload = async (file: File | undefined, name: string, type: "company" | "print") => {
        if (!file) return;
        const fileName = await api.uploadImage(file, name);
        if (type === "company" && companySettingsData) {
            await api.updateCompanySettings({
                ...companySettingsData,
                logo: fileName
            }).then(() => refreshCompanySettings());
        }
        if (type === "print" && selectedPrintSetting) {
            await api.updatePrintSettings({
                ...selectedPrintSetting,
                signature: fileName
            }).then(() => refreshPrintSettings());
        }
    };

    const savePrintSettings = async () => {
        if (selectedPrintSetting) {
            await api.updatePrintSettings(selectedPrintSetting);
            await refreshPrintSettings();
        }
    }

    return (
        <> {companySettingsData && selectedPrintSetting &&
            <>
                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2">
                        <div className="bg-white rounded-lg border border-gray-200">
                            <SectionHeader header="Company Details" />
                            <form className="p-6 space-y-4">
                                <TextInput label="Company Name" required={true} value={companySettingsData.name} onChange={(value) => handleChange("name", value)} />
                                <TextAreaInput label="Address" required={true} value={companySettingsData.address} onChange={(value) => handleChange("address", value)} />
                                <div className="grid grid-cols-2 gap-4">
                                    <TextInput label="Phone" required={true} value={companySettingsData.phone} onChange={(value) => handleChange("phone", value)} type="tel" />
                                    <TextInput label="Email" value={companySettingsData.email} onChange={(value) => handleChange("email", value)} type="email" />
                                    <TextInput label="GSTIN" value={companySettingsData.gstin} onChange={(value) => handleChange("gstin", value)} />
                                    <TextInput label="PAN" value={companySettingsData.pan} onChange={(value) => handleChange("pan", value)} />
                                </div>
                                <UploadImage
                                    label="Company Logo"
                                    onChange={(file) => {
                                        if (!file) return;
                                        const ext = file.name.split(".").pop();
                                        handleUpload(file, `company-logo.${ext}`, "company");
                                    }}
                                    buttonLabel="Upload Logo"
                                    previewSize="h-36"
                                    preview={companySettingsData.logo}
                                />
                                <button type="button" onClick={handleSubmit} className={classes.primaryButton} >Save Changes</button>
                            </form>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg border border-gray-200">
                            <SectionHeader header="Database Backup" />
                            <div className="p-6 space-y-4">
                                <button onClick={downloadBackup} className={classes.primaryButton}>
                                    <i className="ri-download-line"></i>
                                    <span className="text-sm font-medium">Download Backup</span>
                                </button>
                                <label className="block w-full cursor-pointer">
                                    <div className="w-full border-2 border-dashed border-gray-300 rounded-lg px-4 py-3 text-center hover:border-gray-400">
                                        <i className="ri-upload-line text-2xl text-gray-400"></i>
                                        <p className="text-sm text-gray-600 mt-2">Restore from Backup</p>
                                    </div>
                                    <input type="file" accept=".json" className="hidden" onChange={() => null} />
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg border border-gray-200">
                        <SectionHeader header="Print Settings" />
                        <div className="p-6 space-y-6">
                            <SearchableSelect options={paperSizes} value={selectedPrintSetting.paperSize} onChange={(value) => setSelectedPrintSetting(printSettings.find(x => x.paperSize === value))} label="Paper Size" />
                            <div>
                                <label className={classes.label}>Margins (mm)</label>
                                <div className="grid grid-cols-4 gap-3">
                                    <NumberInput label="Top:" value={selectedPrintSetting.marginTop} onChange={(value) => updatePrint("marginTop", value)} min={0} max={25} />
                                    <NumberInput label="Botom:" value={selectedPrintSetting.marginBottom} onChange={(value) => updatePrint("marginBottom", value)} min={0} max={25} />
                                    <NumberInput label="Left:" value={selectedPrintSetting.marginLeft} onChange={(value) => updatePrint("marginLeft", value)} min={0} max={25} />
                                    <NumberInput label="Right:" value={selectedPrintSetting.marginRight} onChange={(value) => updatePrint("marginRight", value)} min={0} max={25} />
                                </div>
                            </div>
                            <div className="h-px w-full bg-gray-200 my-6"></div>
                            <div className="space-y-3">
                                <CheckboxInput label="Show Header" id="showHeader" value={selectedPrintSetting.showHeader} onChange={(value) => updatePrint("showHeader", value)} />
                                <CheckboxInput label="Show Address" id="showAddress" value={selectedPrintSetting.showAddress} onChange={(value) => updatePrint("showAddress", value)} disabled={!selectedPrintSetting.showHeader} />
                                <CheckboxInput label="Show Phone" id="showPhone" value={selectedPrintSetting.showPhone} onChange={(value) => updatePrint("showPhone", value)} disabled={!selectedPrintSetting.showHeader} />
                                <CheckboxInput label="Show Email" id="showEmail" value={selectedPrintSetting.showEmail} onChange={(value) => updatePrint("showEmail", value)} disabled={!selectedPrintSetting.showHeader} />
                                <CheckboxInput label="Show Logo" id="showLogo" value={selectedPrintSetting.showLogo} onChange={(value) => updatePrint("showLogo", value)} disabled={!selectedPrintSetting.showHeader} />
                                <div className="flex gap-3">
                                    <SearchableSelect options={logoSize} value={selectedPrintSetting.logoSize} onChange={(value) => updatePrint("logoSize", value)} label="Logo Size" disabled={!selectedPrintSetting.showHeader || !selectedPrintSetting.showLogo} />
                                    <SearchableSelect options={logoPositions} value={selectedPrintSetting.logoPosition} onChange={(value) => updatePrint("logoPosition", value)} label="Logo Position" disabled={!selectedPrintSetting.showHeader || !selectedPrintSetting.showLogo} />
                                </div>
                                <SearchableSelect options={titlePositions} value={selectedPrintSetting.titlePosition} onChange={(value) => updatePrint("titlePosition", value)} label="Title Alignment" disabled={!selectedPrintSetting.showHeader} />
                            </div>
                            <div className="h-px w-full bg-gray-200 my-6"></div>
                            <div className="space-y-3">
                                <CheckboxInput label="Show Client Details" id="showClientDetails" value={selectedPrintSetting.showClientDetails} onChange={(value) => updatePrint("showClientDetails", value)} />
                                <CheckboxInput label="Show Client Address" id="showClientAddress" value={selectedPrintSetting.showClientAddress} onChange={(value) => updatePrint("showClientAddress", value)} disabled={!selectedPrintSetting.showClientDetails} />
                                <CheckboxInput label="Show Client Phone" id="showClientPhone" value={selectedPrintSetting.showClientPhone} onChange={(value) => updatePrint("showClientPhone", value)} disabled={!selectedPrintSetting.showClientDetails} />
                                <CheckboxInput label="Show Client Email" id="showClientEmail" value={selectedPrintSetting.showClientEmail} onChange={(value) => updatePrint("showClientEmail", value)} disabled={!selectedPrintSetting.showClientDetails} />
                            </div>
                            <div className="h-px w-full bg-gray-200 my-6"></div>
                            <div className="space-y-3">
                                <CheckboxInput label="Show Footer" id="showFooter" value={selectedPrintSetting.showFooter} onChange={(value) => updatePrint("showFooter", value)} />
                                <TextInput label="Footer message" value={selectedPrintSetting.footerText} onChange={(value) => updatePrint("footerText", value)} disabled={!selectedPrintSetting.showFooter} />
                                <CheckboxInput label="Show Signature" id="showSignature" value={selectedPrintSetting.showSignature} onChange={(value) => updatePrint("showSignature", value)} disabled={!selectedPrintSetting.showFooter} />
                                <UploadImage
                                    label="Signature"
                                    onChange={(file) => {
                                        if (!file) return;
                                        const ext = file.name.split(".").pop();
                                        handleUpload(file, `${selectedPrintSetting.paperSize}-signature.${ext}`, "print");
                                    }}
                                    buttonLabel="Upload Signature" previewSize="h-36"
                                    preview={selectedPrintSetting.signature}
                                    disabled={!selectedPrintSetting.showFooter || !selectedPrintSetting.showSignature}
                                />
                                <CheckboxInput label="Show Page Number" id="showPageNumber" value={selectedPrintSetting.showPageNumber} onChange={(value) => updatePrint("showPageNumber", value)} disabled={!selectedPrintSetting.showFooter} />
                            </div>
                            <button className={classes.primaryButton} onClick={() => savePrintSettings()}>
                                Save Print Settings
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200">
                        <SectionHeader header="Print Preview" />
                        <div className="bg-gray-100 rounded-b-lg p-6 flex justify-center h-max overflow-hidden">
                            <PrintPreview printSettings={selectedPrintSetting} companySettings={companySettingsData} />
                        </div>
                    </div >
                </div >
            </>
        }
        </>
    );
};

export default Settings;