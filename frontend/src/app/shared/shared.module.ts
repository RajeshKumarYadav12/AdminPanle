import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

import { NavbarComponent } from "./navbar/navbar.component";
import { ToastComponent } from "./toast/toast.component";

@NgModule({
  declarations: [NavbarComponent, ToastComponent],
  imports: [CommonModule, RouterModule],
  exports: [NavbarComponent, ToastComponent],
})
export class SharedModule {}
