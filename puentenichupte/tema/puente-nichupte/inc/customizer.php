<?php
/**
 * Opciones editables desde Apariencia → Personalizar → Puente Nichupté.
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Textos por defecto de la portada (editables). */
function pn_defaults() {
	return array(
		'hero_titulo'   => 'Puente Nichupté',
		'hero_cursiva'  => 'el puente que une',
		'hero_lead'     => '11.2 km de ingeniería mexicana sobre la Laguna Nichupté. La obra de infraestructura más importante de Quintana Roo, completamente gratuita para todos los cancunenses.',
		'hero_izq'      => 'Centro · Kabah',
		'hero_der'      => 'Zona Hotelera · km 13',
		'hero_boton'    => 'Guía para cruzar',
		'razones_titulo'=> 'Tres razones para cruzar el Nichupté',
		'cierre_titulo' => 'Tu marca frente a la laguna',
		'cierre_cursiva'=> 'Anúnciate',
		'cierre_texto'  => 'Miles de residentes y visitantes consultan cada mes horarios, rutas y noticias del puente.',
	);
}

/** Valor resuelto de un texto de portada. */
function pn_txt( $key ) {
	$d = pn_defaults();
	return pn_opt( $key, isset( $d[ $key ] ) ? $d[ $key ] : '' );
}

add_action( 'customize_register', function ( $wp ) {
	$wp->add_panel( 'pn_panel', array( 'title' => 'Puente Nichupté', 'priority' => 20 ) );

	// Contacto.
	$wp->add_section( 'pn_contact', array( 'title' => 'Contacto y formulario', 'panel' => 'pn_panel' ) );
	$fields = array(
		'contact_email' => array( 'Correo que recibe los mensajes del formulario', get_option( 'admin_email' ), 'sanitize_email' ),
		'contact_cc'    => array( 'Copia (CC) opcional', '', 'sanitize_email' ),
		'phone'         => array( 'Teléfono visible', '', 'sanitize_text_field' ),
		'whatsapp'      => array( 'WhatsApp (solo números con lada, ej. 529981234567)', '', 'sanitize_text_field' ),
		'address'       => array( 'Ubicación visible', 'Cancún, Quintana Roo, México', 'sanitize_text_field' ),
		'thanks'        => array( 'Mensaje de agradecimiento', 'Gracias. Recibimos tu mensaje y te responderemos en menos de 24 horas hábiles.', 'sanitize_text_field' ),
	);
	foreach ( $fields as $k => $f ) {
		$wp->add_setting( 'pn_' . $k, array( 'default' => $f[1], 'sanitize_callback' => $f[2] ) );
		$wp->add_control( 'pn_' . $k, array( 'label' => $f[0], 'section' => 'pn_contact', 'type' => 'text' ) );
	}

	// Redes.
	$wp->add_section( 'pn_social', array( 'title' => 'Redes sociales', 'panel' => 'pn_panel' ) );
	foreach ( array( 'facebook', 'instagram', 'youtube', 'tiktok', 'x' ) as $net ) {
		$wp->add_setting( 'pn_' . $net, array( 'default' => '', 'sanitize_callback' => 'esc_url_raw' ) );
		$wp->add_control( 'pn_' . $net, array( 'label' => ucfirst( $net ) . ' (URL)', 'section' => 'pn_social', 'type' => 'url' ) );
	}

	// Portada.
	$wp->add_section( 'pn_portada', array(
		'title'       => 'Portada: apertura y hero',
		'panel'       => 'pn_panel',
		'description' => 'La foto del hero debe ser casi cuadrada (10:9) con cielo limpio en el 45% de arriba: ahí va el nombre. La foto nocturna debe tener el mismo encuadre.',
	) );
	$wp->add_setting( 'pn_apertura', array( 'default' => 'on', 'sanitize_callback' => 'sanitize_key' ) );
	$wp->add_control( 'pn_apertura', array(
		'label'   => 'Apertura en círculo (precarga)',
		'section' => 'pn_portada',
		'type'    => 'select',
		'choices' => array( 'on' => 'Activada', 'off' => 'Desactivada' ),
	) );
	foreach ( array( 'dia' => 'Foto del hero · de día (10:9)', 'noche' => 'Foto del hero · de noche (mismo encuadre)' ) as $k => $label ) {
		$wp->add_setting( 'pn_hero_' . $k, array( 'default' => 0, 'sanitize_callback' => 'absint' ) );
		$wp->add_control( new WP_Customize_Media_Control( $wp, 'pn_hero_' . $k, array( 'label' => $label, 'section' => 'pn_portada', 'mime_type' => 'image' ) ) );
	}
	$wp->add_setting( 'pn_hero_noche_on', array( 'default' => 'on', 'sanitize_callback' => 'sanitize_key' ) );
	$wp->add_control( 'pn_hero_noche_on', array(
		'label'   => 'Pestañas de día / de noche',
		'section' => 'pn_portada',
		'type'    => 'select',
		'choices' => array( 'on' => 'Mostrar', 'off' => 'Quitar (no hay foto nocturna)' ),
	) );
	$labels = array(
		'hero_titulo'    => 'Hero · título',
		'hero_cursiva'   => 'Hero · frase en cursiva',
		'hero_lead'      => 'Hero · texto',
		'hero_izq'       => 'Hero · etiqueta izquierda',
		'hero_der'       => 'Hero · etiqueta derecha',
		'hero_boton'     => 'Hero · botón redondo',
		'razones_titulo' => 'Título que corre por el semicírculo',
		'cierre_cursiva' => 'Cierre · palabra en cursiva',
		'cierre_titulo'  => 'Cierre · título',
		'cierre_texto'   => 'Cierre · texto',
	);
	foreach ( $labels as $k => $label ) {
		$wp->add_setting( 'pn_' . $k, array( 'default' => pn_defaults()[ $k ], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp->add_control( 'pn_' . $k, array( 'label' => $label, 'section' => 'pn_portada', 'type' => 'hero_lead' === $k || 'cierre_texto' === $k ? 'textarea' : 'text' ) );
	}
	$wp->add_setting( 'pn_video_id', array( 'default' => 'ZmT6l7wTI9I', 'sanitize_callback' => 'sanitize_text_field' ) );
	$wp->add_control( 'pn_video_id', array( 'label' => 'ID del video de YouTube (sección video)', 'section' => 'pn_portada', 'type' => 'text' ) );

	// SEO y analítica.
	$wp->add_section( 'pn_seo', array( 'title' => 'SEO y analítica', 'panel' => 'pn_panel' ) );
	$seo = array(
		'meta_home' => array( 'Meta descripción de la portada', 'Puente Nichupté en Cancún: horarios, carril reversible, reglas, rutas de transporte, ciclovía, fotos y noticias del puente de 11.2 km sobre la laguna. Guía actualizada 2026.' ),
		'ga4'       => array( 'ID de Google Analytics 4 (G-XXXXXXX)', '' ),
		'gsc'       => array( 'Código de verificación de Google Search Console (solo el content)', '' ),
		'bing'      => array( 'Código de verificación de Bing (msvalidate.01)', '' ),
	);
	foreach ( $seo as $k => $f ) {
		$wp->add_setting( 'pn_' . $k, array( 'default' => $f[1], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp->add_control( 'pn_' . $k, array( 'label' => $f[0], 'section' => 'pn_seo', 'type' => 'meta_home' === $k ? 'textarea' : 'text' ) );
	}
} );
