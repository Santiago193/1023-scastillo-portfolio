import { Component } from '@angular/core';

interface Skill {
  name: string;
  icon: string;
}

interface SkillGroup {
  category: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    {
      category: 'Backend',
      skills: [
        { name: 'Java 21',         icon: 'java' },
        { name: 'Spring Boot 3',   icon: 'spring' },
        { name: 'Spring Security', icon: 'security' },
        { name: 'REST APIs',       icon: 'api' },
        { name: 'Python',          icon: 'python' },
        { name: 'FastAPI',         icon: 'fastapi' },
      ],
    },
    {
      category: 'Frontend & Databases',
      skills: [
        { name: 'Angular',     icon: 'angular' },
        { name: 'TypeScript',  icon: 'typescript' },
        { name: 'PostgreSQL',  icon: 'postgresql' },
        { name: 'MongoDB',     icon: 'mongodb' },
      ],
    },
    {
      category: 'DevOps & Tools',
      skills: [
        { name: 'Docker',      icon: 'docker' },
        { name: 'Kubernetes',  icon: 'kubernetes' },
        { name: 'Linux',       icon: 'linux' },
        { name: 'Nginx',       icon: 'nginx' },
        { name: 'Git',         icon: 'git' },
      ],
    },
  ];
}
