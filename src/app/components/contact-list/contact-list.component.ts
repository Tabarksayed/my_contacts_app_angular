import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
})
export class ContactListComponent implements OnInit {
  contacts: Contact[] = [];
  searchQuery = '';
  editingContact: Contact | null = null;
  isFormOpen = false;

  // لتخزين الكونتاكت اللي بنرفع له صورة
  private currentContactForPhoto: Contact | null = null;

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.contactService.getContacts().subscribe(list => {
      this.contacts = list;
    });
  }

  onSearch(value: string) {
    this.searchQuery = (value || '').toString();
  }

  get filteredContacts(): Contact[] {
    const q = (this.searchQuery || '').toString().toLowerCase().trim();
    if (!q) return this.contacts;
    const qDigits = q.replace(/\D/g, '');
    return this.contacts.filter(c => {
      const name = (c.name || '').toLowerCase();
      const email = (c.email || '').toLowerCase();
      const phoneDigits = (c.phone || '').replace(/\D/g, '');
      return (
        name.includes(q) ||
        email.includes(q) ||
        (qDigits.length > 0 && phoneDigits.includes(qDigits))
      );
    });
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
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.contactService.deleteContact(id);
        Swal.fire('Deleted!', 'The contact has been deleted.', 'success');
      }
    });
  }

  triggerFileInput(contact: Contact) {
    this.currentContactForPhoto = contact;
    this.fileInput.nativeElement.value = ''; // لإعادة التعيين لو رفع نفس الملف مرتين
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0] && this.currentContactForPhoto) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = () => {
        // نحدث رابط الصورة في الكونتاكت
        this.currentContactForPhoto!.photoUrl = reader.result as string;
        this.contactService.updateContact(this.currentContactForPhoto!);
        // نحدث القائمة محليًا
        const index = this.contacts.findIndex(c => c.id === this.currentContactForPhoto!.id);
        if (index > -1) {
          this.contacts[index].photoUrl = this.currentContactForPhoto!.photoUrl;
        }
        this.currentContactForPhoto = null;
      };
      reader.readAsDataURL(file);
    }
  }
}
