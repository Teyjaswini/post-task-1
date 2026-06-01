import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostDashboardComponent } from './shared/components/components/post-dashboard/post-dashboard.component';
import { PostCardComponent } from './shared/components/components/post-card/post-card.component';
import { PostFormComponent } from './shared/components/components/post-form/post-form.component';
import { GetConfirmComponent } from './shared/components/components/get-confirm/get-confirm.component';
import { MaterialModule } from './shared/material/material.module';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    PostCardComponent,
    PostFormComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
