# Business Hours Block

This block lets a user create an informative business hours block that gives 
visitors important information about the business or organization's open or closed hours. 

**Type:** Block
**Author:** Anthony Perez
**Course:** COSW 240

## Overview

This block lets a user create an informative business hours block that gives 
visitors this important information. The admin/editors have controls on the editor that let them
change the business hours as they need, or display no business hours. This results in a static table of business hours information ready  for site visitors.

## Features

- Displays days that business is open and its open hours.
- Site admins/editors can change/edit business hours.
- Site admins/editors can change some days into closed days.

## How It Will Work

### For the User

The user views the business hours table on the page. Where this block is located within the page can be anywhere on the page, and depends on admin or editor choices, but it tends to be located in the footer or header. A visitor cannot modify the block in any way, only view it on the front end, but admins and editors can. Usually, this block appears as an organized table on the front end of a site.

### Behind the Scenes

This block will require only php, javascript, css, and json files. PHP functions include register_block_type() which registers the block on both the server and client side. The edit function on edit.js allows a user to setup controls on the editor block. The toggle controls and inputs for updating the block, use various methods such as map(), arrow functions, and more, but these tools are some of the most important on save() and edit(), where the most important interactive features are created. The save() function from save.js uses similar methods, but helps to display site data on the front end on the block. Attributes needed in block.json include an array of objects that contain data for each day of the week. React components to be used are, Button and ToggleControl which directly create the interactable controls for admins and editors.

## Planned File Structure

```
cosw240-business-hours-block/
├── README.md
├── cosw240-business-hours-block.php
└── src/
    ├──block.json
    ├──index.js
    ├──edit.js
    ├──save.js
    ├──editor.scss
    ├──style.scss
```

## Project Milestones

- [ ] Write the project plan in README.md
- [ ] Write necessary attributes and supports on block.json
- [ ] Add all the important functions and components that will be needed in edit.js and save.js 
- [ ] After the basics are built, add more features or just fix any code that needs to be fixed.
- [ ] Add and change css code where needed, and then preform final tests and debugging.
## Questions and Challenges

I will need to research more react js, and how javascript and php interact with each other. I am still unsure if I can troubleshoot any problems if they arise. 

## Resources

- [Resource name] https://wordpress.com/support/wordpress-editor/blocks/business-hours-block/
- [Resource name] https://pixelize.com.br/en/guides/wordpress/custom-gutenberg-blocks 
- [Resource name] https://developer.wordpress.org/block-editor/getting-started/tutorial/ 
