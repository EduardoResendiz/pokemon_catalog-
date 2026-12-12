
import { Component, OnInit, inject } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';

import { PokemonService } from '../services/pokemon-service';

@Component({
  imports: [
    MatCardModule, 
    MatButtonModule,
    MatFormFieldModule
  ],
  selector: 'app-pokemon-card',
  styleUrl: './pokemon-card.css',
  templateUrl: './pokemon-card.html',
})
export class PokemonCard  implements OnInit {


  // 1. Inyectamos el servicio
  private pokemonService = inject(PokemonService);

  // 2. Variable para guardar los resultados de la API
  pokemones: any[] = [];

  // 3. Se ejecuta automáticamente cuando carga la tarjeta
  ngOnInit() {
    this.cargarPokemones();
  }

  cargarPokemones() {
    this.pokemonService.obtenerPokemones().subscribe({
      next: (respuesta:any) => {
        console.log('Datos recibidos:', respuesta);
        this.pokemones = respuesta.results; // En PokéAPI los resultados vienen en .results
        console.log("DDDDDDDDDDDDDDFFFFFFFFFFFFFFFFF");
        
        console.log(this.pokemones);
        
      },
      error: (error: any) => {
        console.error('Error al consultar la API:', error);
      }
    });



    ///////////////////////// Me quede hasta aqui  ya obtengo los 100 pokemonesddddd
  }













//   pokemon_name_filter = '';

  pokemonesPorNombre() {
    console.log("dkdkjdjjdjdjddj");
    // dd = PokemonService.
    
    // return this.pokemones.filter(p =>
    //   p.nombre.toLowerCase().includes(this.pokemon_name_filter.toLowerCase())
    // );
  }






}
