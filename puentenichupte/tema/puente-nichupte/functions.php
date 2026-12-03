<?php
/**
 * Puente Nichupté 2026 — funciones del tema.
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'PN_VERSION', '1.0.0' );
define( 'PN_DIR', get_template_directory() );
define( 'PN_URI', get_template_directory_uri() );

require PN_DIR . '/inc/helpers.php';
require PN_DIR . '/inc/setup.php';
require PN_DIR . '/inc/customizer.php';
require PN_DIR . '/inc/seo.php';
require PN_DIR . '/inc/contact.php';
require PN_DIR . '/inc/onboarding.php';
