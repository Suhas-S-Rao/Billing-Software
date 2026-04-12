export type Page = {
    name: string;
    icon: string;
    tagLine: string;
};

export type TailwindColors = "red" | "orange" | "amber" | "yellow" | "lime" | "green" | "emerald" | "teal" | "cyan" | "sky" | "blue" | "indigo" | "violet" | "purple" | "fuchsia" | "pink" | "rose" | "slate" | "gray" | "zinc" | "neutral" | "stone" | "taupe" | "mauve" | "mist" | "olive";

export type TailwindColorsShades = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

export type Tile = {
    title: string;
    icon: string;
    color: TailwindColors;
    value: string | number;
};

export type DashboardData = {
    tiles: Tile[];
};

export type RecentActivity = {
    title: string;
    placeholder: string;
    data: string[];
};

export type ClientData = {
    id?: string;
    name: string;
    phone: string;
    email: string;
    pan: string;
    gstin: string;
    address: string;
    notes: string;
    status: "Active" | "Inactive";
};

export type ClientModalProps = {
    isOpen: boolean;
    onClose: () => void;
    clientData?: ClientData;
    onSave: (clientData: ClientData) => void;
    readonly?: boolean;
};

export type ServiceData = {
    id?: string;
    name: string;
    description: string;
    price: number;
    status: "Active" | "Inactive";
    cgst: number;
    sgst: number;
    igst: number;
};

export type ServiceModalProps = {
    isOpen?: boolean;
    onClose: () => void;
    onSave: (service: ServiceData) => void;
    serviceData?: ServiceData;
    readonly?: boolean;
};

export type InvoiceStatus = "Draft" | "Paid" | "Unpaid" | "Partial" | "Overdue" | "Cancelled";

export type PaymentMode = "Cash" | "BankTransfer" | "UPI" | "Card" | "Cheque";

export type DiscountType = "PERCENT" | "INR";

export type InvoiceItem = {
    id: string;
    serviceName: string;
    description?: string;
    quantity: number;
    price: number;
    discountType: DiscountType;
    discount: number;
    taxableAmt: number;
    cgst: number;
    sgst: number;
    igst: number;
    taxAmt: number;
    total: number;
};

export type Payment = {
    id: string;
    mode: PaymentMode;
    amount: number;
    date: Date;
    notes?: string;
};

export type InvoiceData = {
    id: string;
    number: string;
    date: Date;
    dueDate?: Date;
    clientId: string;
    items: InvoiceItem[];
    status: InvoiceStatus;
    payments: Payment[];
    total: number;
    balance: number;
    sgst: number;
    cgst: number;
    igst: number;
    amountPaid: number;
    taxableAmt: number;
};

export type InvoiceModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: InvoiceData) => void;
    invoiceData?: InvoiceData;
    readonly?: boolean;
};

export type ToggleButtonProps = {
    label?: string;
    required?: boolean;
    status: boolean;
    onToggle: () => void;
    labels?: [string, string];
    disabled?: boolean;
};

export type TextAreaInputProps = {
    label?: string;
    required?: boolean;
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
};

export type PaperSize = "A4" | "A5" | "Letter";

type TitlePostions = "Left" | "Center" | "Right";
type LogoPostions = "Left" | "Right";
type LogoSize = "Small" | "Medium" | "Large";
type QRCodeType = "With Total" | "Without Total";
export type PrintSettings = {
    id: string;
    paperSize: PaperSize;
    paperWidth: number;
    paperHeight: number;
    marginTop: number;
    marginBottom: number;
    marginLeft: number;
    marginRight: number;
    font: string;
    billTitle: string;
    showHeader: boolean;
    showAddress: boolean;
    showPhone: boolean;
    showEmail: boolean;
    logoSize: LogoSize;
    showLogo: boolean;
    logoPosition: LogoPostions;
    titlePosition: TitlePostions;
    showClientDetails: boolean;
    showClientAddress: boolean;
    showClientPhone: boolean;
    showClientEmail: boolean;
    showFooterText: boolean;
    footerText: string;
    showSignature: boolean;
    signature: string;
    showBankDetails: boolean;
    showUpiQRcode: boolean;
    qrCodeType: QRCodeType;
};

export type CompanySettings = {
    name: string;
    address: string;
    phone: string;
    email?: string;
    gstin?: string;
    pan?: string;
    logo?: string;
    bank?: string;
    branch?: string;
    accountNo?: string;
    ifscCode?: string;
    upiId?: string;
};

export type ModalFields<T> = {
    label: string;
    name: Extract<keyof T, string>;
    type: InputType;
    required: boolean;
    values?: [string, string];
};

export type ModalProps<T> = {
    isOpen: boolean;
    onClose: () => void;
    data: T;
    fields: ModalFields<T>[];
    onSave: (data: T) => void;
    readonly: boolean;
    title: string;
};

export type InputType = "text" | "tel" | "email" | "number" | "textarea" | "toggle" | "password";

export type TextInputProps = {
    label?: string;
    required?: boolean;
    value?: string;
    onChange: (val: string) => void;
    disabled?: boolean;
    placeholder?: string;
    type?: "text" | "tel" | "email" | "password";
};

export type NumberInputProps = {
    label?: string;
    required?: boolean;
    value: string | number;
    onChange: (val: number) => void;
    disabled?: boolean;
    placeholder?: string;
    min?: number;
    max?: number;
};

export type UploadImageProps = {
    label: string;
    required?: boolean;
    onChange: (file: File | undefined) => void;
    disabled?: boolean;
    previewSize?: string;
    preview?: string;
    buttonLabel: string;
};

type Option = {
    id: string;
    value: string;
};

export type SearchableSelectProps = {
    label?: string;
    required?: boolean;
    options: Option[];
    value?: string;
    onChange: (id: string) => void;
    placeholder?: string;
    disabled?: boolean;
    searchable?: boolean;
};

export type ChartColorNames = "navyBlue" | "royalBlue" | "skyBlue" | "cyan" | "teal" | "emerald" | "amber" | "orange" | "rose" | "pink" | "violet" | "indigo";

export type BarChartPoint = { x: string | string[]; y: number };

export type BarChartDataset = {
    label: string;
    data: BarChartPoint[];
    color: ChartColorNames;
};

export type BarChartProps = {
    datasets: BarChartDataset[];
    stacked?: boolean;
    valueType?: "number" | "rupees";
};

export type PieChartDataset = {
    label: string;
    value: number;
    color: ChartColorNames;
};

export type PieChartProps = {
    datasets: PieChartDataset[];
    valueType: "number" | "rupees";
};

export type FAQ = {
    question: string;
    answer: string;
};

export type HelpGuides = {
    id: string;
    title: string;
    description: string;
    steps: { title: string; description: string }[];
};

export type Status = "All" | "Active" | "Inactive";

export type TableFilterProps = {
    status: Status;
    addBtnLabel: string;
    searchText: string;
    placeholder: string;
    onSearchInput: (searchText: string) => void;
    onStatusChange: (status: Status) => void;
    onBtnClick: () => void;
};

export type ConfirmButton = {
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "danger";
};

export type ConfirmModalProps = {
    isOpen: boolean;
    header: string;
    message: string;
    buttons: ConfirmButton[];
};

export type PrintPreviewProp = {
    printSettings: PrintSettings;
    companySettings: CompanySettings;
    data: InvoiceData;
    settingsPreview?: boolean;
};

export type SendEmail = {
    name: string;
    email: string;
    subject: string;
    message: string;
    companyName: string;
    companyAddress: string;
    companyPhone: string;
    companyEmail: string;
};

export type ResetLoginData = {
    currentUsername: string;
    currentPassword: string;
    newUsername: string;
    newPassword: string;
    rememberUsername:boolean;
};
