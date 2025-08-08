import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
})
export class ContactFormComponent implements OnChanges {
  @Input() editContact: Contact | null = null;
  @Output() save = new EventEmitter<{ name: string; phone: string; email: string }>();
  @Output() cancel = new EventEmitter<void>();

  model = { name: '', phone: '', email: '' };

  ngOnChanges(changes: SimpleChanges): void {
    if (this.editContact) {
      this.model = {
        name: this.editContact.name,
        phone: this.editContact.phone,
        email: this.editContact.email,
      };
    } else {
      this.model = { name: '', phone: '', email: '' };
    }
  }

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.save.emit(this.model);
    form.resetForm();
  }

  onCancel() {
    this.cancel.emit();
  }
}
