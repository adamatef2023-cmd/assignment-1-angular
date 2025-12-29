import { Home } from './home/home';
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { About } from './about/about';
import { Portfolio } from './portfolio/portfolio';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'about',component:About},
    {path:'portfolio',component:Portfolio},
    {path:'contact',component:Contact},
];
