import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../../auth/auth.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { User, UserRole, users } from '../../../../../../backend';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { HasRoleDirective } from '../../../../core/hasRole.directive';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  imports: [ ]
})
export default class Dashboard {


}
