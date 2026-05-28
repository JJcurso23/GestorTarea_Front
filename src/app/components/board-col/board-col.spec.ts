import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardCol } from './board-col';

describe('BoardCol', () => {
  let component: BoardCol;
  let fixture: ComponentFixture<BoardCol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardCol],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardCol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
