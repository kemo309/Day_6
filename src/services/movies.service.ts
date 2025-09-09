import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { environment } from '../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  constructor(private http: HttpClient) {}
  getAllMovies() :Observable<any>{
    return this.http.get<any>(
      `https://api.themoviedb.org/3/movie/now_playing?api_key=${environment.api_key}&page=3`
    );
  }

  getMovieById(id:string):Observable<any>{
     return this.http.get<any>(`https://api.themoviedb.org/3/movie/${id}
      ?api_key=${environment.api_key}`)
  }
}
