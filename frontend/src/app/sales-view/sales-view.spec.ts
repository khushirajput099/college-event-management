import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesView } from './sales-view';

describe('SalesView', () => {
  let component: SalesView;
  let fixture: ComponentFixture<SalesView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesView],
    }).compileComponents();

    fixture = TestBed.createComponent(SalesView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
