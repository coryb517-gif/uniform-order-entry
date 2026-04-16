// Models for Softrol StockroomService V2

export interface AuthObj {
  User: string;
  Password: string;
  DbName: string;
}

export interface ResultInfo {
  Successful: boolean;
  ReturnMsg: string | null;
}

export interface ResultWorkOrder extends ResultInfo {
  objST_Work_Order: ST_Work_Order | null;
}

// ── Customers ──────────────────────────────────────────────────────────────

export interface Customer {
  CustomerCode: string | null;
  Name: string | null;
  MailingAddress1: string | null;
  MailingAddress2: string | null;
  MailingAddress3: string | null;
  MailingCity: string | null;
  MailingState: string | null;
  MailingPostalCode: string | null;
  Phone: string | null;
  Fax: string | null;
  Notes: string | null;
  StartDate: string | null;
  Active_Code: boolean;
}

export interface CustomerDept {
  CustomerCode: string | null;
  DepartmentCode: string | null;
  Description: string | null;
  ActiveCode: boolean;
}

export interface CustomerEmployee {
  CustomerCode: string | null;
  DepartmentCode: string | null;
  EmployeeCode: string | null;
  FirstName: string | null;
  LastName: string | null;
  ActiveCode: boolean;
  Notes: string | null;
  LockerNum: string | null;
  StopCode: string | null;
  Display_Name: string | null;
  UserDef_1: string | null;
  UserDef_2: string | null;
}

export interface DeliverySeq {
  DayInCycle: number;
  SeqNum: number;
}

export interface DeliveryData {
  BranchCode: string | null;
  RouteCode: string | null;
  CustomerCode: string | null;
  DeliverySeq: DeliverySeq[];
}

// ── Employees / Products ────────────────────────────────────────────────────

export interface EmployeeProduct {
  code: string | null;
  CustomerCode: string | null;
  DepartmentCode: string | null;
  EmployeeCode: string | null;
  ProductCode: string | null;
  Quota: number;
  InitialGrade: string | null;
  ReplacementGrade: string | null;
  Size1: string | null;
  Size2: string | null;
  StartDate: string | null;
  StopDate: string | null;
  Status: string | null;
}

export interface EmployeeProductEmblems {
  Code: string | null;
  Customer_Code: string | null;
  Department_Code: string | null;
  Employee_Code: string | null;
  Product_Code: string | null;
  Emblem_Code: string | null;
  Location_Code: string | null;
  Comments: string | null;
}

// ── Work Orders ─────────────────────────────────────────────────────────────

export interface ST_WO_Emblem {
  WoCode: string | null;
  ItemId: number;
  EmblemCode: string | null;
}

export interface ST_WO_Item {
  WoCode: string | null;
  ItemId: number;
  ProductCode: string | null;
  ProductType: number;
  Size1: string | null;
  Size2: string | null;
  Qty: number;
  GradeRequest: string | null;
  ExpectedPickCount: number;
  ActualOrderCount: number;
  EmpProductCode: string | null;
  PurchReqCode: string | null;
  RemovedEmpProd: string | null;
  DeliveryDate: string | null;
  SalePrice: number;
  CloseDate: string | null;
  Comment: string | null;
  Apply_Label: boolean;
  Emblems: ST_WO_Emblem[];
}

export interface ST_Work_Order {
  WOCode: string | null;
  CustomerCode: string | null;
  DepartmentCode: string | null;
  EmployeeCode: string | null;
  StopCode: string | null;
  OrderDate: string | null;
  InProcessDate: string | null;
  PurchaseReqDate: string | null;
  CloseDate: string | null;
  CancleDate: string | null;
  ReasonCode: string | null;
  State: number;
  Comment: string | null;
  Items: ST_WO_Item[];
  Priority: number;
  EnteredDate: string;
  EnteredBy: string | null;
}

// ── Emblems ──────────────────────────────────────────────────────────────────

export interface Emblem {
  EmblemCode: string | null;
  CustomerCode: string | null;
  Description: string | null;
  ChargeCode: string | null;
  EmblemType: string | null;
  MerrowColor: string | null;
  FabricColor: string | null;
  DesignColor: string | null;
  SupplierCode: string | null;
  Comments: string | null;
  Charge: number;
  EmbSize: string | null;
  Location: string | null;
  DesignColor2: string | null;
  SupplierPartNum: string | null;
  ActiveCode: boolean;
  OneTimeChg: boolean;
}

// ── Suppliers ────────────────────────────────────────────────────────────────

export interface Supplier {
  SupplierCode: string | null;
  Name: string | null;
  Address1: string | null;
  Address2: string | null;
  Address3: string | null;
  City: string | null;
  StateCode: string | null;
  PostalCode: string | null;
  Phone: string | null;
  Fax: string | null;
  Email: string | null;
  WwwAddress: string | null;
  ActiveCode: boolean;
  Notes: string | null;
}

// ── Products / Garments ──────────────────────────────────────────────────────

export interface ProductSizes {
  SIZE1: string | null;
  SIZE2: string | null;
  USE_ALT_SUPPLIER: boolean;
  Size_DESCRIPTION: string | null;
}

export interface ProductsGarments {
  ProductCode: string | null;
  Name: string | null;
  CategoryCode: string | null;
  SupplierCode: string | null;
  MeasureCode: string | null;
  ColorCode: string | null;
  GenderCode: string | null;
  ClosureCode: string | null;
  UnitsInStock: number;
  UnitsAssigned: number;
  RawUnits: number;
  UnitsOnOrder: number;
  ReorderQuantity: number;
  LastOrderQuantity: number;
  LeadTime: string | null;
  ReorderPoint: number;
  UnitPrice: number;
  LastPrice: number;
  SalePrice: number;
  UnitCharge: number;
  ExpectedWashings: number;
  MaxWashings: number;
  ActiveCode: boolean;
  MaterialBlend: string | null;
  AltSupplierCode: string | null;
  Location: string | null;
  SupplierProductCode: string | null;
  AltSupplierProductCode: string | null;
  ReplacementBoxQty: number;
  DeprAmount: number;
  DeprMonths: number;
  SugRetailPrice: number;
  ReplacementChargeRate: number;
  SupplierListPrice: number;
  SupplierDiscPct: number;
  OversizeAdjPct: number;
  SpecialcutAdjPct: number;
  CogItem: string | null;
  SizeCode: string | null;
  Weight: number;
  GarType: string | null;
  Size1: string | null;
  Size2: string | null;
  SizeDescription: string | null;
}

// ── Routes ───────────────────────────────────────────────────────────────────

export interface Routes {
  Route_Code: string | null;
  Description: string | null;
  Frequency_Type: number;
  Frequency: string | null;
  Start_Time: string | null;
  Estimated_Distance: number;
  Estimated_Time: number;
}

export interface RouteStops {
  Stop_Code: string | null;
  Route_Code: string | null;
  Description: string | null;
  Instructions: string | null;
  Delivery_Time: string | null;
  Delivery_Address1: string | null;
  Delivery_Address2: string | null;
  Delivery_Address3: string | null;
  Delivery_City: string | null;
  Delivery_State: string | null;
  Delivery_Postal_Code: string | null;
  Delivery_Country_Code: string | null;
  Stop_Number: number;
  Frequency: string | null;
  Setup_Instr: string | null;
  Service_Time: number;
  Contact_Sequence_Nbr: string | null;
  Basket_Cnt: number;
}

// ── Generic table helpers ─────────────────────────────────────────────────────

export interface Triple {
  key: string | null;
  Value1: string | null;
  Value2: string | null;
}

export interface OrderedPair {
  key: string | null;
  Value: string | null;
}
