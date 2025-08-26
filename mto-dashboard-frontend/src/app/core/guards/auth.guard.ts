import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    const userRole = this.authService.getRole();
    const expectedRoles = route.data['roles'] as string[];

    console.log('AuthGuard - User role:', userRole, 'Expected roles:', expectedRoles); // Debug

    // Allow access if no roles specified or user has one of the expected roles
    if (!expectedRoles || (userRole && expectedRoles.includes(userRole))) {
      return true;
    }

    // Redirect based on user role
    if (userRole === 'ROLE_ADMIN') {
      this.router.navigate(['/dashboard/admin']);
    } else if (userRole === 'ROLE_AGENT') {
      this.router.navigate(['/dashboard/agent']);
    } else {
      this.router.navigate(['/login']);
    }
    return false;
  }
}