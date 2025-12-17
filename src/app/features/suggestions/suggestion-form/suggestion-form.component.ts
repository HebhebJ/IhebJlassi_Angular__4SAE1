import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionsService } from '../suggestions.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html'
  ,  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {
  form!: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private suggestionsService: SuggestionsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern(/^[A-Z][a-zA-Z]*$/)
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],

      // readonly fields (still part of the form)
      date: [{ value: this.formatDate(new Date()), disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });
  }

  // Helpers pour HTML
  get title() { return this.form.get('title'); }
  get description() { return this.form.get('description'); }
  get category() { return this.form.get('category'); }

  onSubmit(): void {
    if (this.form.invalid) return;

    // IMPORTANT: date/status sont disabled => ils ne sont pas dans form.value
    const raw = this.form.getRawValue();

    const newSuggestion: Suggestion = {
      id: 0, // auto-incrément côté service
      title: raw.title,
      description: raw.description,
      category: raw.category,
      date: new Date(),          // date système
      status: 'en attente',      // valeur par défaut
      likes: 0                 // par défaut
    };

    this.suggestionsService.addSuggestion(newSuggestion);

    // redirection vers la liste
    this.router.navigate(['/suggestions']);
  }

  private formatDate(d: Date): string {
    // format simple dd/mm/yyyy (comme la capture)
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
}
