import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';

const routes: Routes = [

  { path: 'home/:customerId', component: HomeComponent },

  { path: '', redirectTo: '/home/1', pathMatch: 'full' } // default for now

];

@NgModule({

  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule]

})

export class AppRoutingModule { }
 