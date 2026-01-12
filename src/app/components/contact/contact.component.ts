import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitted = false;

  onSubmit() {
    console.log('Form Submitted:', this.contactData);
    this.isSubmitted = true;

    // Reset form after 3 seconds
    setTimeout(() => {
      this.isSubmitted = false;
      this.contactData = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };
    }, 3000);
  }
}
