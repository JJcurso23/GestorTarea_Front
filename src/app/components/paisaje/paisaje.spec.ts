import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paisaje } from './paisaje';

describe('Paisaje', () => {
  let component: Paisaje;
  let fixture: ComponentFixture<Paisaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paisaje],
    }).compileComponents();

    fixture = TestBed.createComponent(Paisaje);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
