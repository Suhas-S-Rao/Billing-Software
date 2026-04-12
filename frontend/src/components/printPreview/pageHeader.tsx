import { classes } from "../../constants";
import { getImageURL } from "../../helper";
import type { ClientData, CompanySettings, InvoiceData, PrintSettings } from "../../types";
import { HorizontalLine } from "../separatorLines";

const logoSizeClass = {
    Small: "h-10 w-10",
    Medium: "h-15 w-15",
    Large: "h-20 w-20",
};

type PageHeaderProps = {
    printSettings: PrintSettings;
    companySettings: CompanySettings;
    data: InvoiceData;
    pageNumber: number;
    client: ClientData;
};

const PageHeader = ({ printSettings, companySettings, data, pageNumber, client }: PageHeaderProps) => {
    return (
        <div key={"pageHeader-" + pageNumber} id={"pageHeader-" + pageNumber}>
            {printSettings.showHeader && (
                <>
                    <div className={`flex gap-5 items-center justify-${printSettings.titlePosition.toLowerCase()} mb-3 w-full max-h-max`}>
                        {printSettings.showLogo && printSettings.logoPosition !== "Right" && companySettings.logo && <img src={`${getImageURL(companySettings.logo)}?v=${Date.now()}`} className={`${logoSizeClass[printSettings.logoSize]} shrink-0 object-contain`} />}
                        {printSettings.logoPosition === "Right" && printSettings.titlePosition === "Center" && printSettings.showLogo && <div className={`${logoSizeClass[printSettings.logoSize]} shrink-0`}></div>}
                        <div className={`${printSettings.titlePosition === "Left" ? "text-left" : printSettings.titlePosition === "Right" ? "text-right" : "text-center"} w-full`}>
                            <h1 className="text-xl font-bold mb-1">{companySettings.name}</h1>
                            {printSettings.showAddress && <p className="text-xs text-gray-600 whitespace-pre-line mb-1">{companySettings.address}</p>}
                            {(printSettings.showPhone || printSettings.showEmail) && (
                                <p className="text-xs text-gray-600 whitespace-pre-line">
                                    {printSettings.showPhone && (
                                        <>
                                            <i className="ri-phone-fill mr-2"></i>
                                            {companySettings.phone}
                                        </>
                                    )}
                                    {printSettings.showPhone && printSettings.showEmail && <span className="mx-2">|</span>}
                                    {printSettings.showEmail && (
                                        <>
                                            <i className="ri-mail-fill mr-2"></i>
                                            {companySettings.email}
                                        </>
                                    )}
                                </p>
                            )}
                        </div>
                        {printSettings.logoPosition === "Left" && printSettings.titlePosition === "Center" && printSettings.showLogo && <div className={`${logoSizeClass[printSettings.logoSize]} shrink-0`}></div>}
                        {printSettings.showLogo && printSettings.logoPosition === "Right" && companySettings.logo && <img src={`${getImageURL(companySettings.logo)}?v=${Date.now()}`} className={`${logoSizeClass[printSettings.logoSize]} shrink-0 object-contain`} />}
                    </div>
                    <HorizontalLine />
                </>
            )}
            {printSettings.billTitle && <div className="text-center text-xl font-bold my-3">{printSettings.billTitle}</div>}
            <div className="flex justify-between text-sm mt-3 w-full">
                <div className="flex-1">
                    {printSettings.showClientDetails && (
                        <>
                            <p className={classes.printLabel}>Bill To</p>
                            {client && (
                                <>
                                    <p className="font-semibold">{client.name}</p>
                                    {printSettings.showClientAddress && <p className="text-xs text-gray-600 whitespace-pre-line">{client.address}</p>}
                                    {printSettings.showClientPhone && <p className="text-xs text-gray-600 whitespace-pre-line">{client.phone}</p>}
                                    {printSettings.showClientEmail && <p className="text-xs text-gray-600 whitespace-pre-line">{client.email}</p>}
                                </>
                            )}
                        </>
                    )}
                </div>
                <div className="text-right">
                    <div className="grid grid-cols-[auto_auto] gap-y-2 gap-x-5 text-sm items-center">
                        <div className={classes.printLabel}>Invoice #:</div>
                        <div className="text-xs">{data.number}</div>
                        {companySettings.gstin && (
                            <>
                                <div className={classes.printLabel}>GSTIN:</div>
                                <div className="text-xs">{companySettings.gstin}</div>
                            </>
                        )}
                        {data.date && (
                            <>
                                <div className={classes.printLabel}>Date:</div>
                                <div className="text-xs">{new Date(data.date).toLocaleDateString("en-GB")}</div>
                            </>
                        )}
                        {data.dueDate && (
                            <>
                                <div className={classes.printLabel}>Due Date:</div>
                                <div className="text-xs">{new Date(data.dueDate).toLocaleDateString("en-GB")}</div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageHeader;
