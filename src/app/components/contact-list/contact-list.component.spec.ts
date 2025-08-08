import { Component } from '@angular/core';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
})
export class ContactListComponent {
  contacts: Contact[] = [];
  searchQuery = '';
  editingContact: Contact | null = null;
  isFormOpen = false;

  constructor(private contactService: ContactService) {
    this.contactService.getContacts().subscribe((list) => {
      this.contacts = list;
    });
  }

  get filteredContacts(): Contact[] {
    const q = this.searchQuery.toLowerCase().trim();
    if (!q) return this.contacts;
    return this.contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.replace(/\D/g, '').includes(q.replace(/\D/g, ''))
    );
  }

  openForm() {
    this.editingContact = null;
    this.isFormOpen = true;
  }

  closeForm() {
    this.isFormOpen = false;
  }

  startEdit(contact: Contact) {
    this.editingContact = { ...contact };
    this.isFormOpen = true;
  }

  saveContact(data: { name: string; phone: string; email: string }) {
    if (this.editingContact && this.editingContact.id) {
      const updatedContact: Contact = { ...this.editingContact, ...data };
      this.contactService.updateContact(updatedContact);
    } else {
      this.contactService.addContact(data);
    }
    this.closeForm();
  }

  deleteContact(id: number) {
    this.contactService.deleteContact(id);
  }
}
