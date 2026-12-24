import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrizeComponent } from './prize.component';
import { AppModule } from '../app.module';
import { PrizeType } from '../prize-type.enum';

describe('PrizeComponent', () => {
  let component: PrizeComponent;
  let fixture: ComponentFixture<PrizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PrizeComponent);
    component = fixture.componentInstance;
    component.prize = {
      name: 'Test Prize',
      prizeType: PrizeType.LowValue,
      available: true,
      value: 1,
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
