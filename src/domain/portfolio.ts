import type { Article } from './article';
import type { Contact } from './contact';
import type { Education } from './education';
import type { Job } from './job';
import type { Profile } from './profile';
import type { Project } from './project';
import type { SkillGroup } from './skill-group';
import type { Thesis } from './thesis';

export interface Portfolio {
  readonly profile: Profile;
  readonly jobs: readonly Job[];
  readonly skills: readonly SkillGroup[];
  readonly articles: readonly Article[];
  readonly thesis: Thesis;
  readonly projects: readonly Project[];
  readonly education: readonly Education[];
  readonly contact: Contact;
}
