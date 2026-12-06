import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './sanity.config';

export default defineCliConfig({
  api: { projectId, dataset },
  // The dashboard will be published at https://<studioHost>.sanity.studio
  studioHost: process.env.SANITY_STUDIO_HOSTNAME || 'ststephens-church',
  deployment: { appId: 'hmmigqh4x5s08jaxwlbpaauh' },
});
