( function ( blocks, element, blockEditor ) {
	'use strict';

	blocks.registerBlockType( 'cosw240/cosw240-business-hours-block', {
		edit: function Edit() {
			return element.createElement(
				'p',
				blockEditor.useBlockProps(),
				'Project registered. Features will be added later.'
			);
		},

		save: function save() {
			return element.createElement(
				'p',
				blockEditor.useBlockProps.save(),
				'Project registered. Features will be added later.'
			);
		}
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor );