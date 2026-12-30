import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent implements OnInit {
  isVisible = false;
  activeSection = 'hero';

  links = [
    { label: 'About Me', section: 'hero' },
    { label: 'Skills',   section: 'skills' },
    { label: 'Projects', section: 'projects' },
  ];

  ngOnInit(): void {
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollY = window.scrollY;
    this.isVisible = scrollY > 20;

    const middle = window.innerHeight / 2;
    const offsets = this.links.map(link => {
      const el = document.getElementById(link.section);
      if (!el) return { section: link.section, top: Infinity };
      return { section: link.section, top: el.getBoundingClientRect().top };
    });

    const visible = offsets.filter(o => o.top <= middle);
    this.activeSection = visible.length
      ? visible[visible.length - 1].section
      : this.links[0].section;
  }

  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
