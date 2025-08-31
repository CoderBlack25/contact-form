# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form-4pT5vU0jh). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### Screenshot

![](`Screenshot 2025-08-31 at 10.04.34.png`)

Add a screenshot of your solution above. Once your project is live, update this section with an actual screenshot of your finished project.

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS pseudo-classes (`:hover`, `:focus`) and the `:has()` selector
- Responsive design with media queries
- JavaScript (form validation, popup handling, DOM manipulation)

### What I learned

This project gave me hands-on practice with **form validation and custom form controls**. Some highlights:

- Writing reusable validation logic in JavaScript for multiple inputs (text, email, radio, textarea, and checkbox).
- Displaying **dynamic error messages** and styling inputs conditionally with JavaScript.
- Creating **custom-styled radio buttons and checkboxes** with CSS pseudo-elements.
- Implementing a **popup confirmation message** that appears on successful form submission.
- Using regex patterns to validate names and email addresses.

Here’s an example snippet of my validation function for the first name:

```js
if (!firstName.value.trim()) {
  showError("fname-error", "This field is required");
  firstName.style.borderColor = "var(--Red)";
  valid = false;
} else if (!namePattern.test(firstName.value.trim())) {
  showError("fname-error", "Invalid input");
  firstName.style.borderColor = "var(--Red)";
  valid = false;
}
```

And here’s how I used CSS :has() to style radio containers when selected:

.ge-container:has(input[type="radio"]:checked) {
background-color: var(--Green-200);
}

### Continued development

In future projects, I’d like to improve:

- Accessibility by adding ARIA attributes and better focus handling for error messages.

- Form submission handling with real backend APIs.

- Reusable validation utilities that can be applied to larger projects.

- Animations for smoother popup transitions.

### Useful resources

MDN Web Docs (https://developer.mozilla.org)

- Reference for regex, form validation, and CSS selectors.

CSS-Tricks (https://css-tricks.com)

- Helped with custom checkbox and radio button styling.

### Author

Frontend Mentor - [@CoderBlack25](https://www.frontendmentor.io/profile/CoderBlack25)
Twitter - [@dWeb3Oracle](https://x.com/dWeb3Oracle)

### Acknowledgments

Thanks to Frontend Mentor for providing these challenges, they’re a great way to sharpen frontend skills.
