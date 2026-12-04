<?php
/**
 * Plugin Name: COSW240 Business Hours Block
 * Description: Registration-only scaffold for a COSW 240 web project. 
 * Version: 0.1.0
 * Author: Anthony Perez
 * Requires at least: 6.3
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'cosw240_business_hours_block' );

function cosw240_business_hours_block() {
	register_block_type( __DIR__ );
}