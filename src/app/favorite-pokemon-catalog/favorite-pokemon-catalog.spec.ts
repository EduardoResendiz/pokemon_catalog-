import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavoritePokemonCatalog } from './favorite-pokemon-catalog';

describe('FavoritePokemonCatalog', () => {
  let component: FavoritePokemonCatalog;
  let fixture: ComponentFixture<FavoritePokemonCatalog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoritePokemonCatalog],
    }).compileComponents();

    fixture = TestBed.createComponent(FavoritePokemonCatalog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
