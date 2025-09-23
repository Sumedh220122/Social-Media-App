import {apiVersion, dataset, projectId} from './sanity/env'
import { createClient } from '@sanity/client'

const config = {
  projectId: projectId,
  dataset: dataset,
  apiVersion: apiVersion,
  useCdn: true,
};

export const sanityClient = createClient(config);
