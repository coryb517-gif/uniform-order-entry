import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import {
  AuthObj, ResultInfo, ResultWorkOrder,
  Customer, CustomerDept, CustomerEmployee, DeliveryData, DeliverySeq,
  EmployeeProduct, EmployeeProductEmblems,
  ST_Work_Order, ST_WO_Item, ST_WO_Emblem,
  Emblem, Supplier, ProductsGarments, ProductSizes,
  Routes, RouteStops, Triple, OrderedPair
} from '../models/softrol.models';

const SERVICE_URL = 'http://demo.softrol.com/StockroomServiceV2/Interface1.asmx';
const NS = 'http://tempuri.org/';

@Injectable({ providedIn: 'root' })
export class SoftrolService {

  constructor(private http: HttpClient) {}

  // ── Connectivity ──────────────────────────────────────────────────────────

  hello(): Observable<string> {
    const body = this.envelope('Hello', '');
    return this.post('Hello', body).pipe(
      map(doc => this.text(doc, 'HelloResult') ?? '')
    );
  }

  // ── Customers ─────────────────────────────────────────────────────────────

  customerAddUpdate(auth: AuthObj, customer: Customer, deliveryData: DeliveryData): Observable<ResultInfo> {
    const body = this.envelope('Customer_AddUpdate', `
      ${this.authXml(auth)}
      <vCustomer>${this.customerXml(customer)}</vCustomer>
      <vDeliveryData>${this.deliveryDataXml(deliveryData)}</vDeliveryData>
    `);
    return this.post('Customer_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'Customer_AddUpdateResult'))
    );
  }

  customerDeptAddUpdate(auth: AuthObj, dept: CustomerDept): Observable<ResultInfo> {
    const body = this.envelope('CustomerDept_AddUpdate', `
      ${this.authXml(auth)}
      <vCustomerDept>${this.customerDeptXml(dept)}</vCustomerDept>
    `);
    return this.post('CustomerDept_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'CustomerDept_AddUpdateResult'))
    );
  }

  customerEmployeeAddUpdate(auth: AuthObj, emp: CustomerEmployee): Observable<ResultInfo> {
    const body = this.envelope('CustomerEmployee_AddUpdate', `
      ${this.authXml(auth)}
      <vCustomerEmp>${this.customerEmployeeXml(emp)}</vCustomerEmp>
    `);
    return this.post('CustomerEmployee_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'CustomerEmployee_AddUpdateResult'))
    );
  }

  // ── Employees / Products ─────────────────────────────────────────────────

  employeeProductAddUpdate(auth: AuthObj, prod: EmployeeProduct): Observable<ResultInfo> {
    const body = this.envelope('EmployeeProduct_AddUpdate', `
      ${this.authXml(auth)}
      <vEmployeeProd>${this.employeeProductXml(prod)}</vEmployeeProd>
    `);
    return this.post('EmployeeProduct_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'EmployeeProduct_AddUpdateResult'))
    );
  }

  employeeProductEmblemAddUpdate(auth: AuthObj, emblem: EmployeeProductEmblems): Observable<ResultInfo> {
    const body = this.envelope('Employee_Product_Emblem_AddUpdate', `
      ${this.authXml(auth)}
      <vEmployee_ProductEmblem>
        ${this.opt('Code', emblem.Code)}
        ${this.opt('Customer_Code', emblem.Customer_Code)}
        ${this.opt('Department_Code', emblem.Department_Code)}
        ${this.opt('Employee_Code', emblem.Employee_Code)}
        ${this.opt('Product_Code', emblem.Product_Code)}
        ${this.opt('Emblem_Code', emblem.Emblem_Code)}
        ${this.opt('Location_Code', emblem.Location_Code)}
        ${this.opt('Comments', emblem.Comments)}
      </vEmployee_ProductEmblem>
    `);
    return this.post('Employee_Product_Emblem_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'Employee_Product_Emblem_AddUpdateResult'))
    );
  }

  employeeProductConvert(
    auth: AuthObj,
    customerCode: string, departmentCode: string, employeeCode: string,
    productCode: string, oldSize1: string, oldSize2: string,
    newSize1: string, newSize2: string
  ): Observable<ResultInfo> {
    const body = this.envelope('Employee_Product_Convert', `
      ${this.authXml(auth)}
      ${this.opt('CustomerCode', customerCode)}
      ${this.opt('DepartmentCode', departmentCode)}
      ${this.opt('EmployeeCode', employeeCode)}
      ${this.opt('ProductCode', productCode)}
      ${this.opt('OldSize1', oldSize1)}
      ${this.opt('OldSize2', oldSize2)}
      ${this.opt('NewSize1', newSize1)}
      ${this.opt('NewSize2', newSize2)}
    `);
    return this.post('Employee_Product_Convert', body).pipe(
      map(doc => this.parseResult(doc, 'Employee_Product_ConvertResult'))
    );
  }

  employeeProductTransfer(
    auth: AuthObj,
    oldCust: string, oldDept: string, oldEmp: string,
    productCode: string, size1: string, size2: string,
    newCust: string, newDept: string, newEmp: string
  ): Observable<ResultInfo> {
    const body = this.envelope('Employee_Product_Transfer', `
      ${this.authXml(auth)}
      ${this.opt('OldCust', oldCust)}
      ${this.opt('OlbDept', oldDept)}
      ${this.opt('OldEmp', oldEmp)}
      ${this.opt('ProductCode', productCode)}
      ${this.opt('Size1', size1)}
      ${this.opt('Size2', size2)}
      ${this.opt('NewCust', newCust)}
      ${this.opt('NewDept', newDept)}
      ${this.opt('NewEmp', newEmp)}
    `);
    return this.post('Employee_Product_Transfer', body).pipe(
      map(doc => this.parseResult(doc, 'Employee_Product_TransferResult'))
    );
  }

  employeeTransfer(
    auth: AuthObj,
    oldCust: string, oldDept: string, oldEmp: string,
    newCust: string, newDept: string, newEmp: string,
    newLocker: string, newStop: string
  ): Observable<ResultInfo> {
    const body = this.envelope('Employee_Transfer', `
      ${this.authXml(auth)}
      ${this.opt('OldCust', oldCust)}
      ${this.opt('OlbDept', oldDept)}
      ${this.opt('OldEmp', oldEmp)}
      ${this.opt('NewCust', newCust)}
      ${this.opt('NewDept', newDept)}
      ${this.opt('NewEmp', newEmp)}
      ${this.opt('NewLocker', newLocker)}
      ${this.opt('NewStop', newStop)}
    `);
    return this.post('Employee_Transfer', body).pipe(
      map(doc => this.parseResult(doc, 'Employee_TransferResult'))
    );
  }

  employeeUpdateStop(
    auth: AuthObj,
    cust: string, dept: string, emp: string,
    oldStop: string, newStop: string
  ): Observable<ResultInfo> {
    const body = this.envelope('Employee_Update_Stop', `
      ${this.authXml(auth)}
      ${this.opt('Cust', cust)}
      ${this.opt('Dept', dept)}
      ${this.opt('Emp', emp)}
      ${this.opt('OldStop', oldStop)}
      ${this.opt('NewStop', newStop)}
    `);
    return this.post('Employee_Update_Stop', body).pipe(
      map(doc => this.parseResult(doc, 'Employee_Update_StopResult'))
    );
  }

  // ── Work Orders ──────────────────────────────────────────────────────────

  workOrderAdd(auth: AuthObj, workOrder: ST_Work_Order): Observable<{ result: ResultInfo; workOrder: ST_Work_Order | null }> {
    const body = this.envelope('WorkOrder_Add', `
      ${this.authXml(auth)}
      <vWorkOrder>${this.workOrderXml(workOrder)}</vWorkOrder>
    `);
    return this.post('WorkOrder_Add', body).pipe(
      map(doc => ({
        result: this.parseResult(doc, 'WorkOrder_AddResult'),
        workOrder: this.parseWorkOrder(doc, 'vWorkOrder')
      }))
    );
  }

  workOrderUpdate(auth: AuthObj, workOrder: ST_Work_Order): Observable<ResultInfo> {
    const body = this.envelope('WorkOrder_Update', `
      ${this.authXml(auth)}
      <vWorkOrder>${this.workOrderXml(workOrder)}</vWorkOrder>
    `);
    return this.post('WorkOrder_Update', body).pipe(
      map(doc => this.parseResult(doc, 'WorkOrder_UpdateResult'))
    );
  }

  workOrderStatus(auth: AuthObj, woCode: string): Observable<ResultWorkOrder> {
    const body = this.envelope('WorkOrder_Status', `
      ${this.authXml(auth)}
      ${this.opt('vWoCode', woCode)}
    `);
    return this.post('WorkOrder_Status', body).pipe(
      map(doc => {
        const resEl = doc.getElementsByTagNameNS(NS, 'WorkOrder_StatusResult')[0];
        return {
          Successful: this.textIn(resEl, 'Successful') === 'true',
          ReturnMsg: this.textIn(resEl, 'ReturnMsg'),
          objST_Work_Order: this.parseWorkOrder(doc, 'objST_Work_Order')
        } as ResultWorkOrder;
      })
    );
  }

  // ── Emblems ──────────────────────────────────────────────────────────────

  emblemAddUpdate(auth: AuthObj, emblem: Emblem): Observable<ResultInfo> {
    const body = this.envelope('Emblem_AddUpdate', `
      ${this.authXml(auth)}
      <vEmblem>${this.emblemXml(emblem)}</vEmblem>
    `);
    return this.post('Emblem_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'Emblem_AddUpdateResult'))
    );
  }

  // ── Suppliers ────────────────────────────────────────────────────────────

  supplierAddUpdate(auth: AuthObj, supplier: Supplier): Observable<ResultInfo> {
    const body = this.envelope('Supplier_AddUpdate', `
      ${this.authXml(auth)}
      <vSupplier>${this.supplierXml(supplier)}</vSupplier>
    `);
    return this.post('Supplier_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'Supplier_AddUpdateResult'))
    );
  }

  // ── Products / Garments ──────────────────────────────────────────────────

  productsGarmentsAddUpdate(auth: AuthObj, product: ProductsGarments): Observable<ResultInfo> {
    const body = this.envelope('ProductsGarments_AddUpdate', `
      ${this.authXml(auth)}
      <vProduct>${this.productGarmentXml(product)}</vProduct>
    `);
    return this.post('ProductsGarments_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'ProductsGarments_AddUpdateResult'))
    );
  }

  productSizeAddUpdate(auth: AuthObj, productCode: string, sizeCode: string, sizes: ProductSizes[]): Observable<ResultInfo> {
    const sizesXml = sizes.map(s => `
      <Product_Sizes>
        ${this.opt('SIZE1', s.SIZE1)}
        ${this.opt('SIZE2', s.SIZE2)}
        <USE_ALT_SUPPLIER>${s.USE_ALT_SUPPLIER}</USE_ALT_SUPPLIER>
        ${this.opt('Size_DESCRIPTION', s.Size_DESCRIPTION)}
      </Product_Sizes>
    `).join('');
    const body = this.envelope('Product_Size_AddUpdate', `
      ${this.authXml(auth)}
      ${this.opt('Product_Code', productCode)}
      ${this.opt('Size_Code', sizeCode)}
      <Product_Sizes>${sizesXml}</Product_Sizes>
    `);
    return this.post('Product_Size_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'Product_Size_AddUpdateResult'))
    );
  }

  importGarments(
    fromDB: string, toDB: AuthObj,
    fromBranch: string, fromCust: string, fromDept: string, fromEmployee: string,
    toCust: string, toDept: string, toEmployee: string
  ): Observable<ResultInfo> {
    const body = this.envelope('ImportGarments', `
      ${this.opt('FromDB', fromDB)}
      <ToDB>${this.authXml(toDB)}</ToDB>
      ${this.opt('FromBranch', fromBranch)}
      ${this.opt('FromCust', fromCust)}
      ${this.opt('FromDept', fromDept)}
      ${this.opt('FromEmployee', fromEmployee)}
      ${this.opt('ToCust', toCust)}
      ${this.opt('ToDept', toDept)}
      ${this.opt('ToEmployee', toEmployee)}
    `);
    return this.post('ImportGarments', body).pipe(
      map(doc => this.parseResult(doc, 'ImportGarmentsResult'))
    );
  }

  // ── Routes ───────────────────────────────────────────────────────────────

  routeAddUpdate(auth: AuthObj, route: Routes): Observable<ResultInfo> {
    const body = this.envelope('Route_AddUpdate', `
      ${this.authXml(auth)}
      <vRoute>${this.routeXml(route)}</vRoute>
    `);
    return this.post('Route_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'Route_AddUpdateResult'))
    );
  }

  routeAddUpdate2(auth: AuthObj, route: Routes, branchCode: string): Observable<ResultInfo> {
    const body = this.envelope('Route_AddUpdate2', `
      ${this.authXml(auth)}
      <vRoute>${this.routeXml(route)}</vRoute>
      ${this.opt('objBranch_Code', branchCode)}
    `);
    return this.post('Route_AddUpdate2', body).pipe(
      map(doc => this.parseResult(doc, 'Route_AddUpdate2Result'))
    );
  }

  routeStopsAddUpdate(auth: AuthObj, stop: RouteStops): Observable<ResultInfo> {
    const body = this.envelope('RouteStops_AddUpdate', `
      ${this.authXml(auth)}
      <vRoute_Stop>
        ${this.opt('Stop_Code', stop.Stop_Code)}
        ${this.opt('Route_Code', stop.Route_Code)}
        ${this.opt('Description', stop.Description)}
        ${this.opt('Instructions', stop.Instructions)}
        ${this.opt('Delivery_Time', stop.Delivery_Time)}
        ${this.opt('Delivery_Address1', stop.Delivery_Address1)}
        ${this.opt('Delivery_Address2', stop.Delivery_Address2)}
        ${this.opt('Delivery_Address3', stop.Delivery_Address3)}
        ${this.opt('Delivery_City', stop.Delivery_City)}
        ${this.opt('Delivery_State', stop.Delivery_State)}
        ${this.opt('Delivery_Postal_Code', stop.Delivery_Postal_Code)}
        ${this.opt('Delivery_Country_Code', stop.Delivery_Country_Code)}
        <Stop_Number>${stop.Stop_Number}</Stop_Number>
        ${this.opt('Frequency', stop.Frequency)}
        ${this.opt('Setup_Instr', stop.Setup_Instr)}
        <Service_Time>${stop.Service_Time}</Service_Time>
        ${this.opt('Contact_Sequence_Nbr', stop.Contact_Sequence_Nbr)}
        <Basket_Cnt>${stop.Basket_Cnt}</Basket_Cnt>
      </vRoute_Stop>
    `);
    return this.post('RouteStops_AddUpdate', body).pipe(
      map(doc => this.parseResult(doc, 'RouteStops_AddUpdateResult'))
    );
  }

  transferRoute(auth: AuthObj, routeCode: string, oldBranch: string, newBranch: string): Observable<ResultInfo> {
    const body = this.envelope('Transfer_Route', `
      ${this.authXml(auth)}
      ${this.opt('RouteCode', routeCode)}
      ${this.opt('OldBranch', oldBranch)}
      ${this.opt('NewBranch', newBranch)}
    `);
    return this.post('Transfer_Route', body).pipe(
      map(doc => this.parseResult(doc, 'Transfer_RouteResult'))
    );
  }

  // ── Generic table helpers ────────────────────────────────────────────────

  tripleTableReplace(auth: AuthObj, tableName: string, values: Triple[]): Observable<ResultInfo> {
    const valXml = values.map(v => `
      <Triple>
        ${this.opt('key', v.key)}
        ${this.opt('Value1', v.Value1)}
        ${this.opt('Value2', v.Value2)}
      </Triple>
    `).join('');
    const body = this.envelope('TripleTable_Replace', `
      ${this.authXml(auth)}
      ${this.opt('vTableName', tableName)}
      <vValues>${valXml}</vValues>
    `);
    return this.post('TripleTable_Replace', body).pipe(
      map(doc => this.parseResult(doc, 'TripleTable_ReplaceResult'))
    );
  }

  tupleTableReplace(auth: AuthObj, tableName: string, values: OrderedPair[]): Observable<ResultInfo> {
    const valXml = values.map(v => `
      <Ordered_Pair>
        ${this.opt('key', v.key)}
        ${this.opt('Value', v.Value)}
      </Ordered_Pair>
    `).join('');
    const body = this.envelope('TupleTable_Replace', `
      ${this.authXml(auth)}
      ${this.opt('vTableName', tableName)}
      <vValues>${valXml}</vValues>
    `);
    return this.post('TupleTable_Replace', body).pipe(
      map(doc => this.parseResult(doc, 'TupleTable_ReplaceResult'))
    );
  }

  // ── Test / Diagnostic ────────────────────────────────────────────────────

  testUpdateRouteStop(): Observable<ResultInfo> {
    const body = this.envelope('Test_updateRoute_Stop', '');
    return this.post('Test_updateRoute_Stop', body).pipe(
      map(doc => this.parseResult(doc, 'Test_updateRoute_StopResult'))
    );
  }

  testCustomerEmployee(): Observable<ResultInfo> {
    const body = this.envelope('Test_CustomerEmployee', '');
    return this.post('Test_CustomerEmployee', body).pipe(
      map(doc => this.parseResult(doc, 'Test_CustomerEmployeeResult'))
    );
  }

  // ── Private: HTTP ─────────────────────────────────────────────────────────

  private post(action: string, body: string): Observable<Document> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': `${NS}${action}`
    });
    return this.http.post(SERVICE_URL, body, { headers, responseType: 'text' }).pipe(
      map(xml => new DOMParser().parseFromString(xml, 'text/xml'))
    );
  }

  // ── Private: XML building ─────────────────────────────────────────────────

  private envelope(operation: string, inner: string): string {
    return `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <${operation} xmlns="${NS}">
      ${inner}
    </${operation}>
  </soap:Body>
</soap:Envelope>`;
  }

  /** Emits an optional string element; omits it when value is null/undefined. */
  private opt(tag: string, value: string | null | undefined): string {
    return value != null ? `<${tag}>${this.esc(value)}</${tag}>` : '';
  }

  private esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  private authXml(a: AuthObj): string {
    return `<vUser>
      ${this.opt('User', a.User)}
      ${this.opt('Password', a.Password)}
      ${this.opt('DbName', a.DbName)}
    </vUser>`;
  }

  private customerXml(c: Customer): string {
    return `
      ${this.opt('CustomerCode', c.CustomerCode)}
      ${this.opt('Name', c.Name)}
      ${this.opt('MailingAddress1', c.MailingAddress1)}
      ${this.opt('MailingAddress2', c.MailingAddress2)}
      ${this.opt('MailingAddress3', c.MailingAddress3)}
      ${this.opt('MailingCity', c.MailingCity)}
      ${this.opt('MailingState', c.MailingState)}
      ${this.opt('MailingPostalCode', c.MailingPostalCode)}
      ${this.opt('Phone', c.Phone)}
      ${this.opt('Fax', c.Fax)}
      ${this.opt('Notes', c.Notes)}
      ${this.opt('StartDate', c.StartDate)}
      <Active_Code>${c.Active_Code}</Active_Code>
    `;
  }

  private customerDeptXml(d: CustomerDept): string {
    return `
      ${this.opt('CustomerCode', d.CustomerCode)}
      ${this.opt('DepartmentCode', d.DepartmentCode)}
      ${this.opt('Description', d.Description)}
      <ActiveCode>${d.ActiveCode}</ActiveCode>
    `;
  }

  private customerEmployeeXml(e: CustomerEmployee): string {
    return `
      ${this.opt('CustomerCode', e.CustomerCode)}
      ${this.opt('DepartmentCode', e.DepartmentCode)}
      ${this.opt('EmployeeCode', e.EmployeeCode)}
      ${this.opt('FirstName', e.FirstName)}
      ${this.opt('LastName', e.LastName)}
      <ActiveCode>${e.ActiveCode}</ActiveCode>
      ${this.opt('Notes', e.Notes)}
      ${this.opt('LockerNum', e.LockerNum)}
      ${this.opt('StopCode', e.StopCode)}
      ${this.opt('Display_Name', e.Display_Name)}
      ${this.opt('UserDef_1', e.UserDef_1)}
      ${this.opt('UserDef_2', e.UserDef_2)}
    `;
  }

  private deliveryDataXml(d: DeliveryData): string {
    const seqXml = (d.DeliverySeq ?? []).map(s => `
      <Delivery_Seq>
        <DayInCycle>${s.DayInCycle}</DayInCycle>
        <SeqNum>${s.SeqNum}</SeqNum>
      </Delivery_Seq>
    `).join('');
    return `
      ${this.opt('BranchCode', d.BranchCode)}
      ${this.opt('RouteCode', d.RouteCode)}
      ${this.opt('CustomerCode', d.CustomerCode)}
      <DeliverySeq>${seqXml}</DeliverySeq>
    `;
  }

  private employeeProductXml(p: EmployeeProduct): string {
    return `
      ${this.opt('code', p.code)}
      ${this.opt('CustomerCode', p.CustomerCode)}
      ${this.opt('DepartmentCode', p.DepartmentCode)}
      ${this.opt('EmployeeCode', p.EmployeeCode)}
      ${this.opt('ProductCode', p.ProductCode)}
      <Quota>${p.Quota}</Quota>
      ${this.opt('InitialGrade', p.InitialGrade)}
      ${this.opt('ReplacementGrade', p.ReplacementGrade)}
      ${this.opt('Size1', p.Size1)}
      ${this.opt('Size2', p.Size2)}
      ${this.opt('StartDate', p.StartDate)}
      ${this.opt('StopDate', p.StopDate)}
      ${this.opt('Status', p.Status)}
    `;
  }

  private workOrderXml(w: ST_Work_Order): string {
    const itemsXml = (w.Items ?? []).map(i => `
      <ST_WO_Item>
        ${this.opt('WoCode', i.WoCode)}
        <ItemId>${i.ItemId}</ItemId>
        ${this.opt('ProductCode', i.ProductCode)}
        <ProductType>${i.ProductType}</ProductType>
        ${this.opt('Size1', i.Size1)}
        ${this.opt('Size2', i.Size2)}
        <Qty>${i.Qty}</Qty>
        ${this.opt('GradeRequest', i.GradeRequest)}
        <ExpectedPickCount>${i.ExpectedPickCount}</ExpectedPickCount>
        <ActualOrderCount>${i.ActualOrderCount}</ActualOrderCount>
        ${this.opt('EmpProductCode', i.EmpProductCode)}
        ${this.opt('PurchReqCode', i.PurchReqCode)}
        ${this.opt('RemovedEmpProd', i.RemovedEmpProd)}
        ${this.opt('DeliveryDate', i.DeliveryDate)}
        <SalePrice>${i.SalePrice}</SalePrice>
        ${this.opt('CloseDate', i.CloseDate)}
        ${this.opt('Comment', i.Comment)}
        <Apply_Label>${i.Apply_Label}</Apply_Label>
        <Emblems>${(i.Emblems ?? []).map(e => `
          <ST_WO_EMBLEMS>
            ${this.opt('WoCode', e.WoCode)}
            <ItemId>${e.ItemId}</ItemId>
            ${this.opt('EmblemCode', e.EmblemCode)}
          </ST_WO_EMBLEMS>`).join('')}
        </Emblems>
      </ST_WO_Item>
    `).join('');
    return `
      ${this.opt('WOCode', w.WOCode)}
      ${this.opt('CustomerCode', w.CustomerCode)}
      ${this.opt('DepartmentCode', w.DepartmentCode)}
      ${this.opt('EmployeeCode', w.EmployeeCode)}
      ${this.opt('StopCode', w.StopCode)}
      ${this.opt('OrderDate', w.OrderDate)}
      ${this.opt('InProcessDate', w.InProcessDate)}
      ${this.opt('PurchaseReqDate', w.PurchaseReqDate)}
      ${this.opt('CloseDate', w.CloseDate)}
      ${this.opt('CancleDate', w.CancleDate)}
      ${this.opt('ReasonCode', w.ReasonCode)}
      <State>${w.State}</State>
      ${this.opt('Comment', w.Comment)}
      <Items>${itemsXml}</Items>
      <Priority>${w.Priority}</Priority>
      <EnteredDate>${w.EnteredDate}</EnteredDate>
      ${this.opt('EnteredBy', w.EnteredBy)}
    `;
  }

  private emblemXml(e: Emblem): string {
    return `
      ${this.opt('EmblemCode', e.EmblemCode)}
      ${this.opt('CustomerCode', e.CustomerCode)}
      ${this.opt('Description', e.Description)}
      ${this.opt('ChargeCode', e.ChargeCode)}
      ${this.opt('EmblemType', e.EmblemType)}
      ${this.opt('MerrowColor', e.MerrowColor)}
      ${this.opt('FabricColor', e.FabricColor)}
      ${this.opt('DesignColor', e.DesignColor)}
      ${this.opt('SupplierCode', e.SupplierCode)}
      ${this.opt('Comments', e.Comments)}
      <Charge>${e.Charge}</Charge>
      ${this.opt('EmbSize', e.EmbSize)}
      ${this.opt('Location', e.Location)}
      ${this.opt('DesignColor2', e.DesignColor2)}
      ${this.opt('SupplierPartNum', e.SupplierPartNum)}
      <ActiveCode>${e.ActiveCode}</ActiveCode>
      <OneTimeChg>${e.OneTimeChg}</OneTimeChg>
    `;
  }

  private supplierXml(s: Supplier): string {
    return `
      ${this.opt('SupplierCode', s.SupplierCode)}
      ${this.opt('Name', s.Name)}
      ${this.opt('Address1', s.Address1)}
      ${this.opt('Address2', s.Address2)}
      ${this.opt('Address3', s.Address3)}
      ${this.opt('City', s.City)}
      ${this.opt('StateCode', s.StateCode)}
      ${this.opt('PostalCode', s.PostalCode)}
      ${this.opt('Phone', s.Phone)}
      ${this.opt('Fax', s.Fax)}
      ${this.opt('Email', s.Email)}
      ${this.opt('WwwAddress', s.WwwAddress)}
      <ActiveCode>${s.ActiveCode}</ActiveCode>
      ${this.opt('Notes', s.Notes)}
    `;
  }

  private productGarmentXml(p: ProductsGarments): string {
    return `
      ${this.opt('ProductCode', p.ProductCode)}
      ${this.opt('Name', p.Name)}
      ${this.opt('CategoryCode', p.CategoryCode)}
      ${this.opt('SupplierCode', p.SupplierCode)}
      ${this.opt('MeasureCode', p.MeasureCode)}
      ${this.opt('ColorCode', p.ColorCode)}
      ${this.opt('GenderCode', p.GenderCode)}
      ${this.opt('ClosureCode', p.ClosureCode)}
      <UnitsInStock>${p.UnitsInStock}</UnitsInStock>
      <UnitsAssigned>${p.UnitsAssigned}</UnitsAssigned>
      <RawUnits>${p.RawUnits}</RawUnits>
      <UnitsOnOrder>${p.UnitsOnOrder}</UnitsOnOrder>
      <ReorderQuantity>${p.ReorderQuantity}</ReorderQuantity>
      <LastOrderQuantity>${p.LastOrderQuantity}</LastOrderQuantity>
      ${this.opt('LeadTime', p.LeadTime)}
      <ReorderPoint>${p.ReorderPoint}</ReorderPoint>
      <UnitPrice>${p.UnitPrice}</UnitPrice>
      <LastPrice>${p.LastPrice}</LastPrice>
      <SalePrice>${p.SalePrice}</SalePrice>
      <UnitCharge>${p.UnitCharge}</UnitCharge>
      <ExpectedWashings>${p.ExpectedWashings}</ExpectedWashings>
      <MaxWashings>${p.MaxWashings}</MaxWashings>
      <ActiveCode>${p.ActiveCode}</ActiveCode>
      ${this.opt('MaterialBlend', p.MaterialBlend)}
      ${this.opt('AltSupplierCode', p.AltSupplierCode)}
      ${this.opt('Location', p.Location)}
      ${this.opt('SupplierProductCode', p.SupplierProductCode)}
      ${this.opt('AltSupplierProductCode', p.AltSupplierProductCode)}
      <ReplacementBoxQty>${p.ReplacementBoxQty}</ReplacementBoxQty>
      <DeprAmount>${p.DeprAmount}</DeprAmount>
      <DeprMonths>${p.DeprMonths}</DeprMonths>
      <SugRetailPrice>${p.SugRetailPrice}</SugRetailPrice>
      <ReplacementChargeRate>${p.ReplacementChargeRate}</ReplacementChargeRate>
      <SupplierListPrice>${p.SupplierListPrice}</SupplierListPrice>
      <SupplierDiscPct>${p.SupplierDiscPct}</SupplierDiscPct>
      <OversizeAdjPct>${p.OversizeAdjPct}</OversizeAdjPct>
      <SpecialcutAdjPct>${p.SpecialcutAdjPct}</SpecialcutAdjPct>
      ${this.opt('CogItem', p.CogItem)}
      ${this.opt('SizeCode', p.SizeCode)}
      <Weight>${p.Weight}</Weight>
      ${this.opt('GarType', p.GarType)}
      ${this.opt('Size1', p.Size1)}
      ${this.opt('Size2', p.Size2)}
      ${this.opt('SizeDescription', p.SizeDescription)}
    `;
  }

  private routeXml(r: Routes): string {
    return `
      ${this.opt('Route_Code', r.Route_Code)}
      ${this.opt('Description', r.Description)}
      <Frequency_Type>${r.Frequency_Type}</Frequency_Type>
      ${this.opt('Frequency', r.Frequency)}
      ${this.opt('Start_Time', r.Start_Time)}
      <Estimated_Distance>${r.Estimated_Distance}</Estimated_Distance>
      <Estimated_Time>${r.Estimated_Time}</Estimated_Time>
    `;
  }

  // ── Private: XML parsing ──────────────────────────────────────────────────

  private parseResult(doc: Document, tag: string): ResultInfo {
    const el = doc.getElementsByTagNameNS(NS, tag)[0]
      ?? doc.getElementsByTagName(tag)[0];
    return {
      Successful: this.textIn(el, 'Successful') === 'true',
      ReturnMsg: this.textIn(el, 'ReturnMsg')
    };
  }

  private parseWorkOrder(doc: Document, containerTag: string): ST_Work_Order | null {
    const el = doc.getElementsByTagNameNS(NS, containerTag)[0]
      ?? doc.getElementsByTagName(containerTag)[0];
    if (!el) return null;

    const itemEls = Array.from(el.getElementsByTagNameNS(NS, 'ST_WO_Item').length
      ? el.getElementsByTagNameNS(NS, 'ST_WO_Item')
      : el.getElementsByTagName('ST_WO_Item'));

    const items: ST_WO_Item[] = itemEls.map(i => {
      const emblemEls = Array.from(
        i.getElementsByTagNameNS(NS, 'ST_WO_EMBLEMS').length
          ? i.getElementsByTagNameNS(NS, 'ST_WO_EMBLEMS')
          : i.getElementsByTagName('ST_WO_EMBLEMS')
      );
      return {
        WoCode: this.textIn(i, 'WoCode'),
        ItemId: Number(this.textIn(i, 'ItemId') ?? 0),
        ProductCode: this.textIn(i, 'ProductCode'),
        ProductType: Number(this.textIn(i, 'ProductType') ?? 0),
        Size1: this.textIn(i, 'Size1'),
        Size2: this.textIn(i, 'Size2'),
        Qty: Number(this.textIn(i, 'Qty') ?? 0),
        GradeRequest: this.textIn(i, 'GradeRequest'),
        ExpectedPickCount: Number(this.textIn(i, 'ExpectedPickCount') ?? 0),
        ActualOrderCount: Number(this.textIn(i, 'ActualOrderCount') ?? 0),
        EmpProductCode: this.textIn(i, 'EmpProductCode'),
        PurchReqCode: this.textIn(i, 'PurchReqCode'),
        RemovedEmpProd: this.textIn(i, 'RemovedEmpProd'),
        DeliveryDate: this.textIn(i, 'DeliveryDate'),
        SalePrice: Number(this.textIn(i, 'SalePrice') ?? 0),
        CloseDate: this.textIn(i, 'CloseDate'),
        Comment: this.textIn(i, 'Comment'),
        Apply_Label: this.textIn(i, 'Apply_Label') === 'true',
        Emblems: emblemEls.map(e => ({
          WoCode: this.textIn(e, 'WoCode'),
          ItemId: Number(this.textIn(e, 'ItemId') ?? 0),
          EmblemCode: this.textIn(e, 'EmblemCode')
        } as ST_WO_Emblem))
      } as ST_WO_Item;
    });

    return {
      WOCode: this.textIn(el, 'WOCode'),
      CustomerCode: this.textIn(el, 'CustomerCode'),
      DepartmentCode: this.textIn(el, 'DepartmentCode'),
      EmployeeCode: this.textIn(el, 'EmployeeCode'),
      StopCode: this.textIn(el, 'StopCode'),
      OrderDate: this.textIn(el, 'OrderDate'),
      InProcessDate: this.textIn(el, 'InProcessDate'),
      PurchaseReqDate: this.textIn(el, 'PurchaseReqDate'),
      CloseDate: this.textIn(el, 'CloseDate'),
      CancleDate: this.textIn(el, 'CancleDate'),
      ReasonCode: this.textIn(el, 'ReasonCode'),
      State: Number(this.textIn(el, 'State') ?? 0),
      Comment: this.textIn(el, 'Comment'),
      Items: items,
      Priority: Number(this.textIn(el, 'Priority') ?? 0),
      EnteredDate: this.textIn(el, 'EnteredDate') ?? '',
      EnteredBy: this.textIn(el, 'EnteredBy')
    };
  }

  /** Gets text content of first matching child element (NS-aware with fallback). */
  private textIn(parent: Element | undefined | null, tag: string): string | null {
    if (!parent) return null;
    const el = parent.getElementsByTagNameNS(NS, tag)[0]
      ?? parent.getElementsByTagName(tag)[0];
    return el?.textContent ?? null;
  }

  /** Gets text content of first element matching tag in the whole document. */
  private text(doc: Document, tag: string): string | null {
    const el = doc.getElementsByTagNameNS(NS, tag)[0]
      ?? doc.getElementsByTagName(tag)[0];
    return el?.textContent ?? null;
  }
}
