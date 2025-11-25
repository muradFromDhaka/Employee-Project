import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {

   companyName = 'Tech Innovators Ltd.';
  location = 'Dhanmondi, Dhaka, Bangladesh';
  email = 'info@techinnovators.com';
  phone = '+880 1234 567890';
  currentYear = new Date().getFullYear();

  contactForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      alert(`Thank you, ${this.contactForm.value.name}! We have received your message.`);
      this.contactForm.reset();
    } else {
      alert('Please fill all fields correctly.');
    }
  }

}
