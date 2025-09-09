import { Component, Input, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movie-details',
  imports: [],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.css',
})
export class MovieDetailsComponent implements OnInit {
  movie:any={} ;
  @Input() id!: string;
  constructor(private movieServ: MoviesService) {}
  ngOnInit(): void {
    this.movieServ.getMovieById(this.id).subscribe({
      next: (data) => {
        this.movie = data;
        console.log(data);
        
      },
    });
  }
}
