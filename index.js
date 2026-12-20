( function ( wp ) {
	let registerBlockType = wp.blocks.registerBlockType;
	let el = wp.element.createElement;
	let useBlockProps = wp.blockEditor.useBlockProps;
	let ToggleControl = wp.components.ToggleControl; 
	let TextControl = wp.components.TextControl;

	function formatTime( time24 ) {
		if ( ! time24 ) return '';
		let parts = time24.split( ':' );
		let hours = parseInt( parts[0], 10 );
		let minutes = parts[1];
		let ampm = hours >= 12 ? 'PM' : 'AM';
		hours = hours % 12 || 12;
		return hours + ':' + minutes + ' ' + ampm;
	}

	registerBlockType( 'cosw240/cosw240-business-hours-block', {
		edit: function ( props ) {
			let blockProps = useBlockProps();
			let hours = props.attributes.hours;
			let heading = props.attributes.heading;

			function updateDay( index, field, value ) {
				let updatedHours = hours.map( function ( item, i ) {
					if ( i === index ) {
						let copy = Object.assign( {}, item );
						copy[ field ] = value;
						return copy;
					}
					return item;
				} );
				props.setAttributes( { hours: updatedHours } );
			}

			let rows = hours.map( function ( item, index ) {
				return el(
					'div',
					{ key: item.day, className: 'bh-editor-row' },
					el( 'strong', { className: 'bh-day-label' }, item.day ),
					el( ToggleControl, {
						label: item.isOpen ? 'Open' : 'Closed',
						checked: item.isOpen,
						onChange: function ( newVal ) {
							updateDay( index, 'isOpen', newVal );
						},
						__nextHasNoMarginBottom: true
					} ), 
					item.isOpen
						? el(
								'div',
								{ className: 'bh-time-inputs' },
								el(
									'div',
									{ className: 'bh-time-field' },
									el( 'label', { className: 'bh-time-label' }, 'Opening' ),
									el( 'input', {
										type: 'time',
										value: item.openTime,
										onChange: function ( e ) {
											updateDay( index, 'openTime', e.target.value );
										}
									} )
								),
								el(
									'div',
									{ className: 'bh-time-field' },
									el( 'label', { className: 'bh-time-label' }, 'Closing' ),
									el( 'input', {
										type: 'time',
										value: item.closeTime,
										onChange: function ( e ) {
											updateDay( index, 'closeTime', e.target.value );
										}
									} )
								)
						  )
						: el( 'span', { className: 'bh-closed-text' }, 'Closed' )
				);
			} );

			return el(
				'div',
				blockProps,
				el( TextControl, {
				label: 'Title Inserter: ',
				value: heading,
				placeholder: 'Enter Your Title Header Here',
				onChange: function ( newText ) {
					props.setAttributes( { heading: newText } );
				},
				__nextHasNoMarginBottom: true
				} ),
				el( 'h4', { style: { marginTop: 0 } }, 'Business Hours Editor' ),
				rows
			);
		},

		save: function ( props ) {
			let blockProps = useBlockProps.save(); 
			let hours = props.attributes.hours;
			// let heading = props.attributes.heading;

			let tableRows = hours.map( function ( item ) {
				return el(
					'tr',
					{ key: item.day },
					el( 'th', { scope: 'row' }, item.day ),
					el(
						'td',
						null,
						item.isOpen
							? formatTime( item.openTime ) + ' – ' + formatTime( item.closeTime )
							: 'Closed'
					)
				);
			} );

			return el(
				'div',
				blockProps,
				props.attributes.heading
				? el('h3', {className: 'bh-frontend-heading'}, props.attributes.heading)
				: null,
				el(
					'table',
					{ className: 'bh-frontend-table' },
					el( 'tbody', null, tableRows )
				)
			);

			
		}
	} );
} )( window.wp );