import { useEffect, useRef, useState } from "react";
import { clientPreview, FONT_FAMILIES } from "../../constants";
import { useData } from "../../context/dataContext";
import type { PrintPreviewProp } from "../../types";
import PageBody from "./pageBody";
import PageFooter from "./pageFooter";
import PageHeader from "./pageHeader";

const PrintPreview = ({ printSettings, companySettings, data, settingsPreview = false }: PrintPreviewProp) => {
    const [pages, setPages] = useState<any[][]>([]);
    const [ready, setReady] = useState(false);

    const rowRefs = useRef<HTMLTableRowElement[]>([]);
    const { clients } = useData();
    const client = settingsPreview ? clientPreview : clients.find((x: any) => x.id === data.clientId);

    useEffect(() => {
        const el = document.getElementById("print-section-1");
        if (!el) return;

        let timeout: any;

        const observer = new ResizeObserver(() => {
            clearTimeout(timeout);

            timeout = setTimeout(() => {
                if (!data.items.length) return;
                if (!rowRefs.current.length) return;
                const PAGE_HEIGHT = document.getElementById("print-section-1")?.offsetHeight || 0;
                const headerHeight = document.getElementById("pageHeader-1")?.offsetHeight || 0;
                const footerHeight = document.getElementById("pageFooter-1")?.offsetHeight || 0;
                const footerTextHeight = document.getElementById("pageFooterText-1")?.offsetHeight || 0;
                const tableHeaderHeight = document.getElementById("pageBodyTable-1")?.offsetHeight || 0;
                const marginsHeight = 3.7795275591 * (printSettings.marginTop + printSettings.marginBottom);
                const buffer = 100;
                const usable = PAGE_HEIGHT - buffer - marginsHeight - headerHeight - footerTextHeight - tableHeaderHeight;

                const normalLimit = usable;
                const lastLimit = usable - footerHeight;

                const heights = rowRefs.current.map((row) => row.getBoundingClientRect().height);
                const result: any[][] = [];
                let current: any[] = [];
                let height = 0;
                for (let i = 0; i < data.items.length; i++) {
                    const rowH = heights[i] || 40;
                    const remaining = data.items.length - i;
                    const limit = remaining === 1 ? lastLimit : normalLimit;
                    if (height + rowH > limit) {
                        result.push(current);
                        current = [];
                        height = 0;
                    }
                    current.push({ index: i + 1, item: data.items[i] });
                    height += rowH;
                }
                if (current.length) {
                    result.push(current);
                }
                setPages(result);
                setReady(true);
            }, 10);
        });

        observer.observe(el);

        return () => {
            observer.disconnect();
            clearTimeout(timeout);
        };
    }, [data, printSettings, companySettings]);
    return (
        <div id="print-root" className="flex flex-col gap-5">
            {(ready ? pages : [data.items]).map((pageItems, i) => {
                return (
                    <div
                        key={"print-section-" + (i + 1)}
                        id={"print-section-" + (i + 1)}
                        className="flex flex-col bg-white shadow-md justify-between shrink-0"
                        style={{
                            paddingTop: `${printSettings.marginTop}mm`,
                            paddingBottom: `${printSettings.marginBottom}mm`,
                            paddingLeft: `${printSettings.marginLeft}mm`,
                            paddingRight: `${printSettings.marginRight}mm`,
                            width: `${printSettings.paperWidth}mm`,
                            height: `${printSettings.paperHeight}mm`,
                            fontFamily: FONT_FAMILIES.find((x) => x.id === printSettings.font)?.value,
                        }}
                    >
                        {client && <PageHeader client={client} printSettings={printSettings} companySettings={companySettings} data={data} pageNumber={i + 1} />}
                        <PageBody
                            items={
                                ready
                                    ? pageItems
                                    : data.items.map((item, idx) => ({
                                          index: idx + 1,
                                          item,
                                      }))
                            }
                            registerRow={(el) => {
                                if (!ready && el) {
                                    rowRefs.current.push(el);
                                }
                            }}
                            pageNumber={i + 1}
                            totalPages={ready ? pages.length : 1}
                        />

                        <PageFooter printSettings={printSettings} companySettings={companySettings} data={data} pageNumber={i + 1} totalPages={ready ? pages.length : 1} />
                    </div>
                );
            })}
        </div>
    );
};

export default PrintPreview;
