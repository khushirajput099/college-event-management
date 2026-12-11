import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegeEvent } from './college-event';

describe('CollegeEvent', () => {
  let component: CollegeEvent;
  let fixture: ComponentFixture<CollegeEvent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollegeEvent],
    }).compileComponents();

    fixture = TestBed.createComponent(CollegeEvent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
