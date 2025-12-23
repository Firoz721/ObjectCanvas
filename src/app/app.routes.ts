import { Routes } from '@angular/router';

import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Services } from './services/services';
import { Product } from './product/product';
import { Academy } from './academy/academy';
import { Blog } from './blog/blog';
import { Mission } from './mission/mission';
import { Vision } from './vision/vision';
import { TeamMember } from './team-member/team-member';
import { WebDev } from './web-dev/web-dev';
import { Contact } from './contact/contact';
import { MobileAppDev } from './mobile-app-dev/mobile-app-dev';
import { EcommerceWebsite } from './ecommerce-website/ecommerce-website';
import { POSSoftware } from './pos-software/pos-software';
import { RealEstateManag } from './real-estate-manag/real-estate-manag';
import { ProductionManagement } from './production-management/production-management';
import { ZeroProgramming } from './zero-programming/zero-programming';
import { Freelancing } from './freelancing/freelancing';

import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { AuthGuard } from './auth-guard';

export const routes: Routes = [
  // ✅ HOME (Main domain)
  { path: '', component: Home },

  { path: 'aboutus', component: AboutUs },
  { path: 'services', component: Services },
  { path: 'product', component: Product },
  { path: 'academy', component: Academy },
  { path: 'blog', component: Blog },

  { path: 'mission', component: Mission },
  { path: 'vision', component: Vision },
  { path: 'teammember', component: TeamMember },

  { path: 'website-development', component: WebDev },
  { path: 'contact', component: Contact },
  { path: 'mobile-app-development', component: MobileAppDev },

  { path: 'ecommerce-website', component: EcommerceWebsite },
  { path: 'pos-software', component: POSSoftware },
  { path: 'real-estate-management', component: RealEstateManag },
  { path: 'production-management', component: ProductionManagement },

  { path: 'zero-programming', component: ZeroProgramming },
  { path: 'freelancing', component: Freelancing },

  // ✅ Login
  { path: 'login', component: Login },

  // ✅ Dashboard (Protected)
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [AuthGuard]
  },

  // ✅ Unknown routes → Home
  { path: '**', redirectTo: '' }
];
