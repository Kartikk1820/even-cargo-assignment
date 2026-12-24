import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatCounterComponent } from '../../shared/stat-counter/stat-counter.component';
import { RevealDirective } from '../../shared/reveal.directive';

interface WhatWeDoCard {
  icon: string;
  title: string;
  copy: string;
}

interface PhilosophyPillar {
  label: string;
  copy: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, StatCounterComponent, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  pillars: PhilosophyPillar[] = [
    {
      label: 'Mobility',
      copy: 'Making transportation and mobility accessible to women.',
    },
    {
      label: 'Skills',
      copy: "Building capabilities relevant to today's and tomorrow's workforce.",
    },
    {
      label: 'Dignified Livelihoods',
      copy: 'Connecting women to meaningful employment and income opportunities.',
    },
  ];

  whatWeDo: WhatWeDoCard[] = [
    {
      icon: 'briefcase',
      title: 'Employment & Platform Economy',
      copy: 'Connecting women with employment opportunities across logistics, delivery and the wider gig economy.',
    },
    {
      icon: 'compass',
      title: 'Mobility & Skills',
      copy: "Building women's access to mobility and industry-relevant skills.",
    },
    {
      icon: 'network',
      title: 'Advisory & Ecosystem Development',
      copy: 'Working with governments, development institutions and businesses to develop inclusive workforce strategies and scalable employment models.',
    },
  ];

  partners = [
    'Business Partners',
    'Funding Partners',
    'Knowledge Partners',
    'Resource Partners',
    'Government Bodies',
  ];
}
