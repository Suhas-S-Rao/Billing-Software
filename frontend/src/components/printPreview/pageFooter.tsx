import QRCode from "react-qr-code";
import { classes } from "../../constants";
import { getImageURL, numberFormat, numberToWords } from "../../helper";
import type { CompanySettings, InvoiceData, PrintSettings } from "../../types";
import { HorizontalLine, VerticalLine } from "../separatorLines";

type PageFooterProps = {
    printSettings: PrintSettings;
    companySettings: CompanySettings;
    data: InvoiceData;
    pageNumber: number;
    totalPages: number;
};

const PageFooter = ({ printSettings, companySettings, data, pageNumber, totalPages }: PageFooterProps) => {
    return (
        <>
            <div key={"pageFooter-" + pageNumber} id={"pageFooter-" + pageNumber} className="flex flex-col">
                {(totalPages === 1 || pageNumber === totalPages) && (
                    <>
                        <HorizontalLine />
                        <div className={`flex flex-row justify-${!printSettings.showBankDetails ? "end" : "between"} items-end my-3 gap-3 w-full`}>
                            {printSettings.showBankDetails && (
                                <>
                                    <div className="flex flex-col flex-1 justify-end text-sm w-72">
                                        <div className={classes.printHeader}>Bank Details</div>
                                        <div className="grid grid-cols-2 items-center gap-2">
                                            <span className={classes.printLabel}>Bank</span>
                                            <span className="text-right">{companySettings.bank}</span>
                                        </div>
                                        <div className="grid grid-cols-2 items-center gap-2">
                                            <span className={classes.printLabel}>Branch</span>
                                            <span className="text-right">{companySettings.branch}</span>
                                        </div>
                                        <div className="grid grid-cols-2 items-center gap-2">
                                            <span className={classes.printLabel}>Account Number</span>
                                            <span className="text-right">{companySettings.accountNo}</span>
                                        </div>
                                        <div className="grid grid-cols-2 items-center gap-2">
                                            <span className={classes.printLabel}>IFSC Code</span>
                                            <span className="text-right">{companySettings.ifscCode}</span>
                                        </div>
                                        <div className="grid grid-cols-2 items-center gap-2">
                                            <span className={classes.printLabel}>UPI Id</span>
                                            <span className="text-right">{companySettings.upiId}</span>
                                        </div>
                                    </div>
                                    <VerticalLine />
                                    {printSettings.showUpiQRcode && companySettings.upiId && companySettings.name && (
                                        <>
                                            <div className="my-auto">
                                                <QRCode value={`upi://pay?pa=${companySettings.upiId}&pn=${encodeURIComponent(companySettings.name)}${printSettings.qrCodeType === "With Total" ? `&am=${data.total}` : ""}&cu=INR`} size={128} />
                                            </div>
                                            <VerticalLine />
                                        </>
                                    )}
                                </>
                            )}
                            <div className="flex flex-col justify-end text-sm w-64">
                                <div className="grid grid-cols-2 font-semibold items-center">
                                    <span className={classes.label}>Taxable Amount</span>
                                    <span className="text-right">₹ {numberFormat(data.taxableAmt)}</span>
                                </div>
                                <div className="flex gap-1 flex-col text-xs">
                                    <div className="grid grid-cols-2 items-center">
                                        <span>SGST</span>
                                        <span className="text-right">₹ {numberFormat(data.sgst)}</span>
                                    </div>
                                    <div className="grid grid-cols-2 items-center">
                                        <span>CGST</span>
                                        <span className="text-right">₹ {numberFormat(data.cgst)}</span>
                                    </div>
                                    <div className="grid grid-cols-2 items-center">
                                        <span>IGST</span>
                                        <span className="text-right">₹ {numberFormat(data.igst)}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 font-semibold items-center mb-1">
                                    <span className={classes.label}>Total tax </span>
                                    <span className="text-right">₹ {numberFormat(data.sgst + data.cgst + data.igst)}</span>
                                </div>
                                <HorizontalLine />
                                <div className="grid grid-cols-2 font-semibold items-center pt-1">
                                    <span className={classes.printHeader}>Total</span>
                                    <span className="text-right">₹ {numberFormat(data.total)}</span>
                                </div>
                            </div>
                        </div>
                        <HorizontalLine />
                        <div className="flex flex-row justify-between my-3 gap-3">
                            <div className="flex-1 items-center">
                                <span className={classes.printHeader}>Total in words:</span>
                                <p className="wordbreak text-sm">{numberToWords(data.total)}</p>
                            </div>
                            <VerticalLine />
                            <div className="h-16 flex flex-col items-center justify-end w-64">
                                {printSettings.signature && printSettings.showSignature && <img src={getImageURL(printSettings.signature)} className="flex-1 w-full object-contain min-h-0" alt="signature" />}
                                <p className="text-center text-sm font-semibold">Signature</p>
                            </div>
                        </div>
                    </>
                )}
                <HorizontalLine />
            </div>
            <div key={"pageFooterText-" + pageNumber} id={"pageFooterText-" + pageNumber} className="flex flex-row items-end pt-3">
                <div className="flex-1">{printSettings.showFooterText && <p className="text-xs text-gray-600">{printSettings.footerText}</p>}</div>
                <div>
                    <p className="text-xs">
                        {`Page ${pageNumber} of ${totalPages}`}
                    </p>
                </div>
            </div>
        </>
    );
};

export default PageFooter;
