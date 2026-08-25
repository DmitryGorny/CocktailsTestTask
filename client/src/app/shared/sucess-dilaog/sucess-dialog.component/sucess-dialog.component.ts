import { Component, inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

export interface SuccessDialogData {
  message: string;
}

@Component({
  selector: 'app-sucess-dialog.component',
  imports: [MatIcon],
  templateUrl: './sucess-dialog.component.html',
  styleUrl: './sucess-dialog.component.css',
})
export class SucessDialogComponent {
  public dialogRef = inject(MatDialogRef<SucessDialogComponent>);
  public data = inject<SuccessDialogData>(MAT_DIALOG_DATA);
}