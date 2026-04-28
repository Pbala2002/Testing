import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newhome } from './newhome';

describe('Newhome', () => {
  let component: Newhome;
  let fixture: ComponentFixture<Newhome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newhome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Newhome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
