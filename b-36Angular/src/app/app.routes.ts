import { Routes } from '@angular/router';
import { AdminPage } from './components/admin-page/admin-page';
import { DataBindings } from './components/data-bindings/data-bindings';
import { DataTypes } from './components/data-types/data-types';
import { UserPage } from './components/user-page/user-page';
import { RouteNotFound } from './components/route-not-found/route-not-found';
import { StructuralDir } from './components/structural-dir/structural-dir';
import { NgForEx } from './components/ng-for-ex/ng-for-ex';
import { AttrDir } from './components/attr-dir/attr-dir';
import { SignalBasic } from './components/signal-basic/signal-basic';
import { GetApi } from './components/get-api/get-api';
import { PostAPI } from './components/post-api/post-api';
import { VehicleMaster } from './components/vehicle-master/vehicle-master';
import { ReactiveBasic } from './components/reactive-basic/reactive-basic';
import { SignalForomBasic } from './components/signal-forom-basic/signal-forom-basic';
import { Pipes } from './components/pipes/pipes';
import { LifeCycleEx } from './components/life-cycle-ex/life-cycle-ex';
import { ViewChildEx } from './components/view-child-ex/view-child-ex';
import { Booking } from './components/booking/booking';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'data-binding',
    pathMatch: 'full',
  },
  {
    path: 'adminpage',
    component: AdminPage,
  },
  {
    path: 'reactive-basic',
    component: ReactiveBasic,
  },
  {
    path: 'pipes',
    component: Pipes,
  },
  {
    path: 'lifecycle',
    component: LifeCycleEx,
  },
   {
    path: 'booking',
    component: Booking,
  },
   {
    path: 'view-child',
    component: ViewChildEx,
  },
   {
    path: 'signalform',
    component: SignalForomBasic,
  },
  {
    path: 'signalBasic',
    component: SignalBasic,
  },
   {
    path: 'get-api',
    component: GetApi,
  },
   {
    path: 'vehicles',
    component: VehicleMaster,
  },
   {
    path: 'post-api',
    component: PostAPI,
  },
  {
    path: 'data-binding',
    component: DataBindings,
  },
  {
    path: 'dataTypes',
    component: DataTypes,
  },
  {
    path: 'user-list',
    component: UserPage,
  },
   {
    path: 'strcutural',
    component: StructuralDir,
  },
  {
    path: 'ngFor',
    component: NgForEx,
  },
   {
    path: 'attr-dir',
    component: AttrDir,
  },
  {
    path: '**',
    component: RouteNotFound,
  },
];
