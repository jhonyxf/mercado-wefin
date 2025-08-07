import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms'; 
import { RateUpdateModalComponent } from './rate-update-modal.component';

describe('RateUpdateModalComponent', () => {
  let component: RateUpdateModalComponent;
  let fixture: ComponentFixture<RateUpdateModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RateUpdateModalComponent],
      imports: [ReactiveFormsModule]
    });
    fixture = TestBed.createComponent(RateUpdateModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
