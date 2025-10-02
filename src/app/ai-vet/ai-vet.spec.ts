import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiVet } from './ai-vet';

describe('AiVet', () => {
  let component: AiVet;
  let fixture: ComponentFixture<AiVet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiVet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiVet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
