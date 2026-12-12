import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {MatTabsModule, MatTabChangeEvent } from '@angular/material/tabs';
import {NgOptimizedImage} from '@angular/common'; 


import { PokemonCard } from './pokemon-card/pokemon-card';
import { FavoritePokemonCatalog } from './favorite-pokemon-catalog/favorite-pokemon-catalog'

@Component({
  imports: [
    RouterOutlet,
    MatTabsModule,
    NgOptimizedImage,
    PokemonCard,
    FavoritePokemonCatalog
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  pokemon_card_active = false;
  pokemon_favorite_card_active = false;

  onTabChange(event: MatTabChangeEvent) {

    if (event.tab.textLabel === 'pokedex') {
      this.pokemon_favorite_card_active = false;
      this.pokemon_card_active = true;
      
    }
    else if (event.tab.textLabel === 'favorite') {
      this.pokemon_card_active = false;
      this.pokemon_favorite_card_active = true;
    }
      
  }
}


