import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Issue {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: string;
  dueDate: string;
  selected?: boolean;
}

@Component({
  selector: 'app-add-issues',
  templateUrl: './add-issues.html',
  styleUrls: ['./add-issues.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class AddIssues implements OnInit {
  issues: Issue[] = [];
  filteredIssues: Issue[] = [];
  showModal = false;
  issueForm: FormGroup;
  editingIssue: Issue | null = null;
  nextId = 1;

  // Search
  searchText: string = '';

  // Pagination
  currentPage: number = 1;
  pageSize: number = 6;
  totalItems: number = 0;
  protected Math = Math; // Make Math available in the template

  constructor(private fb: FormBuilder) {
    this.issueForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      status: ['Open'],
      priority: ['Medium'],
      assignee: [''],
      dueDate: ['']
    });
  }

  ngOnInit() {
    // Only access localStorage in the browser
    if (typeof window !== 'undefined') {
      const savedIssues = localStorage.getItem('issues');
      if (savedIssues) {
        this.issues = JSON.parse(savedIssues);
        // Safely calculate next ID
        const ids = this.issues
          .map(i => parseInt(i.id.replace('100', '')))
          .filter(id => !isNaN(id));
        this.nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
      }
    }
    this.searchIssues(); // Initialize filtered issues
  }

  openAddIssueModal() {
    this.editingIssue = null;
    this.issueForm.reset({
      status: 'Open',
      priority: 'Medium'
    });
    this.showModal = true;
  }

  editIssue(issue: Issue) {
    this.editingIssue = issue;
    this.issueForm.patchValue({
      title: issue.title,
      description: issue.description,
      status: issue.status,
      priority: issue.priority,
      assignee: issue.assignee,
      dueDate: issue.dueDate
    });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingIssue = null;
    this.issueForm.reset();
  }

  onSubmit() {
    if (this.issueForm.valid) {
      const formValue = this.issueForm.value;
      
      if (this.editingIssue) {
        // Update existing issue
        const index = this.issues.findIndex(i => i.id === this.editingIssue!.id);
        if (index !== -1) {
          this.issues[index] = {
            ...this.editingIssue,
            ...formValue
          };
        }
      } else {
        // Create new issue
        const newIssue: Issue = {
          id: `100${this.nextId++}`,
          ...formValue
        };
        this.issues.push(newIssue);
      }

      // Save to localStorage
      localStorage.setItem('issues', JSON.stringify(this.issues));
      
      // Update the filtered list before closing the modal
      this.searchIssues();
      this.closeModal();
    }
  }

  deleteIssue() {
    if (this.editingIssue) {
      this.issues = this.issues.filter(i => i.id !== this.editingIssue!.id);
      localStorage.setItem('issues', JSON.stringify(this.issues));
      this.closeModal();
      this.searchIssues(); // Refresh the filtered list
    }
  }

  // Search functionality
  searchIssues() {
    if (!this.searchText) {
      this.filteredIssues = [...this.issues];
    } else {
      const searchTerm = this.searchText.toLowerCase();
      this.filteredIssues = this.issues.filter(issue => 
        issue.title.toLowerCase().includes(searchTerm) ||
        issue.description?.toLowerCase().includes(searchTerm) ||
        issue.id.toLowerCase().includes(searchTerm) ||
        issue.status.toLowerCase().includes(searchTerm) ||
        issue.assignee?.toLowerCase().includes(searchTerm)
      );
    }
    this.totalItems = this.filteredIssues.length;
    this.currentPage = 1; // Reset to first page on new search
  }

  // Pagination methods
  get totalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  get paginatedIssues(): Issue[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredIssues.slice(startIndex, startIndex + this.pageSize);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

 
}
