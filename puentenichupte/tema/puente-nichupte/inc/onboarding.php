<?php
/**
 * Asistente de configuración en un clic: Apariencia → Configurar Puente Nichupté.
 * Importa las fotos del tema a la Biblioteca de medios, asigna imágenes
 * destacadas, define portada/blog, crea menús, enlaces permanentes y logo.
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'after_switch_theme', function () {
	set_transient( 'pn_show_setup_notice', 1, DAY_IN_SECONDS );
} );

add_action( 'admin_notices', function () {
	if ( ! get_transient( 'pn_show_setup_notice' ) || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	echo '<div class="notice notice-info is-dismissible"><p><strong>Puente Nichupté:</strong> 1) Importa <code>puente-nichupte-contenido.xml</code> en Herramientas → Importar → WordPress. 2) Después ve a <a href="' . esc_url( admin_url( 'themes.php?page=pn-setup' ) ) . '">Apariencia → Configurar Puente Nichupté</a> y pulsa “Configurar sitio”.</p></div>';
} );

add_action( 'admin_menu', function () {
	add_theme_page( 'Configurar Puente Nichupté', 'Configurar Puente Nichupté', 'manage_options', 'pn-setup', 'pn_setup_page' );
} );

function pn_setup_page() {
	$log = array();
	if ( isset( $_POST['pn_run_setup'] ) && check_admin_referer( 'pn_setup' ) ) {
		$log = pn_run_setup();
		delete_transient( 'pn_show_setup_notice' );
	}
	?>
	<div class="wrap">
		<h1>Configurar Puente Nichupté</h1>
		<p>Ejecuta este asistente <strong>después</strong> de importar el archivo XML de contenido. Es seguro ejecutarlo más de una vez.</p>
		<ol>
			<li>Importa las 9 fotografías del tema a la Biblioteca de medios (con texto alternativo SEO).</li>
			<li>Asigna imagen destacada a las entradas y páginas importadas.</li>
			<li>Define la página “Inicio” como portada y “Noticias” como página de entradas.</li>
			<li>Crea el menú principal, el del pie de página y el legal.</li>
			<li>Configura enlaces permanentes <code>/%postname%/</code>, logo e ícono del sitio.</li>
		</ol>
		<form method="post">
			<?php wp_nonce_field( 'pn_setup' ); ?>
			<p><button class="button button-primary button-hero" name="pn_run_setup" value="1">Configurar sitio</button></p>
		</form>
		<?php if ( $log ) : ?>
			<div class="notice notice-success"><ul style="list-style:disc;padding-left:20px">
				<?php foreach ( $log as $l ) : ?><li><?php echo esc_html( $l ); ?></li><?php endforeach; ?>
			</ul></div>
		<?php endif; ?>
		<h2>Siguientes pasos</h2>
		<p>Apariencia → Personalizar → <strong>Puente Nichupté</strong>: correo que recibe el formulario, WhatsApp, redes, textos y fotos del hero (día y noche), apertura en círculo, Google Analytics 4 y Search Console.</p>
		<p>Recomendado para entregabilidad del formulario: instalar <em>WP Mail SMTP</em> y conectar el correo del dominio.</p>
	</div>
	<?php
}

function pn_run_setup() {
	require_once ABSPATH . 'wp-admin/includes/image.php';
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';

	$log = array();
	$ids = get_option( 'pn_media_ids', array() );

	// 1. Fotos a la biblioteca.
	$extra = array(
		'logo-puente-nichupte-blanco' => array( 'png', 'Logotipo Puente Nichupté en blanco' ),
		'site-icon'                   => array( 'png', 'Ícono Puente Nichupté' ),
	);
	$files = array();
	foreach ( pn_photos() as $slug => $alt ) {
		$files[ $slug ] = array( 'jpg', $alt );
	}
	$files = array_merge( $files, $extra );
	$new   = 0;
	foreach ( $files as $slug => $f ) {
		if ( ! empty( $ids[ $slug ] ) && get_post( $ids[ $slug ] ) ) {
			continue;
		}
		$src = PN_DIR . '/assets/img/' . $slug . '.' . $f[0];
		if ( ! file_exists( $src ) ) {
			continue;
		}
		$tmp = wp_tempnam( $slug . '.' . $f[0] );
		copy( $src, $tmp );
		$att = media_handle_sideload( array( 'name' => $slug . '.' . $f[0], 'tmp_name' => $tmp ), 0, $f[1] );
		if ( is_wp_error( $att ) ) {
			@unlink( $tmp );
			$log[] = 'No se pudo importar ' . $slug . ': ' . $att->get_error_message();
			continue;
		}
		update_post_meta( $att, '_wp_attachment_image_alt', $f[1] );
		$ids[ $slug ] = $att;
		$new++;
	}
	update_option( 'pn_media_ids', $ids );
	$log[] = sprintf( 'Biblioteca de medios: %d imágenes nuevas (%d en total).', $new, count( $ids ) );

	// 2. Imágenes destacadas.
	$assigned = 0;
	$q        = get_posts( array( 'post_type' => array( 'post', 'page' ), 'numberposts' => -1, 'post_status' => 'any', 'meta_key' => '_pn_theme_image' ) );
	foreach ( $q as $p ) {
		$slug = get_post_meta( $p->ID, '_pn_theme_image', true );
		if ( ! has_post_thumbnail( $p->ID ) && ! empty( $ids[ $slug ] ) ) {
			set_post_thumbnail( $p->ID, $ids[ $slug ] );
			$assigned++;
		}
	}
	$log[] = sprintf( 'Imágenes destacadas asignadas: %d.', $assigned );

	// 3. Portada y blog.
	$home = get_page_by_path( 'inicio' );
	$blog = get_page_by_path( 'noticias' );
	if ( $home ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $home->ID );
	}
	if ( $blog ) {
		update_option( 'page_for_posts', $blog->ID );
	}
	$priv = get_page_by_path( 'aviso-de-privacidad' );
	if ( $priv ) {
		update_option( 'wp_page_for_privacy_policy', $priv->ID );
	}
	$log[] = $home ? 'Portada estática y página de noticias configuradas.' : 'No se encontró la página “inicio”: importa primero el XML.';

	// 4. Menús.
	$menus = array(
		'primary' => array( 'Menú principal', array( 'el-puente', 'como-usar-el-puente', 'galeria', 'noticias', 'preguntas-frecuentes' ) ),
		'footer'  => array( 'Menú pie', array( 'el-puente', 'como-usar-el-puente', 'preguntas-frecuentes', 'galeria', 'noticias', 'anunciate' ) ),
		'legal'   => array( 'Menú legal', array( 'aviso-de-privacidad', 'contacto' ) ),
	);
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	foreach ( $menus as $loc => $m ) {
		$menu = wp_get_nav_menu_object( $m[0] );
		$mid  = $menu ? $menu->term_id : wp_create_nav_menu( $m[0] );
		if ( is_wp_error( $mid ) ) {
			continue;
		}
		if ( ! wp_get_nav_menu_items( $mid ) ) {
			foreach ( $m[1] as $slug ) {
				$pg = get_page_by_path( $slug );
				if ( $pg ) {
					wp_update_nav_menu_item( $mid, 0, array(
						'menu-item-object-id' => $pg->ID,
						'menu-item-object'    => 'page',
						'menu-item-type'      => 'post_type',
						'menu-item-title'     => pn_menu_label( $slug, $pg ),
						'menu-item-status'    => 'publish',
					) );
				}
			}
		}
		$locations[ $loc ] = $mid;
	}
	set_theme_mod( 'nav_menu_locations', $locations );
	$log[] = 'Menús creados y asignados.';

	// 5. Enlaces permanentes, logo, ícono, textos del sitio.
	update_option( 'permalink_structure', '/%postname%/' );
	flush_rewrite_rules();
	if ( ! empty( $ids['logo-puente-nichupte-blanco'] ) && ! get_theme_mod( 'custom_logo' ) ) {
		set_theme_mod( 'custom_logo', $ids['logo-puente-nichupte-blanco'] );
	}
	if ( ! empty( $ids['site-icon'] ) && ! get_option( 'site_icon' ) ) {
		update_option( 'site_icon', $ids['site-icon'] );
	}
	if ( 'Just another WordPress site' === get_option( 'blogdescription' ) || 'Otro sitio realizado con WordPress' === get_option( 'blogdescription' ) || '' === get_option( 'blogdescription' ) ) {
		update_option( 'blogdescription', 'Horarios, rutas, reglas y noticias del puente de Cancún' );
	}
	if ( in_array( get_option( 'blogname' ), array( '', 'WordPress', 'Mi blog' ), true ) ) {
		update_option( 'blogname', 'Puente Nichupté' );
	}
	update_option( 'timezone_string', 'America/Cancun' );
	update_option( 'WPLANG', 'es_MX' );
	$log[] = 'Enlaces permanentes, logo, ícono y zona horaria configurados.';

	return $log;
}

/** Etiquetas cortas para los menús (los títulos de página son largos por SEO). */
function pn_menu_label( $slug, $pg ) {
	$map = array(
		'inicio'               => 'Inicio',
		'el-puente'            => 'El Puente',
		'como-usar-el-puente'  => 'Cómo usarlo',
		'preguntas-frecuentes' => 'Preguntas',
		'galeria'              => 'Galería',
		'noticias'             => 'Noticias',
		'anunciate'            => 'Anúnciate',
		'contacto'             => 'Contacto',
		'aviso-de-privacidad'  => 'Aviso de privacidad',
	);
	return isset( $map[ $slug ] ) ? $map[ $slug ] : get_the_title( $pg );
}
