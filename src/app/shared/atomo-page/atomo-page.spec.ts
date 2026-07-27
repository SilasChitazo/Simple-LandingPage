import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomoPage } from './atomo-page';

describe('AtomoPage', () => {
  let component: AtomoPage;
  let fixture: ComponentFixture<AtomoPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomoPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AtomoPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
