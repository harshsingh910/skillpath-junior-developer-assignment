import { Component, HostBinding, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from './components/hero/hero.component';
import { CoursesComponent } from './components/courses/courses.component';
import { FooterComponent } from './components/footer/footer.component';
import { ThemeConfig } from './models/course.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    CoursesComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Skillpath';

  // Configurable Property Controls
  themeConfig: ThemeConfig = {
    accentColor: '#4f46e5',
    cardBorderRadius: 12
  };

  ngOnInit(): void {
    this.applyTheme();
  }

  onThemeChange(newConfig: ThemeConfig): void {
    this.themeConfig = { ...newConfig };
    this.applyTheme();
  }

  private applyTheme(): void {
    const root = document.documentElement;
    root.style.setProperty('--accent-color', this.themeConfig.accentColor);
    root.style.setProperty('--card-border-radius', `${this.themeConfig.cardBorderRadius}px`);
    
    // Calculate lighter hover/background tints dynamically
    const hex = this.themeConfig.accentColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16) || 79;
    const g = parseInt(hex.substring(2, 4), 16) || 70;
    const b = parseInt(hex.substring(4, 6), 16) || 229;
    
    root.style.setProperty('--accent-light', `rgba(${r}, ${g}, ${b}, 0.12)`);
    root.style.setProperty('--accent-shadow', `rgba(${r}, ${g}, ${b}, 0.35)`);
  }
}
