import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {

  constructor(private router: Router) {}

  ngOnInit(): void {
    const usuario = localStorage.getItem('usuarioLogado');

    if (!usuario) {
      this.router.navigate(['/auth']);
    }
  }

  logout(): void {
    localStorage.removeItem('usuarioLogado');
    this.router.navigate(['/auth']);
  }
}
