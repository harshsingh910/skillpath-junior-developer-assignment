import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountryCode, Course } from '../../../models/course.model';
import { CurrencyService } from '../../../services/currency.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
  @Input() countryCode: CountryCode | null = null;
  @Input() countryError: boolean = false;
  @Input() countryLoading: boolean = false;

  @Output() retryCountry = new EventEmitter<void>();

  constructor(private currencyService: CurrencyService) {}

  get formattedPrice(): string | null {
    return this.currencyService.formatPrice(this.course, this.countryCode);
  }

  onRetryCountryClick(): void {
    this.retryCountry.emit();
  }
}
