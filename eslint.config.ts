import jaid from 'eslint-config-jaid'
import {defineConfig, globalIgnores} from 'eslint/config'

export default defineConfig(jaid, globalIgnores(['.wrangler/']))
