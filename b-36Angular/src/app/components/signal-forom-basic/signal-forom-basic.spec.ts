import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalForomBasic } from './signal-forom-basic';

describe('SignalForomBasic', () => {
  let component: SignalForomBasic;
  let fixture: ComponentFixture<SignalForomBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalForomBasic],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalForomBasic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
