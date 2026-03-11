import type { Meta, StoryObj } from '@storybook/angular';
import { RegisterPageComponent } from './register-page.component';

const meta: Meta<RegisterPageComponent> = {
  title: 'Pages/Register',
  component: RegisterPageComponent,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;
type Story = StoryObj<RegisterPageComponent>;

export const Default: Story = {};
