import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  name = 'Santiago Castillo Ochoa';
  title = 'Backend Developer – Java & Spring Boot';
  bio = 'Backend developer specialized in Java 21 and Spring Boot 3, building secure RESTful APIs with JWT authentication and PostgreSQL. Experienced with Docker, Kubernetes and Linux deployments, from API design to production.';

  socials = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sdcastillo', icon: 'linkedin' },
    { label: 'GitHub',   url: 'https://github.com/Santiago193',         icon: 'github'   },
    { label: 'Email',    url: 'https://mail.google.com/mail/?view=cm&to=sdcastillo.dev@gmail.com', icon: 'email'    },
  ];
}
