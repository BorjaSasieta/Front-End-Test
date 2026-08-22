import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchComponent } from './search.component';

describe('SearchComponent', () => {
  let component: SearchComponent;
  let fixture: ComponentFixture<SearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty initial search term', () => {
    expect(component.searchTerm()).toBe('');
  });

  it('should emit search term on input change', () => {
    vi.spyOn(component.searchChange, 'emit');

    component.onSearch('Samsung');

    expect(component.searchTerm()).toBe('Samsung');
    expect(component.searchChange.emit).toHaveBeenCalledWith('Samsung');
  });

  it('should update search term signal', () => {
    component.onSearch('iPhone');
    expect(component.searchTerm()).toBe('iPhone');
  });
});
