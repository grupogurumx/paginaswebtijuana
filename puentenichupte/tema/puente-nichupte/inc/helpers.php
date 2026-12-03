<?php
/**
 * Utilidades del tema.
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** URL de una imagen incluida en el tema. */
function pn_img( $file ) {
	return esc_url( PN_URI . '/assets/img/' . ltrim( $file, '/' ) );
}

/** Opción del Personalizador con valor por defecto. */
function pn_opt( $key, $default = '' ) {
	$val = get_theme_mod( 'pn_' . $key, $default );
	return ( '' === $val || null === $val ) ? $default : $val;
}

/** Banco de fotos del tema (nombre de archivo => texto alternativo SEO). */
function pn_photos() {
	return array(
		'puente-nichupte-laguna-turquesa-cancun'   => 'Puente Nichupté en operación sobre la laguna turquesa de Cancún con autos y ciclovía',
		'puente-nichupte-zona-hotelera-panoramica' => 'Vista aérea panorámica del Puente Nichupté cruzando la laguna hacia la Zona Hotelera de Cancún',
		'puente-nichupte-curva-sobre-la-laguna'    => 'Curva del Puente Vehicular Nichupté sobre el sistema lagunar con manglar a un costado',
		'puente-nichupte-manglar-vista-aerea'      => 'Puente Nichupté rodeando el manglar con el arco metálico al fondo, vista aérea de Cancún',
		'puente-nichupte-construccion-laguna'      => 'Tramo del Puente Nichupté sobre la laguna durante su construcción con lancha navegando',
		'puente-nichupte-atardecer-arcos'          => 'Puente Nichupté al atardecer con pórticos de señalización del carril reversible',
		'puente-nichupte-atardecer-vertical'       => 'Puente Nichupté al amanecer con la laguna en calma y la ciudad de Cancún al fondo',
		'puente-nichupte-arco-manglar-vertical'    => 'Arco metálico del Puente Nichupté y entronque entre el manglar de Cancún',
		'puente-nichupte-desde-zona-hotelera'      => 'Puente Nichupté visto desde los hoteles de la Zona Hotelera de Cancún',
	);
}

/** Etiqueta <img> optimizada para una foto del tema (webp, lazy, dimensiones). */
function pn_photo( $slug, $class = '', $eager = false, $sizes = '100vw' ) {
	$photos = pn_photos();
	$alt    = isset( $photos[ $slug ] ) ? $photos[ $slug ] : 'Puente Nichupté, Cancún';
	$path   = PN_DIR . '/assets/img/' . $slug . '.webp';
	$dims   = file_exists( $path ) ? @getimagesize( $path ) : false;
	$wh     = $dims ? sprintf( ' width="%d" height="%d"', $dims[0], $dims[1] ) : '';
	return sprintf(
		'<img src="%1$s" alt="%2$s"%3$s class="%4$s" loading="%5$s" decoding="async"%6$s sizes="%7$s">',
		pn_img( $slug . '.webp' ),
		esc_attr( $alt ),
		$wh,
		esc_attr( $class ),
		$eager ? 'eager' : 'lazy',
		$eager ? ' fetchpriority="high"' : '',
		esc_attr( $sizes )
	);
}

/** Imagen destacada con respaldo a la foto del tema guardada en _pn_theme_image. */
function pn_post_image( $post_id = null, $size = 'large', $class = '' ) {
	$post_id = $post_id ? $post_id : get_the_ID();
	if ( has_post_thumbnail( $post_id ) ) {
		return get_the_post_thumbnail( $post_id, $size, array( 'class' => $class, 'loading' => 'lazy' ) );
	}
	$slug = get_post_meta( $post_id, '_pn_theme_image', true );
	if ( ! $slug || ! array_key_exists( $slug, pn_photos() ) ) {
		$keys = array_keys( pn_photos() );
		$slug = $keys[ $post_id % count( $keys ) ];
	}
	return pn_photo( $slug, $class );
}

/** URL de la imagen principal de un post (para Open Graph / Schema). */
function pn_post_image_url( $post_id ) {
	if ( has_post_thumbnail( $post_id ) ) {
		return get_the_post_thumbnail_url( $post_id, 'full' );
	}
	$slug = get_post_meta( $post_id, '_pn_theme_image', true );
	if ( $slug && array_key_exists( $slug, pn_photos() ) ) {
		return PN_URI . '/assets/img/' . $slug . '.jpg';
	}
	return PN_URI . '/assets/img/og-puente-nichupte.jpg';
}

/** Minutos estimados de lectura. */
function pn_reading_time( $post_id = null ) {
	$words = str_word_count( wp_strip_all_tags( get_post_field( 'post_content', $post_id ? $post_id : get_the_ID() ) ) );
	return max( 1, (int) ceil( $words / 220 ) );
}

/** Íconos SVG en línea. */
function pn_icon( $name ) {
	$i = array(
		'arrow'    => '<path d="M5 12h14M13 6l6 6-6 6"/>',
		'left'     => '<path d="M19 12H5M11 6l-6 6 6 6"/>',
		'clock'    => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
		'swap'     => '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
		'gauge'    => '<path d="M12 14l4-4"/><path d="M3.3 17a9 9 0 1117.4 0"/>',
		'bike'     => '<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M15 6h2l3 11M5.5 17l4-8h6l-3 8M9.5 9L8 6H6"/>',
		'bus'      => '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
		'ban'      => '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
		'leaf'     => '<path d="M5 19c8 0 14-6 14-15-9 0-15 6-15 14 0 .3 0 .7.1 1"/><path d="M5 19l7-7"/>',
		'phone'    => '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
		'mail'     => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
		'pin'      => '<path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
		'shield'   => '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
		'facebook' => '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
		'instagram'=> '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
		'youtube'  => '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
		'tiktok'   => '<path d="M14 3v11a3.5 3.5 0 11-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 5"/>',
		'x'        => '<path d="M4 4l16 16M20 4L4 20"/>',
	);
	$p = isset( $i[ $name ] ) ? $i[ $name ] : '';
	return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $p . '</svg>';
}

/** Migas de pan (HTML). El JSON-LD se genera en seo.php. */
function pn_breadcrumbs() {
	if ( is_front_page() ) {
		return;
	}
	$items = pn_breadcrumb_items();
	echo '<nav class="pn-crumbs" aria-label="Migas de pan">';
	$last = count( $items ) - 1;
	foreach ( $items as $n => $item ) {
		if ( $n === $last ) {
			echo '<span aria-current="page">' . esc_html( $item['name'] ) . '</span>';
		} else {
			echo '<a href="' . esc_url( $item['url'] ) . '">' . esc_html( $item['name'] ) . '</a><span aria-hidden="true">/</span>';
		}
	}
	echo '</nav>';
}

function pn_breadcrumb_items() {
	$items   = array( array( 'name' => 'Inicio', 'url' => home_url( '/' ) ) );
	$blog_id = (int) get_option( 'page_for_posts' );
	if ( is_singular( 'post' ) ) {
		if ( $blog_id ) {
			$items[] = array( 'name' => get_the_title( $blog_id ), 'url' => get_permalink( $blog_id ) );
		}
		$cats = get_the_category();
		if ( $cats ) {
			$items[] = array( 'name' => $cats[0]->name, 'url' => get_category_link( $cats[0] ) );
		}
		$items[] = array( 'name' => get_the_title(), 'url' => get_permalink() );
	} elseif ( is_page() ) {
		$anc = array_reverse( get_post_ancestors( get_the_ID() ) );
		foreach ( $anc as $a ) {
			$items[] = array( 'name' => get_the_title( $a ), 'url' => get_permalink( $a ) );
		}
		$items[] = array( 'name' => get_the_title(), 'url' => get_permalink() );
	} elseif ( is_home() && $blog_id ) {
		$items[] = array( 'name' => get_the_title( $blog_id ), 'url' => get_permalink( $blog_id ) );
	} elseif ( is_category() || is_tag() ) {
		if ( $blog_id ) {
			$items[] = array( 'name' => get_the_title( $blog_id ), 'url' => get_permalink( $blog_id ) );
		}
		$items[] = array( 'name' => single_term_title( '', false ), 'url' => get_term_link( get_queried_object() ) );
	} elseif ( is_search() ) {
		$items[] = array( 'name' => 'Resultados de búsqueda', 'url' => get_search_link() );
	} elseif ( is_404() ) {
		$items[] = array( 'name' => 'Página no encontrada', 'url' => home_url( '/' ) );
	} elseif ( is_archive() ) {
		$items[] = array( 'name' => wp_strip_all_tags( get_the_archive_title() ), 'url' => '' );
	}
	return $items;
}

/** Foto del hero (día / noche): la del Personalizador o la del tema. */
function pn_hero_img( $which = 'dia' ) {
	$id = (int) get_theme_mod( 'pn_hero_' . $which, 0 );
	if ( $id ) {
		$url = wp_get_attachment_image_url( $id, 'full' );
		if ( $url ) {
			return $url;
		}
	}
	return PN_URI . '/assets/img/hero-' . $which . '.webp';
}

/** ¿Hay foto nocturna? (si se desactiva, las pestañas día/noche se quitan). */
function pn_has_night() {
	return 'off' !== pn_opt( 'hero_noche_on', 'on' );
}

/**
 * Símbolo de la marca: el sol entero sobre la línea de la laguna, el arco del
 * puente cruzándola y la luna dibujada debajo.
 */
function pn_simbolo( $class = '' ) {
	return '<svg class="pn-simbolo ' . esc_attr( $class ) . '" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'
		. '<circle cx="32" cy="22" r="11" fill="currentColor" stroke="none"/>'
		. '<path d="M4 36h56"/>'
		. '<path d="M8 36c8-9 40-9 48 0" stroke-width="1.6"/>'
		. '<path d="M14 36v-4M24 36v-6M32 36v-6.6M40 36v-6M50 36v-4" stroke-width="1.2"/>'
		. '<path d="M38 46a8 8 0 1 1-8-8 6.2 6.2 0 0 0 8 8z" stroke-width="1.6"/>'
		. '</svg>';
}

/** Logo: personalizado o el símbolo + nombre del tema. */
function pn_logo( $variant = 'claro' ) {
	if ( has_custom_logo() && 'claro' === $variant ) {
		$src = wp_get_attachment_image_url( get_theme_mod( 'custom_logo' ), 'full' );
		printf(
			'<a class="pn-logo pn-logo--img" href="%1$s" rel="home" aria-label="%2$s"><img src="%3$s" alt="Logotipo Puente Nichupté Cancún" width="220" height="60"></a>',
			esc_url( home_url( '/' ) ),
			esc_attr( get_bloginfo( 'name' ) . ' – Inicio' ),
			esc_url( $src )
		);
		return;
	}
	printf(
		'<a class="pn-logo" href="%1$s" rel="home" aria-label="%2$s">%3$s<span class="pn-logo__txt"><b>Puente</b><b>Nichupté</b></span></a>',
		esc_url( home_url( '/' ) ),
		esc_attr( get_bloginfo( 'name' ) . ' – Inicio' ),
		pn_simbolo() // phpcs:ignore
	);
}

/** Texto con *cursiva* convertido en <em class="pn-cursiva">. */
function pn_cursiva( $text ) {
	return preg_replace( '/\*(.+?)\*/', '<em class="pn-cursiva" data-texto="a">$1</em>', esc_html( $text ) );
}
