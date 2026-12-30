import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero';
import { NavbarComponent } from './components/navbar/navbar';
import { SkillsComponent } from './components/skills/skills';
import { ProjectsComponent } from './components/projects/projects';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroComponent, NavbarComponent, SkillsComponent, ProjectsComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
