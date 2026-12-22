import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';

interface Employee { id:string; name:string; team:string; manager:string }
const empty = (): Employee => ({id:'', name:'', team:'', manager:''});

@Component({
  selector:'app-root',
  standalone:true,
  imports:[FormsModule],
  template:`
    <main>
      <h1>Employee directory</h1>
      <p>Fictional records · Changes last until the page reloads.</p>
      <form (ngSubmit)="save()">
        <label>ID <input required name="id" [readonly]="editing" [(ngModel)]="draft.id"></label>
        <label>Name <input required name="name" [(ngModel)]="draft.name"></label>
        <label>Team <input required name="team" [(ngModel)]="draft.team"></label>
        <label>Manager <select name="manager" [(ngModel)]="draft.manager">
          <option value="">None</option>
          @for (person of people; track person.id) {
            <option [value]="person.id">{{person.name}} ({{person.id}})</option>
          }
        </select></label>
        <button>{{editing ? 'Save changes' : 'Add employee'}}</button>
        <button type="button" (click)="reset()">Cancel</button>
      </form>
      <p role="alert">{{error}}</p>
      <input type="search" aria-label="Search directory" placeholder="Search name, team or ID" [(ngModel)]="query">
      <table><thead><tr><th>ID</th><th>Name</th><th>Team</th><th>Manager ID</th><th>Actions</th></tr></thead>
      <tbody>
      @for (person of filtered; track person.id) {
        <tr><td>{{person.id}}</td><td>{{person.name}}</td><td>{{person.team}}</td>
        <td>{{person.manager || '—'}}</td><td>
        <button (click)="edit(person)">Edit</button>
        <button (click)="remove(person.id)">Remove</button></td></tr>
      } @empty { <tr><td colspan="5">No matches</td></tr> }
      </tbody></table>
      <details><summary>Copy records for reporting line review</summary>
        <textarea readonly aria-label="Directory JSON" [value]="records"></textarea>
      </details>
    </main>`
})
class Directory {
  people: Employee[] = [{"id":"A","name":"Asha Shah","team":"Operations","manager":""},{"id":"B","name":"Leo Kim","team":"Engineering","manager":"A"},{"id":"C","name":"Ada Park","team":"Platform","manager":"B"}];
  draft = empty();
  editing = false;
  query = '';
  error = '';
  get records() { return JSON.stringify(this.people, null, 2); }
  get filtered() {
    return this.people.filter(p => [p.id,p.name,p.team].join(' ').toLowerCase().includes(this.query.trim().toLowerCase()));
  }
  reset() { this.draft = empty(); this.editing = false; this.error = ''; }
  edit(p:Employee) { this.reset(); this.draft = {...p}; this.editing = true; }
  remove(id:string) {
    if (this.people.some(p => p.manager === id)) {
      this.error = 'Reassign direct reports first.';
      return;
    }
    this.people = this.people.filter(p => p.id !== id);
    this.reset();
  }
  save() {
    const p = {...this.draft, id:this.draft.id.trim(), name:this.draft.name.trim(), team:this.draft.team.trim()};
    const index = new Map(this.people.map(row => [row.id, row] as const));
    if (!p.id || !p.name || !p.team || (!this.editing && index.has(p.id))) {
      this.error = 'Use a unique ID and fill in name and team.';
      return;
    }
    let manager = p.manager;
    const seen = new Set([p.id]);
    while (manager) {
      const parent = index.get(manager);
      if (!parent || seen.has(manager)) {
        this.error = 'Choose an existing manager outside this reporting chain.';
        return;
      }
      seen.add(manager);
      manager = parent.manager;
    }
    index.set(p.id,p);
    this.people = Array.from(index.values());
    this.reset();
  }
}
bootstrapApplication(Directory).catch(console.error);
