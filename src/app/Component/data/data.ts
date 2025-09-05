import { Component } from '@angular/core';
import { Logger } from '../../service/logger';

@Component({
  selector: 'app-data',
  imports: [],
  templateUrl: './data.html',
  styleUrl: './data.css'
})
export class Data {
  element=[
    {"img":"5b48f8699918ea591dae296c_1.jpg","name":"Simeon Peterson","text":"Cofounder, Editor in Chief"},
    {"img":"5b48f8b933b04e4011477043_2.jpg","name":"Simeon Brekke","text":"Cofounder, Partner"},
    {"img":"5b48f8ddb9f3728c2f220b6c_3.jpg","name":"Annie Lueilwitz","text":"Managing Editor"},
    {"img":"5b48f8fe71d09921a13565d4_4.jpg","name":"Reta Torphy","text":"Managing Editor"},
    {"img":"5b48f91671d09980fc3565dd_5.jpg","name":"Leo Bartell","text":"Editor"},
    {"img":"5b48f93e68e07c3cb35bccb6_6.jpg","name":"Clem Onojeghuo","text":"Senior Writer"},
    {"img":"5b48f970bd7420202eef60e6_7.jpg","name":"Michal Legros","text":"Senior Writer"},
    {"img":"5b48f995d955431b3f1a9f72_8.jpg","name":"Rosanna Ondricka","text":"Writer"},
    {"img":"5b48f9ad71d099024235661b_9.jpg","name":"Alessandra Ortiz","text":"Writer"},
    {"img":"5b48f9c568e07c30c85bcd01_10.jpg","name":"Coby Gottlieb","text":"Writer"},
  ]

  element2=[
  {"id":1,"name":"ADDRESS","email":"144 N 7th St. #536Brooklyn, NY 11249United States"},
  {"id":2,"name":"general INQUIRIES","email":"hello@noiceland.co"},
  {"id":3,"name":"PRESS inquiries","email":"press@noiceland.co"},
  {"id":4,"name":"potential contributors","email":"collab@noiceland.co"},
  ]
}
