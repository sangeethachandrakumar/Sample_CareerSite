import type { Meta, StoryObj } from '@storybook/angular';
import { JobsPageComponent } from './jobs-page.component';

const meta: Meta<JobsPageComponent> = {
  title: 'Pages/Jobs',
  component: JobsPageComponent,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;
type Story = StoryObj<JobsPageComponent>;

export const Default: Story = {};
