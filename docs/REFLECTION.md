# Project Reflection

## 1. What problem does your page solve, and for whom?

My page gives NUFV students, faculty, and staff one clear place to report a campus technology problem. Before this form, a person with a broken computer, weak Wi-Fi, missing software, or an account problem might not know what information to prepare or where to ask for help.

The page collects the requester's name, school ID, email address, user type, problem category, device name, preferred support date, and a description of the problem. After a valid submission, the user sees a reference number and a summary of everything entered, so they can check their request before saving it for their records.

## 2. Which design choice did you make for those users, and why?

I placed the support form in the center of the page and kept only one short introduction above it. The form is the main task, so users do not have to read through extra sections before they can start.

I also split the name into **Last name**, **First name**, and **Middle initial** and stacked the fields in that order instead of using one full-name box. This matches how school records are usually written and makes the confirmation easier to check. Each field has a visible label, and the submit button is centered at the end of the form.

The page uses National University blue and gold, taken from the official **NULogo.png** shield. I used blue for the main text and actions, gold for small accents such as the top border and focus ring, and a light blue background to keep the form calm and readable. I also simplified the headings to the same font as the NUFV IT Support brand so the page feels like one consistent system.

If I compare the finished page with my first sketch, I removed the side panel. The sketch had a box for priority information on the right, but I removed priority completely so the form would be shorter and easier to finish on a phone.

## 3. What does your JavaScript validation rule check?

The project-specific rule checks the **preferred support date**. The date must be today or later, and it cannot be a Sunday because IT support is only available Monday to Saturday. If the user picks a Sunday, the form shows: "IT support is closed on Sundays. Please choose another day." The error appears under the date field, the date field is marked invalid, and all the other answers stay in the form so the user only has to change the date.

I also require at least 20 characters in the problem description. This helps make sure the request has enough detail to understand the issue. When everything passes, JavaScript prevents the page from reloading, sets the submit button to a short loading state, creates a reference number, and displays the confirmation summary using the values the user entered.
