# Contributing to 51st Colombo Scout Troop Management System

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Focus on the code, not the person
- Welcome diverse perspectives
- Report inappropriate behavior

## How to Contribute

### Reporting Bugs

1. **Check existing issues** to avoid duplicates
2. **Provide detailed information**:
   - Environment (OS, Node.js version)
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/logs if applicable
3. **Use a clear title** that describes the problem

### Suggesting Features

1. **Check existing issues** and discussions
2. **Provide clear use cases** and examples
3. **Explain why this feature is needed**
4. **Be open to discussion** about the approach

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/colomboscout51/51st-colombo-scout-troop-management.git
   cd 51st-colombo-scout-troop-management
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Test your changes

4. **Commit with clear messages**
   ```bash
   git commit -m "feat: Add new feature description"
   ```

5. **Push to your branch**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**
   - Reference related issues
   - Describe changes clearly
   - Include screenshots if UI changes

## Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type checking
npm run lint

# Build for production
npm run build
```

## Code Style

- Use TypeScript for type safety
- Follow React functional component patterns
- Use meaningful variable/function names
- Add JSDoc comments for complex functions
- Keep components focused and reusable

## Commit Message Format

Use conventional commits:

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Reorganize code
test: Add tests
chore: Update dependencies
```

## Testing

- Test locally before submitting PR
- Verify both light and dark themes
- Test on mobile devices
- Check browser compatibility

## Documentation

- Update README.md for user-facing changes
- Add comments for complex code
- Update API documentation for backend changes
- Include examples for new features

## Questions?

- Open a discussion on GitHub
- Email: colombo.scout51@gmail.com
- Check existing issues for similar questions

Thank you for contributing! 🎉
