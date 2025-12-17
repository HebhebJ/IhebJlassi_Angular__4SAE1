import { Component } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { suggestionsMock } from '../../../data/suggestions-mock';
import { SuggestionsService } from '../suggestions.service';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrls: ['./suggestion-list.component.css']
})
export class SuggestionListComponent {
  constructor(private suggestionsService: SuggestionsService) { }

  // 🔹 List of suggestions (from mock)
  suggestions: Suggestion[] = [];

  // 🔍 Search input
  searchTerm: string = '';

  // ⭐ Favorites list
  favorites: Suggestion[] = [];

  // 🔎 Filtered list based on searchTerm
  get filteredSuggestions(): Suggestion[] {
    if (!this.searchTerm.trim()) {
      return this.suggestions;
    }

    const term = this.searchTerm.toLowerCase();

    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }

  // 👍 Like
  likeSuggestion(s: Suggestion) {
    s.likes = (s.likes ?? 0) + 1;
  }

  // ⭐ Add to favorites
  addToFavorites(s: Suggestion) {
    if (!this.favorites.some(f => f.id === s.id)) {
      this.favorites.push(s);
    }
  }
  ngOnInit(): void {
    this.suggestions = this.suggestionsService.getAll();
  }
}
