import { numberFormat } from "../../helper";
import type { InvoiceItem } from "../../types";

type PageBodyProps = {
    pageNumber: number;
    totalPages: number;
    items: { index: number; item: InvoiceItem }[];
    registerRow: (el: HTMLTableRowElement | null) => void;
};
const PageBody = ({pageNumber, totalPages, items, registerRow }: PageBodyProps) => {
    return (
        <div key={"pageBody-" + pageNumber} id={"pageBody-" + pageNumber} className="flex-1 overflow-hidden py-3">
            {pageNumber !== 1 && <p className="pb-3 font-semibold w-full text-left">Continued from Page {pageNumber - 1}...</p>}
            <div className="border border-gray-200 rounded-lg">
                <table className="w-full text-xs">
                    <thead id={"pageBodyTable-" + pageNumber} className="bg-gray-100 text-gray-700">
                        <tr>
                            <th rowSpan={2} className="rounded-tl-lg"></th>
                            <th rowSpan={2} className="p-2 text-center border-r-1 w-[35%]">
                                Service
                            </th>
                            <th rowSpan={2} className="p-2 text-center border-r-1">
                                Qty
                            </th>
                            <th rowSpan={2} className="p-2 text-center border-r-1">
                                Price
                            </th>
                            <th rowSpan={2} className="p-2 text-center border-r-1">
                                Discount
                            </th>
                            <th rowSpan={2} className="p-2 text-center border-r-1">
                                Taxable Amt
                            </th>
                            <th colSpan={2} className="p-2 text-center border-r-1">
                                Tax
                            </th>
                            <th rowSpan={2} className="p-2 text-center rounded-tr-lg">
                                Sub Total
                            </th>
                        </tr>
                        <tr>
                            <th className="p-2 text-center border-r-1 border-t-1 w-[5%]">%</th>
                            <th className="p-2 text-center border-r-1 border-t-1 w-[10%]">Amt</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((x) => {
                            return (
                                <tr ref={registerRow} key={x.index} className="border-b last:border-b-0">
                                    <td className="p-2 text-left border-r-1">{x.index}</td>
                                    <td className="p-2 text-left border-r-1">
                                        <p className="font-bold">{x.item.serviceName}</p>
                                        {x.item.description && <p>{x.item.description}</p>}
                                    </td>
                                    <td className="p-2 text-right border-r-1">{x.item.quantity}</td>
                                    <td className="p-2 text-right border-r-1">₹{numberFormat(x.item.price)}</td>
                                    <td className="p-2 text-right border-r-1">{x.item.discount === 0 ? "-" : x.item.discountType === "INR" ? "₹" + numberFormat(x.item.discount) : x.item.discount + "%"}</td>
                                    <td className="p-2 text-right border-r-1">₹{numberFormat(x.item.taxableAmt)}</td>
                                    <td className="p-2 text-right border-r-1">{x.item.cgst + x.item.sgst + x.item.igst}</td>
                                    <td className="p-2 text-right border-r-1">₹{numberFormat(x.item.taxAmt)}</td>
                                    <td className="p-2 text-right">₹{numberFormat(x.item.total)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            {pageNumber !== totalPages && <p className="pt-3 font-semibold w-full text-right">Continued in Page {pageNumber + 1}...</p>}
        </div>
    );
};

export default PageBody;
