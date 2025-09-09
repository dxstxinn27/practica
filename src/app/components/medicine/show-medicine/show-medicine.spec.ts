import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowMedicine } from './show-medicine';

describe('ShowMedicine', () => {
  let component: ShowMedicine;
  let fixture: ComponentFixture<ShowMedicine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowMedicine]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowMedicine);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
