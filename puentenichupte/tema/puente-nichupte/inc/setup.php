<?php
/**
 * Configuración base, assets y menús.
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'puente-nichupte', PN_DIR . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'custom-logo', array( 'height' => 120, 'width' => 440, 'flex-height' => true, 'flex-width' => true ) );
	add_image_size( 'pn-card', 760, 520, true );
	add_image_size( 'pn-hero', 1920, 1080, true );
	register_nav_menus(
		array(
			'primary' => 'Menú principal',
			'footer'  => 'Menú pie de página',
			'legal'   => 'Menú legal',
		)
	);
	add_editor_style( 'assets/css/editor.css' );
} );

/**
 * Una sola hoja de estilos (fuentes locales, tokens y secciones) y un solo
 * script (GSAP + ScrollTrigger + Lenis + módulos de movimiento), diferido.
 */
add_action( 'wp_enqueue_scripts', function () {
	$css = PN_DIR . '/assets/css/site.css';
	$js  = PN_DIR . '/assets/js/app.js';
	wp_enqueue_style( 'pn-site', PN_URI . '/assets/css/site.css', array(), PN_VERSION . '.' . ( file_exists( $css ) ? filemtime( $css ) : 0 ) );
	wp_enqueue_script( 'pn-app', PN_URI . '/assets/js/app.js', array(), PN_VERSION . '.' . ( file_exists( $js ) ? filemtime( $js ) : 0 ), array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_localize_script( 'pn-app', 'PN', array(
		'home'     => esc_url( home_url( '/' ) ),
		'apertura' => pn_opt( 'apertura', 'on' ),
		'front'    => is_front_page(),
	) );
	// Sin bloques en el front: el tema no usa los estilos globales de bloques en la portada.
	if ( is_front_page() ) {
		wp_dequeue_style( 'classic-theme-styles' );
	}
} );

/**
 * <head> en orden: color de fondo, tema y versión de la apertura elegidos ANTES
 * de cualquier archivo (sin parpadeo), "nada transiciona hasta asentarse",
 * precarga de fuentes y de la foto del hero.
 */
add_action( 'wp_head', function () {
	$apertura = pn_opt( 'apertura', 'on' );
	?>
<script>(function(d,w){var h=d.documentElement,q=w.location.search,s;h.classList.add('js','pn-quieto');
var t=(q.match(/[?&]tema=(laguna|manglar|noche)/)||[])[1];if(t)h.setAttribute('data-tema',t);
var front=<?php echo is_front_page() ? 'true' : 'false'; ?>,on=<?php echo 'off' === $apertura ? 'false' : 'true'; ?>;
var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
try{s=w.sessionStorage.getItem('pn-visto');}catch(e){}
var v='nada';if(front&&on&&!rm&&!/[?&]pronto/.test(q)){v=/[?&]longa/.test(q)?'larga':/[?&]curta/.test(q)?'corta':(s?'corta':'larga');}
h.setAttribute('data-apertura',v);})(document,window);</script>
<style>html{background:#0f2a26}html.pn-quieto *,html.pn-quieto *::before,html.pn-quieto *::after{transition:none!important}html[data-apertura="larga"] body,html[data-apertura="corta"] body{overflow:hidden}</style>
<link rel="preload" href="<?php echo esc_url( PN_URI . '/assets/fonts/imbue-latin.woff2' ); ?>" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="<?php echo esc_url( PN_URI . '/assets/fonts/archivo-latin.woff2' ); ?>" as="font" type="font/woff2" crossorigin>
	<?php
	if ( is_front_page() ) {
		echo '<link rel="preload" as="image" href="' . esc_url( pn_hero_img( 'dia' ) ) . '" fetchpriority="high">' . "\n";
	}
	echo '<meta name="theme-color" content="#0f2a26">' . "\n";
}, 1 );

/** Favicon del tema si no se ha definido icono del sitio. */
add_action( 'wp_head', function () {
	if ( ! has_site_icon() ) {
		echo '<link rel="icon" href="' . pn_img( 'marca.svg' ) . '" type="image/svg+xml">' . "\n";
		echo '<link rel="apple-touch-icon" href="' . pn_img( 'site-icon.png' ) . '">' . "\n";
	}
}, 2 );

add_filter( 'body_class', function ( $classes ) {
	$classes[] = is_front_page() ? 'pn-portada' : 'pn-interior';
	return $classes;
} );

add_filter( 'excerpt_length', function () {
	return 22;
} );
add_filter( 'excerpt_more', function () {
	return '…';
} );

/** Menú de respaldo si no se ha asignado uno. */
function pn_fallback_menu() {
	$blog  = (int) get_option( 'page_for_posts' );
	$links = array(
		home_url( '/el-puente/' )           => 'El Puente',
		home_url( '/como-usar-el-puente/' ) => 'Cómo usarlo',
		home_url( '/galeria/' )             => 'Galería',
		( $blog ? get_permalink( $blog ) : home_url( '/noticias/' ) ) => 'Noticias',
		home_url( '/preguntas-frecuentes/' ) => 'Preguntas',
	);
	echo '<ul class="menu">';
	foreach ( $links as $url => $label ) {
		echo '<li><a href="' . esc_url( $url ) . '">' . esc_html( $label ) . '</a></li>';
	}
	echo '</ul>';
}

/** Tabla de contenidos automática para entradas largas (añade id a los H2). */
add_filter( 'the_content', function ( $content ) {
	if ( ! is_singular( 'post' ) || ! in_the_loop() || ! is_main_query() ) {
		return $content;
	}
	if ( preg_match_all( '/<h2([^>]*)>(.*?)<\/h2>/is', $content, $m, PREG_SET_ORDER ) && count( $m ) >= 3 ) {
		$toc  = '<nav class="pn-toc" aria-label="Contenido"><strong>En este artículo</strong><ol>';
		$used = array();
		foreach ( $m as $h ) {
			$text = wp_strip_all_tags( $h[2] );
			$id   = sanitize_title( $text );
			while ( in_array( $id, $used, true ) ) {
				$id .= '-2';
			}
			$used[]  = $id;
			$toc    .= '<li><a href="#' . esc_attr( $id ) . '">' . esc_html( $text ) . '</a></li>';
			$content = preg_replace( '/' . preg_quote( $h[0], '/' ) . '/', '<h2 id="' . esc_attr( $id ) . '"' . $h[1] . '>' . $h[2] . '</h2>', $content, 1 );
		}
		$toc    .= '</ol></nav>';
		$content = $toc . $content;
	}
	return $content;
}, 9 );

/** Limpieza de cabecera. */
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'wlwmanifest_link' );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
