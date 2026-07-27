import { Routes } from '@angular/router';
import { Home } from './home/home/home';
import { AtomoPage } from './shared/atomo-page/atomo-page';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';


export const routes: Routes = [
{  path:'',component:Home,},
{path:'atomo-page', component:AtomoPage}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
