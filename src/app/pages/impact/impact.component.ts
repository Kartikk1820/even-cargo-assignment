import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StatCounterComponent } from '../../shared/stat-counter/stat-counter.component';
import { RevealDirective } from '../../shared/reveal.directive';

interface ImpactNumber {
  value: number;
  decimals?: number;
  suffix?: string;
  unit?: string;
  label: string;
}

interface BulletStat {
  value: number;
  suffix: string;
  copy: string;
}

interface ModelStep {
  title: string;
  copy: string;
}

interface CampaignEdition {
  edition: string;
  reach: number;
  states: number;
}

interface InclusionProject {
  partner: string;
  year: string;
  title: string;
  copy: string;
}

interface WomanStory {
  name: string;
  location: string;
  photo: string;
  narrative: string;
  quote: string;
}

@Component({
  selector: 'app-impact',
  standalone: true,
  imports: [RouterLink, DecimalPipe, StatCounterComponent, RevealDirective],
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.scss',
})
export class ImpactComponent {
  impactNumbers: ImpactNumber[] = [
    { value: 10821, label: 'Women placed in last-mile logistics and supply chain roles across India.' },
    { value: 89, suffix: '%', label: 'Average family income growth among deployed women.' },
    { value: 85, suffix: '%', label: 'Retention rate.' },
    { value: 18, unit: 'Cities', label: 'Our employment footprint across India — cities and counting.' },
  ];

  footprintCities = [
    'Delhi', 'Nagpur', 'Ludhiana', 'Udaipur', 'Beed', 'Cuttack', 'Indore', 'Surat', 'Bhubaneswar',
  ];

  mobilityStats: BulletStat[] = [
    { value: 88, suffix: '%', copy: 'of women did not own a vehicle before joining Even Cargo.' },
    { value: 93, suffix: '%', copy: 'had their driving licences facilitated by Even Cargo.' },
    { value: 90, suffix: '%', copy: 'had never received formal digital literacy training.' },
    { value: 72, suffix: '%', copy: 'owned an Android smartphone but did not have an active internet/data plan before employment.' },
  ];

  workplaceStats: BulletStat[] = [
    { value: 18, suffix: '%', copy: 'reduction in losses at stations where women entered the workforce.' },
    { value: 95, suffix: '%+', copy: 'delivery success rate among women delivery executives.' },
    { value: 9, suffix: ' in 10', copy: 'customers preferred the delivery experience when a woman delivered to their door.' },
  ];

  agencyStats: BulletStat[] = [
    { value: 89, suffix: '%', copy: 'average family earnings growth among deployed women.' },
    { value: 78, suffix: '%', copy: 'reported greater influence in household decision-making.' },
    { value: 91, suffix: '%', copy: 'initially believed logistics was a man’s job.' },
  ];

  modelSteps: ModelStep[] = [
    { title: 'Identify & Mobilise', copy: 'Identification and mobilisation of women from resource-poor communities.' },
    { title: 'Assess', copy: 'Needs assessment and skill mapping.' },
    { title: 'Move', copy: 'Mobility and driving training.' },
    { title: 'Train', copy: 'Logistics and industry-specific training.' },
    { title: 'Equip', copy: 'Soft skills and self-defence training.' },
    { title: 'Place', copy: 'Employer matching, onboarding and post-placement support.' },
  ];

  campaignEditions: CampaignEdition[] = [
    { edition: 'Edition 1', reach: 800, states: 2 },
    { edition: 'Edition 2', reach: 2100, states: 3 },
    { edition: 'Edition 3', reach: 4400, states: 5 },
    { edition: 'Edition 4', reach: 10000, states: 10 },
  ];

  maxReach = Math.max(...this.campaignEditions.map((e) => e.reach));

  inclusionProjects: InclusionProject[] = [
    {
      partner: 'Don Bosco Mondo',
      year: '2024',
      title: 'Gender inclusion in EV skills training',
      copy: "Research on barriers to women's participation in EV technician training across four vocational centres.",
    },
    {
      partner: 'Lodha Industrial & Logistics Park',
      year: '2025',
      title: "Needs assessment for women's workforce participation",
      copy: 'Research to identify barriers and develop a roadmap for gender-inclusive policies, infrastructure, recruitment and workplace practices.',
    },
    {
      partner: 'GIZ India',
      year: '2026',
      title: 'Gender-inclusive employment in transport and logistics',
      copy: 'A multi-city study across Surat and Bhubaneswar examining barriers to employment for women and transgender persons, informing stakeholder discussions and recommendations.',
    },
  ];

  stories: WomanStory[] = [
    {
      name: 'Sarita',
      location: 'Nagpur',
      photo: 'assets/images/stories/sarita.jpg',
      narrative: 'Before Even Cargo, Sarita had never ridden a two-wheeler alone — mobility training changed what her day could look like.',
      quote: 'Every delivery I complete is a little further than I thought I could go.',
    },
    {
      name: 'Alina',
      location: 'Nagpur',
      photo: 'assets/images/stories/alina.jpg',
      narrative: "Alina's first smartphone came with her first job — digital literacy training turned a device into a livelihood.",
      quote: 'I learned to use a smartphone the same year I learned to ride. Now both get me to work.',
    },
    {
      name: 'Manpreet Kaur',
      location: 'Ludhiana',
      photo: 'assets/images/stories/manpreet.jpg',
      narrative: "A steady income shifted more than Manpreet's bank balance — it shifted her place in household decisions.",
      quote: 'My father used to make every decision for the house. Now he asks me first.',
    },
    {
      name: 'Sita',
      location: 'Delhi',
      photo: 'assets/images/stories/sita.jpg',
      narrative: 'Sita remembers the stares when she first parked her scooter outside a delivery stop — and how they changed.',
      quote: 'People used to stare when I parked my scooter outside deliveries. Now they wave.',
    },
    {
      name: 'Hemlata',
      location: 'Udaipur',
      photo: 'assets/images/stories/hemlata.jpg',
      narrative: "Even Cargo facilitated Hemlata's driving licence in the same week she received her first salary slip.",
      quote: 'I got my licence the same week I got my first salary slip.',
    },
    {
      name: 'Shakuntala',
      location: 'Delhi',
      photo: 'assets/images/stories/shakuntala.jpg',
      narrative: 'The self-defence component of her training gave Shakuntala something she says no employer had offered before.',
      quote: 'The self-defence classes gave me something no company had given me before — the confidence to say no.',
    },
    {
      name: 'Maya',
      location: 'Delhi',
      photo: 'assets/images/stories/maya.jpg',
      narrative: 'Maya built a regular customer base on her route — several began leaving notes thanking her by name.',
      quote: 'Customers started leaving notes at the door, thanking me by name.',
    },
    {
      name: 'Sweety',
      location: 'Beed',
      photo: 'assets/images/stories/sweety.jpg',
      narrative: 'Sweety was told logistics wasn’t work for women. Four years on, she trains the recruits who hear the same thing.',
      quote: 'They told me this work wasn’t for women. Four years later, I train the new recruits.',
    },
    {
      name: 'Samreen',
      location: 'Cuttack',
      photo: 'assets/images/stories/samreen.jpg',
      narrative: "For Samreen, a monthly worry about her daughter's school fees became a monthly routine instead.",
      quote: "My daughter's school fees used to be a monthly worry. Now they're a monthly habit.",
    },
    {
      name: 'Kiran',
      location: 'Indore',
      photo: 'assets/images/stories/kiran.jpg',
      narrative: "Kiran's station hasn't logged a lost parcel on her shift in over a year — she checks every package twice.",
      quote: 'I count every package twice. My station hasn’t lost a parcel on my shift in a year.',
    },
    {
      name: 'Sunita',
      location: 'Delhi',
      photo: 'assets/images/stories/sunita.jpg',
      narrative: 'Sunita used to ask relatives for bus fare between jobs. These days, she’s usually the one lending it.',
      quote: 'I used to ask for bus fare. Now I lend it.',
    },
  ];

  trackByName(_: number, item: { name?: string; edition?: string; partner?: string }): string {
    return item.name ?? item.edition ?? item.partner ?? '';
  }
}
