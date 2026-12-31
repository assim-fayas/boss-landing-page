import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    declarations: [AppComponent]
  }));

  it('shows the launch announcement and construction artwork', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Launching soon.');
    expect(page.querySelector('.status')?.textContent).toBe('This page is under development');
    expect(page.querySelector('.scene img')?.getAttribute('src')).toBe('assets/image/construction.webp');
  });
});
