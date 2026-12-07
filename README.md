# NUFV IT Support

A one-page technical support request form for NUFV students, faculty, and staff. Built for **Web Programming Laboratory Activity 3**.

Users can report a computer, internet, software, or account problem. After a valid submission, the page shows a reference number and a summary of the details entered.

## Design system

- **Colors:** National University blue `#384090`, gold `#FFD820`, deep blue `#282F70`, and a light blue page background `#F3F5FB`.
- **Typography:** Inter for headings and body text, using weights 400, 500, 600, and 700.
- **Spacing:** a strict 8-point rhythm for margins, padding, and gaps.
- **Components:** one 12px corner radius and one card shadow across the page, form controls, buttons, alerts, and confirmation.
- **Accessibility:** visible focus states, labeled controls, high-contrast text, and responsive layouts.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and support request form |
| `style.css` | Design system, layout, states, and responsive rules |
| `script.js` | Validation, date rule, loading state, reference number, and summary |
| `NULogo.png` | Official NUFV logo used in the header and footer |
| `favicon.png` | Browser tab icon derived from the official logo |
| `apple-touch-icon.png` | Home-screen icon for iOS |
| `og-image.png` | Social sharing image |
| `docs/wireframe.svg` | Wireframe of the form and confirmation states |
| `docs/REFLECTION.md` | Project reflection |
| `screenshots/` | Testing evidence |

## Run locally

1. Open the `campus-it-support` folder in VS Code.
2. Open `index.html` in a browser, or use the Live Server extension.
3. No installation, build step, or server is required.

## Sample test data

Use a weekday for the preferred support date.

| Field | Sample value |
| --- | --- |
| Last name | Santos |
| First name | Maria |
| Middle initial | A |
| Student / Employee ID | 2026-00123 |
| Email address | maria.santos@example.com |
| User type | Student |
| Problem category | Internet & Network |
| Device name | Lenovo ThinkPad |
| Preferred support date | Any weekday from today onward |
| Problem description | The campus Wi-Fi disconnects every few minutes in the library. I restarted my laptop, but the problem continues. |

## Validation rule

The project-specific rule is the **preferred support date**:

- The date must be today or later.
- Sunday is not allowed because IT support is only available Monday to Saturday.
- A helpful error tells the user to choose another day.
- All other entries stay in the form after the error.

The problem description also needs at least 20 characters so the request is clear.

## Testing

| Test | Expected result | Evidence |
| --- | --- | --- |
| Submit the empty form | Each required field shows a message and the first invalid field receives focus | `screenshots/01-required-field.png` |
| Choose a Sunday as the support date | An error explains that IT support is closed on Sundays and the entered values stay in the form | `screenshots/02-rule-error.png` |
| Submit valid information | The confirmation shows a reference number and the entered values | `screenshots/03-confirmation.png` |
| Open the page at mobile width | The form remains readable and does not scroll sideways | `screenshots/04-mobile.png` |

## Design choices

1. **The form is the center of the page.** The user came to submit a request, so the form sits directly below a short introduction.
2. **The name is split into three stacked fields.** Last name, first name, and middle initial are separated to match school records and keep the form easy to scan.
3. **The page uses the university identity.** The blue and gold palette, the official logo, and the restrained typography keep the page consistent with NUFV.

## Links

- GitHub repository: <https://github.com/zennythecoder/campus-it-support>
- Live website: <https://zennythecoder.github.io/campus-it-support/>

## Author

Raizen Borrinaga<br>
Web Programming Laboratory Activity 3
