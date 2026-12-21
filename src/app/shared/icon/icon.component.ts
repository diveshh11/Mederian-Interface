import { ChangeDetectionStrategy, Component, Injectable, inject, input } from '@angular/core';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

const paths: Record<string, string> = {
  tasks: 'M3 5h9M3 12h9M3 19h9M16 5l2 2 4-5M16 12l2 2 4-5M16 19l2 2 4-5',
  arrow: 'M5 19 19 5M7 5h12v12',
  warning: 'M12 3 2 21h20L12 3ZM12 10v4m0 3v.3',
  close: 'M5 5l14 14M19 5 5 19',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  workflow: 'M5 4h10a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h10m-3-3 3 3-3 3M3 2h4v4H3Z',
  levels: 'M3 21v-5h4v5zM10 21V10h4v11zM17 21V4h4v17z',
  shield: 'M12 2 3 6v5q1 8 9 11 8-3 9-11V6ZM8 12l3 3 5-6',
  tools: 'M14 3a6 6 0 0 0-5 8L2 18l4 4 7-7a6 6 0 0 0 8-7l-4 4-5-5 4-4Z',
  access: 'M10 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM3 8l9 1 9-1M12 9v5m-5 8 5-8 5 8',
  menu: 'M3 6h18M3 12h18M3 18h18'
};

@Injectable({ providedIn: 'root' })
class FinanceIcons {
  constructor() {
    const registry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    // Only the static path constants above are included in trusted SVG markup.
    for (const [name, path] of Object.entries(paths)) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="${path}" /></svg>`;
      registry.addSvgIconLiteralInNamespace('finance', name, sanitizer.bypassSecurityTrustHtml(svg));
    }
  }
}

@Component({
  selector: 'fv-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss'
})
export class IconComponent {
  readonly name = input.required<string>();

  constructor() {
    inject(FinanceIcons);
  }
}
