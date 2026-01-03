# Fitness App User Journey Prototype

## Overview
This is a low-fidelity clickable prototype for the user journey of a fictional fitness app called "FitLife". The journey covers welcome, onboarding, profile setup, and goal selection.

## Screens and Flow
1. **Welcome Screen**: Introduces the app with a clear call-to-action.
2. **Onboarding Screens**: Two slides highlighting key features to educate users.
3. **Profile Setup**: Collects basic user info for personalization.
4. **Goal Selection**: Allows multiple goal choices for flexibility.
5. **Confirmation**: Completes setup and transitions to app use.

## UX Decisions and Annotations

### 1. **Progressive Disclosure**
   - **Decision**: Used a step-by-step flow with progress bar to avoid overwhelming users.
   - **Rationale**: Reduces cognitive load; users focus on one task at a time, improving completion rates.

### 2. **Minimalist Design**
   - **Decision**: Low-fidelity with simple shapes, text, and buttons; no images or complex graphics.
   - **Rationale**: Focuses attention on content and flow; easy to iterate and test.

### 3. **Mobile-First Layout**
   - **Decision**: Single-column layout, touch-friendly buttons, viewport meta tag.
   - **Rationale**: Ensures usability on mobile devices; large tap targets prevent errors.

### 4. **Interactive Elements**
   - **Decision**: Clickable buttons for navigation; toggle selection for goals.
   - **Rationale**: Mimics app interaction; provides immediate feedback to guide users.

### 5. **Form Validation**
   - **Decision**: Basic HTML validation on inputs.
   - **Rationale**: Prevents incomplete submissions; enhances data quality without complex JS.

### 6. **Goal Selection Flexibility**
   - **Decision**: Multi-select goals with visual feedback.
   - **Rationale**: Allows users to choose multiple goals, reflecting real-life fitness aspirations.

### 7. **Progress Indication**
   - **Decision**: Visual progress bar at the top of each screen.
   - **Rationale**: Builds anticipation and reduces anxiety about process length.

### 8. **Consistent Branding**
   - **Decision**: Green color scheme (#4CAF50) for buttons and progress.
   - **Rationale**: Creates familiarity; green associates with health and positivity.

### 9. **Accessibility Considerations**
   - **Decision**: Semantic HTML, sufficient contrast, keyboard navigation.
   - **Rationale**: Ensures inclusivity; follows WCAG guidelines for broader reach.

### 10. **Loop for Testing**
    - **Decision**: Restart button to replay the journey.
    - **Rationale**: Allows easy testing and iteration without reloading.

## How to Use
Open `prototype.html` in a web browser. Click buttons to navigate through the journey. Resize the window to simulate mobile view.

## Tools Used
- HTML/CSS/JS for prototyping (since Figma/XD not available in this environment).

This prototype demonstrates a smooth, intuitive onboarding experience that minimizes drop-off and sets users up for success in the app.