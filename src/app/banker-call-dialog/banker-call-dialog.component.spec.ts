import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';

import { BankerCallDialogComponent } from './banker-call-dialog.component';
import { AppModule } from '../app.module';

describe('BankerCallDialogComponent', () => {
  let component: BankerCallDialogComponent;
  let fixture: ComponentFixture<BankerCallDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [
        {
          provide: MatDialogRef,
          useValue: { close: jasmine.createSpy('close') }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankerCallDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
