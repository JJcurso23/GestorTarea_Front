import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-grimoire-header',
  imports: [],
  templateUrl: './grimoire-header.html',
  styleUrl: './grimoire-header.css',
})
export class GrimoireHeader {
  auth = inject(AuthService);
}
