import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Contact } from '../../models/contact.model';
import Swal from 'sweetalert2';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
})
export class ContactFormComponent implements OnChanges {
  @Input() editContact: Contact | null = null;
  @Output() save = new EventEmitter<{ name: string; phone: string; email: string }>();
  @Output() cancel = new EventEmitter<void>();

  model = { name: '', phone: '', email: '' };

  constructor(private contactService: ContactService) {}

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

    
    if (this.contactService.phoneExists(this.model.phone, this.editContact?.id)) {
      Swal.fire({
        icon: 'warning',
        title: 'Phone Number Exists',
        text: 'This phone number is already in your contacts list.',
        confirmButtonText: 'OK',
      });
      return;
    }

    this.save.emit(this.model);
    form.resetForm();
  }

  onCancel() {
    this.cancel.emit();
  }
}
