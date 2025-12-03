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
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // ici, tu peux retrouver depuis la liste (ou un service)
    this.suggestion = suggestionsMock.find((s: Suggestion) => s.id === id);
  }

  backToList(): void {
    this.router.navigate(['/suggestions']);
  }
}
