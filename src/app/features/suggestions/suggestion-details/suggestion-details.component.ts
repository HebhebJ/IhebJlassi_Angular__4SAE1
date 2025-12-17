import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { suggestionsMock } from '../../../data/suggestions-mock';
@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {

  suggestion?: Suggestion;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    // ici, tu peux retrouver depuis la liste (ou un service)
    this.route.params.subscribe(params => {
      const suggestionId = +params['id']; // le + convertit en number
      this.suggestion = suggestionsMock.find(s => s.id === suggestionId);
    });
  }

  backToList(): void {
    this.router.navigate(['/suggestions']);
  }
  Nextsuggestion(): void {
    const nextId = this.suggestion ? this.suggestion.id + 1 : 1;
    this.router.navigate(['/suggestions', nextId]);
  }


}
