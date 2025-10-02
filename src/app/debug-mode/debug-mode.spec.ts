import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebugMode } from './debug-mode';

describe('DebugMode', () => {
  let component: DebugMode;
  let fixture: ComponentFixture<DebugMode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DebugMode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DebugMode);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
