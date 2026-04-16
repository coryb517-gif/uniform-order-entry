import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SoftrolService } from '../../services/softrol.service';

type Status = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-employee-transfer',
  templateUrl: './employee-transfer.component.html',
  styleUrls: ['./employee-transfer.component.scss']
})
export class EmployeeTransferComponent {
  form: FormGroup;
  status: Status = 'idle';
  resultMsg = '';
  showConn = false;

  constructor(private fb: FormBuilder, private softrol: SoftrolService) {
    this.form = this.fb.group({
      // Connection
      user:     ['', Validators.required],
      password: ['', Validators.required],
      dbName:   ['', Validators.required],
      // From
      oldCust: ['', Validators.required],
      oldDept: ['', Validators.required],
      oldEmp:  ['', Validators.required],
      // To
      newCust:   ['', Validators.required],
      newDept:   ['', Validators.required],
      newEmp:    ['', Validators.required],
      newLocker: [''],
      newStop:   ['']
    });
  }

  get submitting(): boolean { return this.status === 'submitting'; }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    this.status = 'submitting';
    this.resultMsg = '';

    this.softrol.employeeTransfer(
      { User: v.user, Password: v.password, DbName: v.dbName },
      v.oldCust, v.oldDept, v.oldEmp,
      v.newCust, v.newDept, v.newEmp,
      v.newLocker, v.newStop
    ).subscribe({
      next: result => {
        if (result.Successful) {
          this.status = 'success';
          this.resultMsg = result.ReturnMsg || 'Employee transferred successfully.';
        } else {
          this.status = 'error';
          this.resultMsg = result.ReturnMsg || 'Transfer failed.';
        }
      },
      error: err => {
        this.status = 'error';
        this.resultMsg = err?.message ?? 'Network error — check connection settings.';
      }
    });
  }

  reset(): void {
    this.status = 'idle';
    this.resultMsg = '';
    this.form.patchValue({
      oldCust: '', oldDept: '', oldEmp: '',
      newCust: '', newDept: '', newEmp: '',
      newLocker: '', newStop: ''
    });
    this.form.markAsUntouched();
  }

  err(field: string): boolean {
    const c = this.form.get(field);
    return !!(c?.invalid && c?.touched);
  }
}
