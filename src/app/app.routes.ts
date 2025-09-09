import { Routes } from '@angular/router';
import { MoviesListComponent } from '../components/movies-list/movies-list.component';
import { AboutUsComponent } from '../components/about-us/about-us.component';
import { ProductsComponent } from '../components/products/products.component';
import { ContactUsComponent } from '../components/contact-us/contact-us.component';
import { LoginComponent } from '../components/login/login.component';
import { HomeComponent } from '../components/home/home.component';
import { PageNotFoundComponent } from '../components/page-not-found/page-not-found.component';
import { MovieDetailsComponent } from '../components/movie-details/movie-details.component';

export const routes: Routes = [
//   { path: '', redirectTo:'movies' ,pathMatch:'full'},
  { path: '', component:HomeComponent},
  { path: 'movies', component: MoviesListComponent },
  { path: 'about', component: AboutUsComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'contact', component: ContactUsComponent },
  { path: 'login', component: LoginComponent },
  // dynamic
  { path: 'moviedetails/:id', component: MovieDetailsComponent },
  { path: '**', component: PageNotFoundComponent },
];
