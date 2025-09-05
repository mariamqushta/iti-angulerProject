import { Routes } from '@angular/router';
import { Home } from './Component/home/home';
import { Parent } from './Component/parent/parent';
import { Data } from './Component/data/data';
import { Photography } from './Component/photography/photography';
import { InteractiveDesign } from './Component/interactive-design/interactive-design';
import { GraphicDesign } from './Component/graphic-design/graphic-design';
import { Architecture } from './Component/architecture/architecture';
import { Illustration } from './Component/illustration/illustration';
import { AlessandraOrtiz } from './Component/alessandra-ortiz/alessandra-ortiz';
import { RosannaOndricka } from './Component/rosanna-ondricka/rosanna-ondricka';
import { AnnieLueilwitz } from './Component/annie-lueilwitz/annie-lueilwitz';
import { SimeonBrekke } from './Component/simeon-brekke/simeon-brekke';
import { RetaTorphy } from './Component/reta-torphy/reta-torphy';
import { Miscellaneous } from './Component/miscellaneous/miscellaneous';
import { Animation } from './Component/animation/animation';
import { ProductDesign } from './Component/product-design/product-design';
import { SimeonPeterson } from './Component/simeon-peterson/simeon-peterson';
import { LeoBartell } from './Component/leo-bartell/leo-bartell';
import { ClemOnojeghuo } from './Component/clem-onojeghuo/clem-onojeghuo';
import { CobyGottlieb } from './Component/coby-gottlieb/coby-gottlieb';
export const routes: Routes = [
    {path:'home',component:Home},
    {path:'card',component:Parent},
    {path:'About',component:Data},
    {path:'Photography',component:Photography},
    {path:'Interactive Design',component:InteractiveDesign},
    {path:'Graphic Design',component:GraphicDesign},
    {path:'Architecture',component:Architecture},
    {path:'Illustration',component:Illustration},
    {path:'Alessandra Ortiz',component:AlessandraOrtiz},
    {path:'Rosanna Ondricka',component:RosannaOndricka},
    {path:'Annie Lueilwitz',component:AnnieLueilwitz},
    {path:'Simeon Brekke',component:SimeonBrekke},
    {path:'Reta Torphy',component:RetaTorphy},
    {path:'Animation',component:Animation},
    {path:'Miscellaneous',component:Miscellaneous},
    {path:'Product Design',component:ProductDesign},
    {path:'Simeon Peterson',component:SimeonPeterson},
    {path:'Leo Bartell',component:LeoBartell},
    {path:'Clem Onojeghuo',component:ClemOnojeghuo},
    {path:'Coby Gottlieb',component:CobyGottlieb},
    { path: '', redirectTo: 'home', pathMatch: 'full' }, // ✅ default route
   { path: '**', redirectTo: 'home' }
    
];
