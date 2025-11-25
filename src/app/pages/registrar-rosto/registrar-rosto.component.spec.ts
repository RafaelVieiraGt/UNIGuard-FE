import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarRostoComponent } from './registrar-rosto.component';

describe('RegistrarRostoComponent', () => {
  let component: RegistrarRostoComponent;
  let fixture: ComponentFixture<RegistrarRostoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarRostoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarRostoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
