// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // << مهم جداً لنظام ngModel

import { AppComponent } from './app.component';
import { ContactListComponent } from './components/contact-list/contact-list.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { ContactItemComponent } from './components/contact-item/contact-item.component';

import { PhoneFormatPipe } from './pipes/phone-format.pipe';
import { SearchFilterPipe } from './pipes/search-filter.pipe';
import { DateFormatPipe } from './pipes/date-format.pipe';

@NgModule({
  declarations: [
    AppComponent,
    ContactListComponent,
    ContactFormComponent,
    ContactItemComponent,
    PhoneFormatPipe,
    SearchFilterPipe,
    DateFormatPipe
  ],
  imports: [
    BrowserModule,
    FormsModule // << لازم هنا
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
