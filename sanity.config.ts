'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from '@/sanity/schemaTypes'
import { projectId, dataset } from '@/sanity/env'

export default defineConfig({
  name: 'rpm-studio',
  title: 'Robertson Pro Media — Studio',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
})
