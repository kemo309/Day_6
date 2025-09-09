import { NgClass, NgStyle } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movies-list',
  imports: [RouterLink],
  templateUrl: './movies-list.component.html',
  styleUrl: './movies-list.component.css',
})
export class MoviesListComponent implements OnInit {
  movieList: any[] = [];
  // Dependancy Injection
  constructor(private movieServ: MoviesService) {}

  ngOnInit() {
    this.movieServ.getAllMovies().subscribe({
      next: (data) => {
        this.movieList = data.results;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
