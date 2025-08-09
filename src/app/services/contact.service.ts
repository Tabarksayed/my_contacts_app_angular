import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Contact {
  id: number;
  name: string;
  phone: string;
  email: string;
  dateAdded: string;
}

const STORAGE_KEY = 'my_contacts_app_data';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contactsSubject = new BehaviorSubject<Contact[]>(this.loadContacts());
  contacts$ = this.contactsSubject.asObservable();
  private nextId: number;

  constructor() {
    this.nextId = this.contactsSubject.value.length > 0
      ? Math.max(...this.contactsSubject.value.map((c: Contact) => c.id)) + 1
      : 1;
  }

  private loadContacts(): Contact[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        return JSON.parse(data);
      } catch {
        return [];
      }
    }
    return [
      { id: 1, name: 'Ahmed Ali', phone: '01234567890', email: 'ahmed@example.com', dateAdded: new Date().toISOString() },
      { id: 2, name: 'Sara Mona', phone: '01098765432', email: 'sara@example.com', dateAdded: new Date().toISOString() }
    ];
  }

  private saveContacts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.contactsSubject.value));
  }

  getContacts() {
    return this.contacts$;
  }

  addContact(data: Omit<Contact, 'id' | 'dateAdded'>) {
    const newContact: Contact = {
      id: this.nextId++,
      dateAdded: new Date().toISOString(),
      ...data
    };
    this.contactsSubject.next([newContact, ...this.contactsSubject.value]);
    this.saveContacts();
  }

  updateContact(updated: Contact) {
    const updatedList = this.contactsSubject.value.map((c: Contact) =>
      c.id === updated.id ? updated : c
    );
    this.contactsSubject.next(updatedList);
    this.saveContacts();
  }

  deleteContact(id: number) {
    const filtered = this.contactsSubject.value.filter((c: Contact) => c.id !== id);
    this.contactsSubject.next(filtered);
    this.saveContacts();
  }

  phoneExists(phone: string, excludeId?: number): boolean {
    const cleanPhone = phone.replace(/\D/g, '');
    return this.contactsSubject.value.some((c: Contact) =>
      c.phone.replace(/\D/g, '') === cleanPhone && c.id !== excludeId
    );
  }
}
