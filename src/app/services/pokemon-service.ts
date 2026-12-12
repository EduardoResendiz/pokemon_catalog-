import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 👇 Debe haber SOLO UN decorador aquí:
@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  obtenerPokemones(limit = 400): Observable<any> {
    return this.http.get(`${this.apiUrl}?limit=${limit}`);
  }
}
