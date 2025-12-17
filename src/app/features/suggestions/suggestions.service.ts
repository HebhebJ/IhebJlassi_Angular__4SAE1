import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { suggestionsMock } from '../../data/suggestions-mock';

@Injectable({ providedIn: 'root' })
export class SuggestionsService {
    private suggestions: Suggestion[] = suggestionsMock;
    private nextId = suggestionsMock.length + 1;

    getAll(): Suggestion[] {
        return this.suggestions;
    }

    addSuggestion(s: Suggestion): void {
        s.id = this.nextId++;
        this.suggestions.push(s);
    }
}
