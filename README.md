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
├── .gitignore
├── README.md
├──block.json
├── cosw240-business-hours-block.php
├──index.asset.php
├──index.js
├──save.js
├──style.css
```

## Project Milestones

- [x] Write the project plan in README.md
- [x] Added starter course code from week lesson to begin working code.
- [x] Add block functionality to starter files on the front-end.
- [ ] After the basics are built, add more features or just fix any code that needs to be fixed.
- [ ] Add and change css code where needed, and then preform final tests and debugging.
## Questions and Challenges

I will need to research more react js, and how javascript and php interact with each other. I am still unsure if I can troubleshoot any problems if they arise. 

## Resources

- [Resource name] https://wordpress.com/support/wordpress-editor/blocks/business-hours-block/
- [Resource name] https://pixelize.com.br/en/guides/wordpress/custom-gutenberg-blocks 
- [Resource name] https://developer.wordpress.org/block-editor/getting-started/tutorial/ 

## Current Status
Registration milestone complete.
The final project feature is not implemented yet.

## Installation
1. Upload the project ZIP through Plugins > Add New > Upload Plugin.
2. Install and activate the plugin.
3. For a block: edit a Page, search for COSW240 Business Hours Block, and insert it.

## Current File Structure
cosw240-business-hours-block/
├── .gitignore
    tells git which files to ignore.
    
├── cosw240-business-hours-block.php
    This PHP file registers this block so that wordpress can recognize this as a valid block.
├── block.json
    This json file contains important metadata info.
├── index.asset.php
    This index file lets wordpress detect important dependencies for loading the editor script.
├── index.js
    index.js registers the block's functionality on the front end, including the editor and the blocks behavior.
├── README.md
    readme contains the relevant plugin data for developers.
├── style.css
    style.css contains visual styles for the block and the editor.

## Testing
- WordPress version tested:
- Plugin activates without errors:
- Block appears, inserts, and reopens 
- Known issues: none

## Next Milestone
Add some basic functions to php and javascript files to implement basic features on the block.

## Alpha Status
- Plugin installs and activates successfully.
- Controls in the Editor function properly.
- Data is dynamic and can be both modified and saved. 
- Static Block output on frontend works well.
- All important functions work perfectly.
- All currently needed UI features are present.
- No known bugs are present.