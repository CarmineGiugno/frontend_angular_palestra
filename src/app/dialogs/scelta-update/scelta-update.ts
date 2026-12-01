import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [MatButtonModule, MatIconModule, MatButtonToggleModule, MatDialogModule, FormsModule],
  selector: 'app-scelta-update',
  styleUrl: './scelta-update.css',
  templateUrl: './scelta-update.html',
})
export class SceltaUpdate {
  updateType:any;

  private readonly dialog = inject(MatDialog);
  constructor(private dialogRef: MatDialogRef<SceltaUpdate>){}

  onUpdateTypeChange(){
    this.dialogRef.close(this.updateType)
  }

}
