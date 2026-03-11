import type { Meta, StoryObj } from '@storybook/angular';
import { LoginPageComponent } from './login-page.component';

const meta: Meta<LoginPageComponent> = {
  title: 'Pages/Login',
  component: LoginPageComponent,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;
type Story = StoryObj<LoginPageComponent>;

export const Default: Story = {};
