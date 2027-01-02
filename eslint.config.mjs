import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const pathIntoSrc = String.raw`/^([^\s"'=<>:]*\/src(\/[^\s"'=<>:]*)?|src\/[^\s"'=<>:]*)$/`

const eslintConfig = defineConfig([
    ...nextVitals,
    {
        files: ['tests/**/*.mjs'],
        ignores: ['tests/support/load-src.mjs'],
        rules: {
            'no-restricted-syntax': ['error', {
                selector: [
                    `:not(ImportDeclaration, ImportExpression) > Literal[value=${pathIntoSrc}]`,
                    `TemplateElement[value.raw=${pathIntoSrc}]`,
                    ...['name', 'property.name'].map((callee) => `CallExpression[callee.${callee}=/^(join|resolve|readdir|readdirSync)$/] > Literal[value="src"]`),
                    'CallExpression[callee.property.name="join"] > MemberExpression > ArrayExpression.object > Literal[value="src"]',
                ].join(', '),
                message: 'Do not read source files. Test the built pages in out/ (see tests/site.test.mjs), or import the module and call it.',
            }],
        },
    },
    // Override default ignores of eslint-config-next.
    globalIgnores([
        '.content-collections/**',
        '.cloudflare/**',
        // Default ignores of eslint-config-next:
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
    ]),
])

export default eslintConfig
