import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

interface AdminProfile {
  name: string;
  profileImage?: string;
  profileImageUrl?: string; // Added for storing the processed image URL
  email: string;
  phone: string;
  location: string;
  username: string;
  language: string;
  timezone: string;
  notifications: boolean;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
  @ViewChild('imageInput') imageInput!: ElementRef;

  admin!: AdminProfile;
  personalForm!: FormGroup;
  accountForm!: FormGroup;

  private getStoredAdminProfile(): AdminProfile {
    const storedProfile = typeof window !== 'undefined' ? localStorage.getItem('adminProfile') : null;
    if (storedProfile) {
      return JSON.parse(storedProfile);
    }
    // Default profile if nothing is stored
    const defaultProfile: AdminProfile = {
      name: this.admin.name,
      email: this.admin.email,
      phone: this.admin.phone,
      location: this.admin.location,
      username: this.admin.username,
      language: this.admin.language,
      timezone: this.admin.timezone,
      notifications: this.admin.notifications
    };
    if (typeof window !== 'undefined') {
      localStorage.setItem('adminProfile', JSON.stringify(defaultProfile));
    }
    return defaultProfile;
  }

  isEditing = {
    personal: false,
    account: false
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.admin = this.getStoredAdminProfile();
    this.personalForm = this.fb.group({
      name: [this.admin.name],
      email: [this.admin.email],
      phone: [this.admin.phone],
      location: [this.admin.location]
    });
    this.accountForm = this.fb.group({
      username: [this.admin.username],
      language: [this.admin.language],
      timezone: [this.admin.timezone],
      notifications: [this.admin.notifications]
    });

    // Subscribe to form changes when editing is enabled
    this.personalForm.valueChanges.subscribe(values => {
      if (this.isEditing.personal) {
        this.admin = { ...this.admin, ...values };
        this.saveAdminProfile(); // Save to local storage when form changes
      }
    });

    this.accountForm.valueChanges.subscribe(values => {
      if (this.isEditing.account) {
        this.admin = { ...this.admin, ...values };
        this.saveAdminProfile(); // Save to local storage when form changes
      }
    });
  }

  triggerImageUpload(): void {
    this.imageInput.nativeElement.click();
  }

  private saveAdminProfile(): void {
    localStorage.setItem('adminProfile', JSON.stringify(this.admin));
  }

  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      
      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        
        // Create an image element to get dimensions
        const img = new Image();
        img.onload = () => {
          // Create a canvas to potentially resize the image
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Set maximum dimensions
          const maxWidth = 800;
          const maxHeight = 800;
          
          let width = img.width;
          let height = img.height;
          
          // Calculate new dimensions while maintaining aspect ratio
          if (width > maxWidth) {
            height = Math.round(height * maxWidth / width);
            width = maxWidth;
          }
          if (height > maxHeight) {
            width = Math.round(width * maxHeight / height);
            height = maxHeight;
          }
          
          // Set canvas dimensions
          canvas.width = width;
          canvas.height = height;
          
          // Draw and compress image
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Convert to compressed base64
          const compressedImage = canvas.toDataURL('image/jpeg', 0.8);
          
          // Save both original filename and compressed image
          this.admin.profileImage = file.name;
          this.admin.profileImageUrl = compressedImage;
          
          // Save to local storage
          this.saveAdminProfile();
          
          // Clean up
          canvas.remove();
        };
        img.src = result;
      };
      reader.onerror = () => {
        alert('Error reading file');
      };
      reader.readAsDataURL(file);
    }
  }

  toggleEdit(section: 'personal' | 'account'): void {
    if (this.isEditing[section]) {
      // Save changes
      if (section === 'personal') {
        this.admin = { ...this.admin, ...this.personalForm.value };
      } else {
        this.admin = { ...this.admin, ...this.accountForm.value };
      }
      this.saveAdminProfile(); // Save to local storage after updating
    }
    this.isEditing[section] = !this.isEditing[section];
  }

  changePassword(): void {
    // Implement password change logic
    console.log('Change password clicked');
  }

  enable2FA(): void {
    // Implement 2FA enablement logic
    console.log('Enable 2FA clicked');
  }
}
