import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

type JobType = 'Full-time' | 'Part-time' | 'Contract';

interface JobPosting {
  id: string;
  title: string;
  location: string;
  office: string;
  type: JobType;
  salary: string;
  summary: string;
  closeDate: string;
}

@Component({
  selector: 'app-jobs-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './jobs-page.component.html',
  styleUrl: './jobs-page.component.scss'
})
export class JobsPageComponent {
  protected readonly searchTerm = signal('');
  protected readonly selectedType = signal<JobType | 'All'>('All');

  protected readonly jobs: JobPosting[] = [
    {
      id: 'HR-001',
      title: 'Human Resources Specialist',
      location: 'Washington, District of Columbia',
      office: 'Office of Talent & Workforce',
      type: 'Full-time',
      salary: '$82,764 - $107,590',
      summary: 'Manage recruitment operations and onboarding experiences for mission-critical teams.',
      closeDate: 'April 5, 2026'
    },
    {
      id: 'ENG-014',
      title: 'Software Engineer',
      location: 'Remote (United States)',
      office: 'Digital Services Division',
      type: 'Full-time',
      salary: '$109,732 - $142,650',
      summary: 'Build secure internal platforms and public service web applications using modern frameworks.',
      closeDate: 'March 28, 2026'
    },
    {
      id: 'ANL-022',
      title: 'Program Data Analyst',
      location: 'Atlanta, Georgia',
      office: 'Performance and Strategy Office',
      type: 'Contract',
      salary: '$58/hr - $72/hr',
      summary: 'Create dashboards and reporting pipelines that support hiring and workforce planning decisions.',
      closeDate: 'April 2, 2026'
    },
    {
      id: 'CX-007',
      title: 'Customer Experience Researcher',
      location: 'Austin, Texas',
      office: 'Service Design Lab',
      type: 'Part-time',
      salary: '$48,500 - $63,000',
      summary: 'Run usability studies and accessibility reviews to improve the candidate journey.',
      closeDate: 'April 10, 2026'
    }
  ];

  protected readonly filteredJobs = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const type = this.selectedType();

    return this.jobs.filter((job) => {
      const matchesType = type === 'All' || job.type === type;
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search) ||
        job.location.toLowerCase().includes(search) ||
        job.office.toLowerCase().includes(search);

      return matchesType && matchesSearch;
    });
  });

  protected updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  protected updateType(value: string): void {
    this.selectedType.set((value as JobType | 'All') ?? 'All');
  }
}
