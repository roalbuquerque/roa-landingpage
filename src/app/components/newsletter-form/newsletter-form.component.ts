import { Component, signal } from '@angular/core';
import { BtnPrimaryComponent } from '../btn-primary/btn-primary.component';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewsletterService } from '../../services/newsletter.service';

@Component({
  selector: 'newsletter-form',
  standalone: true,
  imports: [
    BtnPrimaryComponent,
    ReactiveFormsModule
  ],
  providers: [
    NewsletterService
  ],
  templateUrl: './newsletter-form.component.html',
  styleUrl: './newsletter-form.component.scss'
})
export class NewsletterFormComponent {
  newsletterForm!: FormGroup;
  loading = signal (false);

  constructor(private service: NewsletterService) {
    this.newsletterForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),      
    });
  }

  onSubmit(){
    this.loading.set(true);
    if(this.newsletterForm.valid){
      const name = this.newsletterForm.value.name;
      const email = this.newsletterForm.value.email;

      this.service.sendData(name, email).subscribe({
        next: (response) => {
          console.log('Success:', response);
          this.newsletterForm.reset();
          this.loading.set(false);
        },
        error: (error) => {
          console.error('Error:', error);
        }
      });

    }
  }
}
