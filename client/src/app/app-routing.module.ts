import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Mycomponents/home/home/home.component';
import { AboutComponent } from './Mycomponents/about/about/about.component';
import { ServicesComponent } from './Mycomponents/service/services/services.component';
import { NotfoundComponent } from './Mycomponents/notfound/notfound/notfound.component';

const routes: Routes = [
  {
    path: 'home', component: HomeComponent
  },{
    path:'about',component:AboutComponent
  },{
    path:'service',component:ServicesComponent
  },{
    path:'**',component:NotfoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], //here we have defined .forRoot(routes) that means that the routes which we have defined are applicable for entire application and .forChild is means route are applicable to the feature modules
  exports: [RouterModule]
})
export class AppRoutingModule { }
