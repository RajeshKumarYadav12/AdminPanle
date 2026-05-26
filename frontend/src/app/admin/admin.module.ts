import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";

import { AdminComponent } from "./admin.component";
import { AdminRoutingModule } from "./admin-routing.module";

@NgModule({
  declarations: [AdminComponent],
  imports: [CommonModule, ReactiveFormsModule, AdminRoutingModule],
})
export class AdminModule {}
