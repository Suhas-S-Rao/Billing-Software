import { classes } from "../constants";
import type { CompanySettings, PrintSettings } from "../types";
import { getImageURL, numberFormat, numberToWords } from "../helper";
import { useData } from "../context/dataContext";
type PrintPreviewProp = {
    printSettings: PrintSettings
    companySettings: CompanySettings
}
const logoSizeClass = {
    Small: "h-10 w-10",
    Medium: "h-15 w-15",
    Large: "h-20 w-20",
}
const PrintPreview = ({ printSettings, companySettings }: PrintPreviewProp) => {
    const { clients } = useData();

    const alignment =
        printSettings.titlePosition === "Left"
            ? "text-left"
            : printSettings.titlePosition === "Right"
                ? "text-right"
                : "text-center";
    return (
        <div className="flex flex-col bg-white shadow-md justify-between shrink-0"
            style={{
                paddingTop: `${printSettings.marginTop}mm`,
                paddingBottom: `${printSettings.marginBottom}mm`,
                paddingLeft: `${printSettings.marginLeft}mm`,
                paddingRight: `${printSettings.marginRight}mm`,
                width: `${printSettings.paperWidth}mm`,
                height: `${printSettings.paperHeight}mm`
            }}>
            <div>
                {printSettings.showHeader &&
                    <>
                        <div className={`flex gap-5 items-center justify-${printSettings.titlePosition.toLowerCase()} mb-5 w-full max-h-max`}>
                            {printSettings.showLogo && printSettings.logoPosition !== "Right" &&
                                <img src={`${getImageURL(companySettings.logo)}?v=${Date.now()}`} className={`${logoSizeClass[printSettings.logoSize]} shrink-0 object-contain`} />
                            }
                            {(printSettings.logoPosition === "Right" && printSettings.titlePosition === "Center" && printSettings.showLogo) &&
                                <div className={`${logoSizeClass[printSettings.logoSize]} shrink-0`}></div>
                            }
                            <div className={`${alignment} w-full`}>
                                <h1 className="text-xl font-bold mb-1">{companySettings.name}</h1>
                                {printSettings.showAddress &&
                                    <p className="text-sm text-gray-600 whitespace-pre-line mb-1">{companySettings.address}</p>
                                }
                                {(printSettings.showPhone || printSettings.showEmail) &&
                                    <p className="text-sm text-gray-600 whitespace-pre-line">
                                        {printSettings.showPhone &&
                                            <>
                                                <i className="ri-phone-fill mr-2"></i>{companySettings.phone}
                                            </>
                                        }
                                        {printSettings.showPhone && printSettings.showEmail &&
                                            <span className="mx-2">|</span>
                                        }
                                        {printSettings.showEmail &&
                                            <>
                                                <i className="ri-mail-fill mr-2"></i>{companySettings.email}
                                            </>
                                        }
                                    </p>
                                }
                            </div>
                            {((printSettings.logoPosition === "Left" && printSettings.titlePosition === "Center") && printSettings.showLogo) &&
                                <div className={`${logoSizeClass[printSettings.logoSize]} shrink-0`}></div>
                            }
                            {printSettings.showLogo && printSettings.logoPosition === "Right" &&
                                <img src={`${getImageURL(companySettings.logo)}?v=${Date.now()}`} className={`${logoSizeClass[printSettings.logoSize]} shrink-0 object-contain`} />
                            }
                        </div>
                        <div className="h-px w-full bg-gray-400 my-2"></div>
                    </>
                }
                <div className="text-center text-2xl font-bold mb-8">
                    INVOICE
                </div>
                <div className="flex justify-between text-sm mb-8 w-full">
                    <div className="flex-1">
                        {printSettings.showClientDetails &&
                            <>
                                <p className={classes.label}>Bill To</p>
                                <p>{clients[0]?.name}</p>
                                {printSettings.showClientAddress &&
                                    <p className="text-sm text-gray-600 whitespace-pre-line">{clients[0]?.address}</p>
                                }
                                {printSettings.showClientPhone &&
                                    <p className="text-sm text-gray-600 whitespace-pre-line">{clients[0]?.phone}</p>
                                }
                                {printSettings.showClientEmail &&
                                    <p className="text-sm text-gray-600 whitespace-pre-line">{clients[0]?.email}</p>
                                }
                            </>
                        }
                    </div>
                    <div className="text-right">
                        <div className="grid grid-cols-[auto_auto] gap-y-2 gap-x-5 text-sm">
                            <div className="font-medium">Invoice #:</div>
                            <div>INV-001</div>
                            {companySettings.gstin &&
                                <>
                                    <div className="font-medium">GSTIN:</div>
                                    <div>{companySettings.gstin}</div>
                                </>
                            }
                            <div className="font-medium">Date:</div>
                            <div>10/03/2026</div>
                            <div className="font-medium">Due Date:</div>
                            <div>10/03/2026</div>
                        </div>
                    </div>
                </div>
                <div className="border border-gray-200 rounded-lg overflow-hiddden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="text-left px-3 py-2 border-r w-[40%]">Service</th>
                                <th className="text-right px-3 py-2 border-r w-[15%]">Price</th>
                                <th className="text-right px-3 py-2 border-r w-[15%]">Qty</th>
                                <th className="text-right px-3 py-2 border-r w-[15%]">Tax</th>
                                <th className="text-right px-3 py-2 w-[15%]">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b">
                                <td className="px-3 py-2 border-r">Website Design</td>
                                <td className="px-3 py-2 text-right border-r">₹15,000</td>
                                <td className="px-3 py-2 text-right border-r">1</td>
                                <td className="px-3 py-2 text-right border-r">0%</td>
                                <td className="px-3 py-2 text-right">₹15,000</td>
                            </tr>
                            <tr className="border-b">
                                <td className="px-3 py-2 border-r">Hosting Setup</td>
                                <td className="px-3 py-2 text-right border-r">₹2,000</td>
                                <td className="px-3 py-2 text-right border-r">1</td>
                                <td className="px-3 py-2 text-right border-r">0%</td>
                                <td className="px-3 py-2 text-right">₹2,000</td>
                            </tr>
                            <tr className="border-b">
                                <td className="px-3 py-2 border-r">Hosting Setup</td>
                                <td className="px-3 py-2 text-right border-r">₹2,000</td>
                                <td className="px-3 py-2 text-right border-r">1</td>
                                <td className="px-3 py-2 text-right border-r">0%</td>
                                <td className="px-3 py-2 text-right">₹2,000</td>
                            </tr>
                            <tr className="border-b">
                                <td className="px-3 py-2 border-r">Hosting Setup</td>
                                <td className="px-3 py-2 text-right border-r">₹2,000</td>
                                <td className="px-3 py-2 text-right border-r">1</td>
                                <td className="px-3 py-2 text-right border-r">0%</td>
                                <td className="px-3 py-2 text-right">₹2,000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div>
                <div className="flex justify-end mt-6 text-sm">
                    <div className="grid grid-cols-[auto_auto] gap-y-2 gap-x-12 w-64">
                        <span>Subtotal</span>
                        <span className="text-right">₹17,000</span>

                        <span>Tax</span>
                        <span className="text-right">₹3,060</span>

                        <span>Discount</span>
                        <span className="text-right">₹1,000</span>

                        <span className="font-semibold text-lg">Total</span>
                        <span className="text-right font-semibold text-lg">₹{numberFormat(1111111111)}</span>
                    </div>
                </div>
                {printSettings.showSignature &&
                    <div className="h-10 flex justify-between my-10">
                        <p>{numberToWords(19060.01)}</p>
                        <img src={`${getImageURL( printSettings.signature)}?v=${Date.now()}`} className="w-[25%] shrink-0 object-contain" />
                    </div>
                }
                {printSettings.showFooter &&
                    <div className="mt-6 text-center text-xs text-gray-500">
                        {printSettings.footerText}
                    </div>
                }
            </div>
        </div>
    )
}

export default PrintPreview;