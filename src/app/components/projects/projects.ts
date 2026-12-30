import { Component } from '@angular/core';

interface Project {
  name: string;
  description: string;
  tags: string[];
  initials: string;
  accentColor: string;
  repoUrl?: string;
  repoBackendUrl?: string;
  repoFrontendUrl?: string;
  demoUrl?: string;
  year: string;
  flipped: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      name: 'Tienda – POS & Invoicing',
      year: '2026',
      initials: 'POS',
      accentColor: '#7c3aed',
      description:
        'REST API with Spring Boot 3 for a full POS system: JWT auth with role-based access, normalized PostgreSQL schema, layered architecture and a decoupled Angular 19 frontend.',
      tags: ['Java 21', 'Spring Boot 3', 'JWT', 'PostgreSQL', 'Angular 19'],
      repoBackendUrl: 'https://github.com/Santiago193/1016-scastillo-app-java-spring-facturas-pos-backend',
      repoFrontendUrl: 'https://github.com/Santiago193/1016-scastillo-app-angular-facturas-pos-frontend',
      flipped: false,
    },
    {
      name: 'MotoSOS – Accident Alerts',
      year: '2026',
      initials: 'SOS',
      accentColor: '#dc2626',
      description:
        '1st Place UPS Integrator Project. Real-time accident detection via ESP32 sensor fusion, Telegram alerts and an Angular dashboard with live WebSocket updates.',
      tags: ['Node.js', 'WebSockets', 'Angular', 'ESP32', 'Telegram API'],
      repoUrl: 'https://github.com/Santiago193/1013-scastillo-app-angular-IOT-back',
      flipped: false,
    },
    {
      name: 'Library Microservices K8s',
      year: '2026',
      initials: 'K8S',
      accentColor: '#0369a1',
      description:
        'Cloud-native library system on Kubernetes with HPA scaling 2→20 replicas. Traefik Ingress, StatefulSets with PVC, load tested with Apache JMeter.',
      tags: ['Kubernetes', 'Docker', 'FastAPI', 'Python', 'PostgreSQL', 'Traefik'],
      repoUrl: 'https://github.com/Santiago193/1020-scastillo-library-microservices-k8s-kubernets',
      flipped: false,
    },
    {
      name: 'UPSpotify – Music ML',
      year: '2026',
      initials: 'ML',
      accentColor: '#059669',
      description:
        'Dual search engine: TF-IDF/BM25 cosine similarity + semantic search with Google Gemini embeddings. Voice search, recommendations and YouTube player. Deployed on Render + Netlify.',
      tags: ['Python', 'FastAPI', 'MongoDB', 'Gemini API', 'Angular 22', 'NumPy'],
      repoBackendUrl: 'https://github.com/Santiago193/1021-scastillo-upspotify-coseno-embedding-backend',
      repoFrontendUrl: 'https://github.com/Santiago193/1021-scastillo-upspotify-coseno-embedding-frontend',
      flipped: false,
    },
    {
      name: 'Blaze Tower – TikTok Game',
      year: '2026',
      initials: 'BTG',
      accentColor: '#d97706',
      description:
        'TikTok Live viewers attack a tower by commenting emojis. Python asyncio backend streams events via WebSocket. Canvas 2D + Matter.js physics, fever mode, live leaderboard.',
      tags: ['Python', 'asyncio', 'WebSockets', 'Canvas 2D', 'Matter.js'],
      repoBackendUrl: 'https://github.com/Santiago193/2022-scastillo-blazetower-backend',
      repoFrontendUrl: 'https://github.com/Santiago193/2022-scastillo-blazetower-frontend',
      flipped: false,
    },
    {
      name: 'Beast Gamer – E-commerce',
      year: '2026',
      initials: 'BG',
      accentColor: '#7c3aed',
      description:
        'Full e-commerce for a real client selling PC peripherals and redeemable gaming codes. Complete WooCommerce setup with digital code management on a custom domain.',
      tags: ['WordPress', 'WooCommerce', 'PHP'],
      demoUrl: 'https://beastgamerec.store/',
      flipped: false,
    },
  ];

  toggle(project: Project): void {
    project.flipped = !project.flipped;
  }
}
