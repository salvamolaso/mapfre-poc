import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AEMContainerComponent } from '../../components/container.component';

@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [CommonModule, AEMContainerComponent],
  templateUrl: './welcome.page.html',
  styleUrl: './welcome.page.scss',
})
export class WelcomePage {

}
