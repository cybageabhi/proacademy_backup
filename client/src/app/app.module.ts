import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DemoComponent } from './demo/demo.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClassDirective } from './CustomDirectives/class.directive';
import { StyleDirective } from './CustomDirectives/style.directive';
import { IfDirective } from './CustomDirectives/if.directive';
import { NgswitchComponent } from './ngswitch/ngswitch.component';
import { NgifComponent } from './ngif/ngif.component';
import { NgstyleComponent } from './ngstyle/ngstyle.component';
import { NgclassComponent } from './ngclass/ngclass.component';
import { AdminComponent } from './admin/admin.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { SidebarComponent } from './admin-dashboard/sidebar/sidebar.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { UseDetailsComponent } from './admin/use-details/use-details.component';
import { ObservablesComponent } from './observables/observables.component';
import { NewtaskComponent } from './newtask/newtask.component';
import { ShowtaskComponent } from './showtask/showtask.component';
import { SubjectComponent } from './subject/subject.component';
import { UnsubscribeComponent } from './unsubscribe/unsubscribe.component';
import { FooterComponent } from './Mycomponents/footer/footer/footer.component';
import { HeaderComponent } from './Mycomponents/header/header/header.component';
import { HomeComponent } from './Mycomponents/home/home/home.component';
import { AboutComponent } from './Mycomponents/about/about/about.component';
import { ServicesComponent } from './Mycomponents/service/services/services.component';
import { NotfoundComponent } from './Mycomponents/notfound/notfound/notfound.component';

@NgModule({
  declarations: [
    AppComponent,
    DemoComponent,
    ClassDirective,
    StyleDirective,
    IfDirective,
    NgswitchComponent,
    NgifComponent,
    NgstyleComponent,
    NgclassComponent,
    AdminComponent,
    AdminDashboardComponent,
    SidebarComponent,
    UserListComponent,
    UseDetailsComponent,
    ObservablesComponent,
    NewtaskComponent,
    ShowtaskComponent,
    SubjectComponent,
    UnsubscribeComponent,
    FooterComponent,
    HeaderComponent,
    HomeComponent,
    AboutComponent,
    ServicesComponent,
    NotfoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
