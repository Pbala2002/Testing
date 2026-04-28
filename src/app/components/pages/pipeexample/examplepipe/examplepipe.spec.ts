import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Examplepipe } from './examplepipe';

describe('Examplepipe', () => {
  let component: Examplepipe;
  let fixture: ComponentFixture<Examplepipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Examplepipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Examplepipe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
