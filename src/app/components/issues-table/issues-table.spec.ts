import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuesTable } from './issues-table';

describe('IssuesTable', () => {
  let component: IssuesTable;
  let fixture: ComponentFixture<IssuesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssuesTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssuesTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
