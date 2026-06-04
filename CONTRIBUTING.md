# Contributing to Background Remover Pro

Thank you for your interest in contributing to Background Remover Pro! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and adhere to our Code of Conduct:

- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on constructive feedback
- Report inappropriate behavior to the maintainers

## Getting Started

### Prerequisites

- Node.js 18+ (22.13.0 recommended)
- pnpm 10.4.1+
- Git

### Setup Development Environment

1. Fork the repository on GitHub
2. Clone your fork:
```bash
git clone https://github.com/yourusername/bg-remover-pro.git
cd bg-remover-pro
```

3. Add upstream remote:
```bash
git remote add upstream https://github.com/original-owner/bg-remover-pro.git
```

4. Install dependencies:
```bash
pnpm install
```

5. Start development server:
```bash
pnpm dev
```

## Development Workflow

### Creating a Feature Branch

```bash
# Update main branch
git checkout main
git pull upstream main

# Create feature branch
git checkout -b feature/your-feature-name
```

Branch naming conventions:
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `test/description` - Test additions

### Making Changes

1. Make your changes in the feature branch
2. Follow the code style guidelines (see below)
3. Write or update tests as needed
4. Run tests locally:
```bash
pnpm test
```

5. Ensure no linting errors:
```bash
pnpm format
```

### Committing Changes

Write clear, descriptive commit messages:

```bash
git add .
git commit -m "feat: Add feature description

- Detailed explanation of changes
- Any breaking changes
- Related issue numbers (#123)"
```

Commit message format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test additions
- `chore:` - Maintenance tasks

### Pushing Changes

```bash
git push origin feature/your-feature-name
```

### Creating a Pull Request

1. Go to your fork on GitHub
2. Click "Compare & pull request"
3. Fill in the PR template:
   - **Title**: Clear, descriptive title
   - **Description**: Explain what changes and why
   - **Related Issues**: Link to related issues (#123)
   - **Testing**: Describe how you tested the changes
   - **Screenshots**: Add screenshots if UI changes

4. Request review from maintainers
5. Address feedback and update your PR

## Code Style Guidelines

### TypeScript

- Use strict mode
- Avoid `any` types
- Use meaningful variable names
- Add JSDoc comments for public functions

```typescript
/**
 * Removes background from an image
 * @param imageData - Base64 encoded image data
 * @returns Processed image URL
 */
export async function removeBackground(imageData: string): Promise<string> {
  // Implementation
}
```

### React Components

- Use functional components
- Use TypeScript for prop types
- Keep components focused and reusable
- Add comments for complex logic

```typescript
interface ImageUploadProps {
  onImageSelect: (file: File, preview: string) => void;
  isLoading?: boolean;
}

export default function ImageUpload({ 
  onImageSelect, 
  isLoading = false 
}: ImageUploadProps) {
  // Implementation
}
```

### CSS/Tailwind

- Use Tailwind utilities
- Avoid inline styles
- Use semantic class names
- Follow mobile-first approach

```tsx
<div className="flex flex-col items-center justify-center px-6 py-12 md:py-16">
  {/* Content */}
</div>
```

### File Organization

```
src/
├── components/
│   ├── ImageUpload.tsx
│   ├── ImageUpload.test.ts
│   └── ...
├── pages/
│   ├── Home.tsx
│   └── ...
├── lib/
│   └── trpc.ts
└── App.tsx
```

## Testing

### Writing Tests

Use Vitest for unit tests:

```typescript
import { describe, it, expect } from 'vitest';

describe('ImageUpload Component', () => {
  it('should validate file format correctly', () => {
    const acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'];
    expect(acceptedFormats.includes('image/jpeg')).toBe(true);
  });
});
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test ImageUpload.test.ts
```

### Test Coverage

Aim for at least 80% test coverage for new code.

## Documentation

### Updating README

If your changes affect usage or features, update the README.md accordingly.

### Adding Comments

- Comment complex logic
- Explain why, not what
- Keep comments up-to-date

### API Documentation

Document all public functions and exports:

```typescript
/**
 * Process image to remove background
 * 
 * @param input - Input parameters
 * @param input.imageData - Base64 encoded image
 * @param input.fileName - Original file name
 * @returns Result with processed image URL
 * @throws TRPCError if processing fails
 */
```

## Performance Considerations

- Minimize bundle size
- Optimize images
- Lazy load components
- Use efficient algorithms
- Profile before optimizing

## Security

- Never commit secrets or API keys
- Validate all user input
- Sanitize data
- Use HTTPS for all communications
- Keep dependencies updated

## Reporting Issues

### Bug Reports

Include:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, browser, Node version)
- Screenshots if applicable

### Feature Requests

Include:
- Clear description of the feature
- Use case and motivation
- Proposed implementation (optional)
- Examples or mockups

## Review Process

1. Maintainers review your PR
2. Address feedback and comments
3. Make requested changes
4. Request re-review
5. Once approved, PR is merged

## Merging

- PRs require at least one approval
- All tests must pass
- No conflicts with main branch
- Commit history should be clean

## After Merge

- Your changes will be deployed to production
- You'll be credited as a contributor
- Your name appears in the project history

## Getting Help

- Check existing issues and discussions
- Ask questions in pull request comments
- Reach out to maintainers
- Join our community

## Recognition

Contributors are recognized in:
- GitHub contributors page
- Project README
- Release notes
- Community announcements

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue or reach out to the maintainers. We're here to help!

---

Thank you for contributing to Background Remover Pro!
