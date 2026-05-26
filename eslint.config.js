import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import stylistic from '@stylistic/eslint-plugin';

export default tseslint.config(
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
        },
        files: ['**/*.{js,ts,jsx,tsx}'],
        overrides: [
            {
                files: ['src/game/**/*.ts'],
                rules: {
                    '@stylistic/brace-style': [
                        'error',
                        'allman',
                        { allowSingleLine: false },
                    ],
                },
            },
        ],
        plugins: {
            '@stylistic': stylistic,
        },
        rules: {
            '@stylistic/indent': ['error', 4],
            '@stylistic/no-trailing-spaces': 'error',
            '@stylistic/no-multiple-empty-lines': [
                'error',
                { max: 1, maxEOF: 0, maxBOF: 0 },
            ],
            '@stylistic/quotes': ['error', 'single'],
            '@typescript-eslint/naming-convention': [
                'error',
                {
                    selector: ['variable', 'property', 'function', 'parameter'],
                    format: ['camelCase'],
                    leadingUnderscore: 'allow',
                },
                {
                    selector: ['class', 'typeLike'],
                    format: ['PascalCase'],
                },
                {
                    selector: 'variable',
                    modifiers: ['const', 'global'],
                    format: ['UPPER_CASE_SNAKE', 'camelCase'],
                },
            ],
            camelcase: 'off',
            eqeqeq: ['error', 'always'],
            'no-restricted-syntax': [
                'error',
                {
                    message:
                        'Performance Warning: Evita di istanziare nuovi oggetti o sprite dentro il loop update(). Usa Phaser.GameObjects.Group per il pooling.',
                    selector:
                        'MethodDefinition[key.name="update"] NewExpression',
                },
                {
                    message:
                        'Performance Warning: Evita di allocare nuovi Array dentro il loop update(). Cambia lo stato o riusa strutture esistenti.',
                    selector:
                        'MethodDefinition[key.name="update"] ArrayExpression',
                },
                {
                    message:
                        'Performance Warning: Evita di allocare nuovi Oggetti intermedi dentro il loop update().',
                    selector:
                        'MethodDefinition[key.name="update"] ObjectExpression',
                },
            ],
            'prefer-arrow-callback': ['error', { allowNamedFunctions: false }],
        },
    },
    {
        ignores: ['dist/', 'node_modules/', 'vite.config.ts'],
    },
);
