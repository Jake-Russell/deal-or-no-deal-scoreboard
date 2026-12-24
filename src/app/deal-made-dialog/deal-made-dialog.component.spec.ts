import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { DealMadeDialogComponent } from './deal-made-dialog.component';
import { AppModule } from '../app.module';

describe('DealMadeDialogComponent', () => {
  let component: DealMadeDialogComponent;
  let fixture: ComponentFixture<DealMadeDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [
        {
          provide: MatDialogRef,
          useValue: { close: jasmine.createSpy('close') }
        },
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            name: 'Test Prize',
            prizeType: 'High Value',
            available: true,
            value: 10
          }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DealMadeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
