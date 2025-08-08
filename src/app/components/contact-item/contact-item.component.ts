import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-contact-item',
  templateUrl: './contact-item.component.html'
})
export class ContactItemComponent {
  @Input() contact!: Contact;
  @Output() edit = new EventEmitter<Contact>();
  @Output() delete = new EventEmitter<number>();

  onEdit() {
    this.edit.emit(this.contact);
  }

  onDelete() {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.delete.emit(this.contact.id);
    }
  }
}
