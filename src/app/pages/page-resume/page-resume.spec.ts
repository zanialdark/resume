import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageResume } from './page-resume';

describe('PageResume', () => {
  let component: PageResume;
  let fixture: ComponentFixture<PageResume>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageResume]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageResume);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
