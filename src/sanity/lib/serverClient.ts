import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '../env'

// Server-side client with write permissions
export const serverClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Always use fresh data for server-side operations
  token: process.env.SANITY_API_TOKEN, // This token needs write permissions
})
