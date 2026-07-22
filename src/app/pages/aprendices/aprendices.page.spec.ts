import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AprendicesPage } from './aprendices.page';


describe('AprendicesPage', () => {

  let component: AprendicesPage;
  let fixture: ComponentFixture<AprendicesPage>;


  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [AprendicesPage]

    }).compileComponents();


    fixture = TestBed.createComponent(AprendicesPage);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });


  it('should create', () => {

    expect(component).toBeTruthy();

  });


});