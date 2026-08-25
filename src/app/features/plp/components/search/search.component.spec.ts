import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchComponent } from './search.component';

describe('SearchComponent', () => {
  let component: SearchComponent;
  let fixture: ComponentFixture<SearchComponent>;

  beforeEach(async () => {
    vi.useFakeTimers();

    await TestBed.configureTestingModule({
      imports: [SearchComponent, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty initial search term', () => {
    expect(component.searchControl.value).toBe('');
  });

  it('should emit search term on input change after debounce', () => {
    vi.spyOn(component.searchChange, 'emit');

    component.searchControl.setValue('Samsung');
    vi.advanceTimersByTime(300);

    expect(component.searchControl.value).toBe('Samsung');
    expect(component.searchChange.emit).toHaveBeenCalledWith('Samsung');
  });

  it('should update search term signal', () => {
    component.searchControl.setValue('iPhone');
    vi.advanceTimersByTime(300);
    expect(component.searchTerm()).toBe('iPhone');
  });

  it('should validate max length', () => {
    const longString = 'a'.repeat(51);
    component.searchControl.setValue(longString);

    expect(component.searchControl.invalid).toBe(true);
    expect(component.searchControl.errors?.['maxlength']).toBeTruthy();
  });

  it('should validate pattern (letters only)', () => {
    component.searchControl.setValue('Test123');

    expect(component.searchControl.invalid).toBe(true);
    expect(component.searchControl.errors?.['pattern']).toBeTruthy();
  });

  it('should accept valid input', () => {
    component.searchControl.setValue('Samsung Galaxy');

    expect(component.searchControl.valid).toBe(true);
  });

  it('should accept accented characters', () => {
    component.searchControl.setValue('Acer ñandú');

    expect(component.searchControl.valid).toBe(true);
  });

  it('should show error for invalid input', () => {
    component.searchControl.setValue('Test123');
    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.search__error')).toBeTruthy();
  });

  it('should not show error for valid input', () => {
    component.searchControl.setValue('Samsung');
    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.search__error')).toBeFalsy();
  });

  it('should debounce rapid inputs', () => {
    vi.spyOn(component.searchChange, 'emit');

    component.searchControl.setValue('S');
    vi.advanceTimersByTime(100);
    component.searchControl.setValue('Sa');
    vi.advanceTimersByTime(100);
    component.searchControl.setValue('Sam');
    vi.advanceTimersByTime(300);

    expect(component.searchChange.emit).toHaveBeenCalledTimes(1);
    expect(component.searchChange.emit).toHaveBeenCalledWith('Sam');
  });
});