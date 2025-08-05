import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuesForm } from './issues-form';

describe('IssuesForm', () => {
  let component: IssuesForm;
  let fixture: ComponentFixture<IssuesForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssuesForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssuesForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
