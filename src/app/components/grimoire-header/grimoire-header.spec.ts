import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrimoireHeader } from './grimoire-header';

describe('GrimoireHeader', () => {
  let component: GrimoireHeader;
  let fixture: ComponentFixture<GrimoireHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrimoireHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(GrimoireHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
