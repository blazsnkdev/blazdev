import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';
import { LucideAngularModule, ArrowUpRight, ArrowDown, ArrowUp, Github, Linkedin, Mail, Moon, Sun, Menu, X, MapPin, Code2, ChevronDown, Waves, Flag, Gamepad2, Swords, Scissors, Cpu, Trophy, CircleDot, ExternalLink, BriefcaseBusiness, GraduationCap } from 'lucide-angular';
import { profile, technologies, projects, hobbies } from './portfolio.data';

export const portfolioIcons = LucideAngularModule.pick({ ArrowUpRight, ArrowDown, ArrowUp, Github, Linkedin, Mail, Moon, Sun, Menu, X, MapPin, Code2, ChevronDown, Waves, Flag, Gamepad2, Swords, Scissors, Cpu, Trophy, CircleDot, ExternalLink, BriefcaseBusiness, GraduationCap });

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly profile = profile;
  readonly technologies = technologies;
  readonly projects = projects;
  readonly hobbies = hobbies;
  readonly year = new Date().getFullYear();
  readonly light = signal(false);
  readonly menuOpen = signal(false);
  readonly activeProject = signal<number | null>(null);
  readonly currentSection = signal('inicio');
  private observer?: IntersectionObserver;
  private navigationObserver?: IntersectionObserver;
  constructor() {
    try { this.light.set(localStorage.getItem('camilo-theme') === 'light'); } catch {}
  }
  toggleTheme() {
    this.light.update(v => !v);
    try { localStorage.setItem('camilo-theme', this.light() ? 'light' : 'dark'); } catch {}
  }
  toggleProject(index: number) { this.activeProject.update(v => v === index ? null : index); }
  navigate(section: string) { this.currentSection.set(section); this.menuOpen.set(false); }
  ngAfterViewInit() {
    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('visible'); this.observer?.unobserve(entry.target); }
      }, { threshold: 0.08 });
      document.querySelectorAll('.reveal').forEach(el => this.observer?.observe(el));
      this.navigationObserver = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) this.currentSection.set(entry.target.id);
      }, { rootMargin: '-18% 0px -60% 0px' });
      document.querySelectorAll('main section[id]').forEach(el => this.navigationObserver?.observe(el));
    }
  }
  ngOnDestroy() { this.observer?.disconnect(); this.navigationObserver?.disconnect(); }
}
