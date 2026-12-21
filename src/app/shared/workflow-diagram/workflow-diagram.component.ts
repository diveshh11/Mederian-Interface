import { ChangeDetectionStrategy, Component, input } from '@angular/core';


@Component({
  selector: 'fv-workflow-diagram',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workflow-diagram.component.html',
  styleUrl: './workflow-diagram.component.scss'
})
export class WorkflowDiagramComponent {
  readonly stages = input.required<readonly {
    label: string; progress: number; x: number; y: number;
  }[]>();
}
