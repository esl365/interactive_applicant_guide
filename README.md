# ESL Teacher Application Guide

Interactive web-based guide for E-2/F visa holders seeking ESL teaching positions in South Korea.

**Live Demo:** https://[username].github.io/interactive_applicant_guide

## Features

- **Visa Status Selection**: Personalized guidance based on visa type (E-2, D-10, F-visa, etc.)
- **Immigration Policy Notices**: Important information confirmed by Immigration HQ (Nov 2024)
- **Interactive Checklist**: Track application progress with LocalStorage persistence
- **D-Day Counter**: Calculate days until contract ends
- **Email Template Generator**: One-click template for application emails
- **Bilingual Support**: English and Korean

## Deployment

### GitHub Pages

1. Push to GitHub repository
2. Go to Settings > Pages
3. Source: Deploy from branch `main` / `root`
4. Access at `https://[username].github.io/interactive_applicant_guide`

### Custom Domain (Optional)

1. Settings > Pages > Custom domain
2. Enter: `apply.esl365.com`
3. Add DNS CNAME record: `apply.esl365.com → [username].github.io`

## Files

```
interactive_applicant_guide/
├── index.html    # Main application
├── app.js        # JavaScript logic
└── README.md     # This file
```

## Contact

Kang & Kriel Recruitment
Seoul, South Korea
jobs@esl365.com
