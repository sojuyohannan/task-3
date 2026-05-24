import { Component } from '@angular/core';
import { Accordion } from '../../component/accordion/accordion';
import { Carousel } from '../../component/carousel/carousel';

@Component({
  selector: 'app-home',
  imports: [Accordion,Carousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
