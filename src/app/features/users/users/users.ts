import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { systemUsers, type SystemUser } from '../../../data/mock-data';

@Component({
  selector: 'app-invite-user-dialog',
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Invite user</h2>
    <mat-dialog-content>
      <p class="dialog-hint">
        Demo only &mdash; this form does not create a real account or send any invite.
      </p>
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Full name</mat-label>
        <input matInput [(ngModel)]="name" name="name" />
      </mat-form-field>
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Email</mat-label>
        <input matInput type="email" [(ngModel)]="email" name="email" />
      </mat-form-field>
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Role</mat-label>
        <mat-select [(ngModel)]="role" name="role">
          <mat-option value="Administrator">Administrator</mat-option>
          <mat-option value="Staff">Staff</mat-option>
          <mat-option value="Viewer">Viewer</mat-option>
        </mat-select>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-flat-button color="primary" (click)="dialogRef.close(true)">Send invite</button>
    </mat-dialog-actions>
  `,
  styles: [
    `.full-width { width: 100%; }`,
    `.dialog-hint { color: var(--pi-text-muted); font-size: 13px; }`,
  ],
})
export class InviteUserDialog {
  readonly dialogRef = inject(MatDialogRef<InviteUserDialog>);
  name = '';
  email = '';
  role = 'Staff';
}

@Component({
  selector: 'app-users',
  imports: [MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly displayedColumns = ['name', 'email', 'role', 'active', 'lastLogin'];
  readonly users = signal<SystemUser[]>(systemUsers);

  openInviteDialog(): void {
    const ref = this.dialog.open(InviteUserDialog, { width: '420px' });
    ref.afterClosed().subscribe((sent) => {
      if (sent) {
        this.snackBar.open('Demo only \u2014 no real invite was sent.', 'Dismiss', { duration: 3500 });
      }
    });
  }
}
