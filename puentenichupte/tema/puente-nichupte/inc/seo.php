<?php
/**
 * SEO técnico: títulos, meta descripción, canonical, Open Graph, Twitter,
 * Schema.org JSON-LD, verificaciones, GA4 y robots.txt.
 * Se desactiva automáticamente si Yoast SEO o Rank Math están activos.
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function pn_seo_plugin_active() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' );
}

/* ---------- Caja de SEO en el editor ---------- */
add_action( 'init', function () {
	foreach ( array( 'post', 'page' ) as $type ) {
		foreach ( array( '_pn_seo_title', '_pn_meta_description', '_pn_focus_keyword', '_pn_theme_image' ) as $key ) {
			register_post_meta( $type, $key, array(
				'single'        => true,
				'type'          => 'string',
				'show_in_rest'  => true,
				'auth_callback' => function () {
					return current_user_can( 'edit_posts' );
				},
			) );
		}
	}
} );

add_action( 'add_meta_boxes', function () {
	if ( pn_seo_plugin_active() ) {
		return;
	}
	foreach ( array( 'post', 'page' ) as $type ) {
		add_meta_box( 'pn_seo_box', 'SEO · Puente Nichupté', 'pn_seo_box_html', $type, 'normal', 'high' );
	}
} );

function pn_seo_box_html( $post ) {
	wp_nonce_field( 'pn_seo_save', 'pn_seo_nonce' );
	$t = get_post_meta( $post->ID, '_pn_seo_title', true );
	$d = get_post_meta( $post->ID, '_pn_meta_description', true );
	$k = get_post_meta( $post->ID, '_pn_focus_keyword', true );
	?>
	<p><label><strong>Título SEO</strong> (50–60 caracteres)<br>
	<input type="text" name="pn_seo_title" value="<?php echo esc_attr( $t ); ?>" style="width:100%" maxlength="70"></label></p>
	<p><label><strong>Meta descripción</strong> (140–158 caracteres)<br>
	<textarea name="pn_meta_description" rows="3" style="width:100%" maxlength="170"><?php echo esc_textarea( $d ); ?></textarea></label></p>
	<p><label><strong>Palabra clave principal</strong><br>
	<input type="text" name="pn_focus_keyword" value="<?php echo esc_attr( $k ); ?>" style="width:100%"></label></p>
	<?php
}

add_action( 'save_post', function ( $post_id ) {
	if ( ! isset( $_POST['pn_seo_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['pn_seo_nonce'] ) ), 'pn_seo_save' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$map = array( 'pn_seo_title' => '_pn_seo_title', 'pn_meta_description' => '_pn_meta_description', 'pn_focus_keyword' => '_pn_focus_keyword' );
	foreach ( $map as $field => $key ) {
		if ( isset( $_POST[ $field ] ) ) {
			update_post_meta( $post_id, $key, sanitize_text_field( wp_unslash( $_POST[ $field ] ) ) );
		}
	}
} );

/* ---------- Título del documento ---------- */
add_filter( 'pre_get_document_title', function ( $title ) {
	if ( pn_seo_plugin_active() ) {
		return $title;
	}
	if ( is_singular() ) {
		$custom = get_post_meta( get_queried_object_id(), '_pn_seo_title', true );
		if ( $custom ) {
			return $custom;
		}
	}
	if ( is_front_page() ) {
		return 'Puente Nichupté Cancún 2026: horarios, rutas, reglas y noticias';
	}
	return $title;
} );

add_filter( 'document_title_separator', function () {
	return '|';
} );

/* ---------- Meta descripción ---------- */
function pn_meta_description() {
	if ( is_front_page() ) {
		return pn_opt( 'meta_home', 'Puente Nichupté en Cancún: horarios, carril reversible, reglas, rutas de transporte, ciclovía, fotos y noticias del puente de 11.2 km sobre la laguna.' );
	}
	if ( is_singular() ) {
		$id = get_queried_object_id();
		$d  = get_post_meta( $id, '_pn_meta_description', true );
		if ( ! $d ) {
			$post = get_post( $id );
			$d    = has_excerpt( $id ) ? $post->post_excerpt : wp_trim_words( wp_strip_all_tags( strip_shortcodes( $post->post_content ) ), 28, '…' );
		}
		return $d;
	}
	if ( is_home() ) {
		return 'Noticias, guías y reportajes del Puente Nichupté en Cancún: inauguración, apertura, transporte público, ciclovía, medio ambiente y movilidad.';
	}
	if ( is_category() || is_tag() ) {
		$desc = term_description();
		return $desc ? wp_strip_all_tags( $desc ) : sprintf( 'Artículos sobre %s del Puente Nichupté, Cancún.', single_term_title( '', false ) );
	}
	return get_bloginfo( 'description' );
}

/* ---------- Head ---------- */
add_action( 'wp_head', function () {
	if ( pn_seo_plugin_active() ) {
		return;
	}
	$desc  = trim( preg_replace( '/\s+/', ' ', pn_meta_description() ) );
	$title = wp_get_document_title();
	$url   = pn_current_url();
	$img   = is_singular() ? pn_post_image_url( get_queried_object_id() ) : PN_URI . '/assets/img/og-puente-nichupte.jpg';
	$type  = is_singular( 'post' ) ? 'article' : 'website';

	echo "\n<!-- SEO Puente Nichupté -->\n";
	if ( $desc ) {
		echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
	}
	$robots = ( is_search() || is_404() || ( is_paged() && ! is_home() ) ) ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
	echo '<meta name="robots" content="' . esc_attr( $robots ) . '">' . "\n";
	if ( ! is_singular() && ! is_404() && ! is_search() ) {
		echo '<link rel="canonical" href="' . esc_url( $url ) . '">' . "\n";
	}
	echo '<meta name="geo.region" content="MX-ROO">' . "\n";
	echo '<meta name="geo.placename" content="Cancún, Quintana Roo">' . "\n";
	echo '<meta name="geo.position" content="21.1325;-86.7920">' . "\n";
	echo '<meta name="ICBM" content="21.1325, -86.7920">' . "\n";

	$og = array(
		'og:locale'      => 'es_MX',
		'og:type'        => $type,
		'og:site_name'   => get_bloginfo( 'name' ),
		'og:title'       => $title,
		'og:description' => $desc,
		'og:url'         => $url,
		'og:image'       => $img,
		'og:image:alt'   => 'Puente Nichupté, Cancún',
	);
	foreach ( $og as $p => $v ) {
		echo '<meta property="' . esc_attr( $p ) . '" content="' . esc_attr( $v ) . '">' . "\n";
	}
	if ( is_singular( 'post' ) ) {
		echo '<meta property="article:published_time" content="' . esc_attr( get_the_date( 'c' ) ) . '">' . "\n";
		echo '<meta property="article:modified_time" content="' . esc_attr( get_the_modified_date( 'c' ) ) . '">' . "\n";
	}
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	echo '<meta name="twitter:title" content="' . esc_attr( $title ) . '">' . "\n";
	echo '<meta name="twitter:description" content="' . esc_attr( $desc ) . '">' . "\n";
	echo '<meta name="twitter:image" content="' . esc_url( $img ) . '">' . "\n";

	if ( pn_opt( 'gsc' ) ) {
		echo '<meta name="google-site-verification" content="' . esc_attr( pn_opt( 'gsc' ) ) . '">' . "\n";
	}
	if ( pn_opt( 'bing' ) ) {
		echo '<meta name="msvalidate.01" content="' . esc_attr( pn_opt( 'bing' ) ) . '">' . "\n";
	}
	echo '<script type="application/ld+json">' . wp_json_encode( pn_schema_graph(), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
}, 3 );

/* GA4 */
add_action( 'wp_head', function () {
	$id = pn_opt( 'ga4' );
	if ( ! $id || is_user_logged_in() ) {
		return;
	}
	printf(
		"<script async src='https://www.googletagmanager.com/gtag/js?id=%1\$s'></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','%1\$s');</script>\n",
		esc_js( $id )
	);
}, 20 );

function pn_current_url() {
	if ( is_singular() ) {
		return get_permalink( get_queried_object_id() );
	}
	if ( is_front_page() ) {
		return home_url( '/' );
	}
	if ( is_home() ) {
		$b = (int) get_option( 'page_for_posts' );
		return $b ? get_permalink( $b ) : home_url( '/' );
	}
	if ( is_category() || is_tag() || is_tax() ) {
		return get_term_link( get_queried_object() );
	}
	global $wp;
	return home_url( trailingslashit( $wp->request ) );
}

/* ---------- Schema.org ---------- */
function pn_schema_graph() {
	$home  = home_url( '/' );
	$logo  = PN_URI . '/assets/img/logo-puente-nichupte-azul.png';
	$graph = array();

	$same = array_values( array_filter( array( pn_opt( 'facebook' ), pn_opt( 'instagram' ), pn_opt( 'youtube' ), pn_opt( 'tiktok' ), pn_opt( 'x' ) ) ) );
	$org  = array(
		'@type' => 'Organization',
		'@id'   => $home . '#organization',
		'name'  => get_bloginfo( 'name' ),
		'url'   => $home,
		'logo'  => array( '@type' => 'ImageObject', 'url' => $logo ),
	);
	if ( $same ) {
		$org['sameAs'] = $same;
	}
	if ( pn_opt( 'contact_email' ) || pn_opt( 'phone' ) ) {
		$org['contactPoint'] = array_filter( array(
			'@type'       => 'ContactPoint',
			'contactType' => 'customer service',
			'email'       => pn_opt( 'contact_email' ),
			'telephone'   => pn_opt( 'phone' ),
			'areaServed'  => 'MX',
			'availableLanguage' => array( 'es', 'en' ),
		) );
	}
	$graph[] = $org;

	$graph[] = array(
		'@type'       => 'WebSite',
		'@id'         => $home . '#website',
		'url'         => $home,
		'name'        => get_bloginfo( 'name' ),
		'inLanguage'  => 'es-MX',
		'publisher'   => array( '@id' => $home . '#organization' ),
		'potentialAction' => array(
			'@type'       => 'SearchAction',
			'target'      => array( '@type' => 'EntryPoint', 'urlTemplate' => $home . '?s={search_term_string}' ),
			'query-input' => 'required name=search_term_string',
		),
	);

	if ( is_front_page() || is_page( 'el-puente' ) ) {
		$graph[] = array(
			'@type'          => array( 'Bridge', 'TouristAttraction' ),
			'@id'            => $home . '#puente',
			'name'           => 'Puente Vehicular Nichupté',
			'alternateName'  => array( 'Puente Nichupté', 'Puente Lagunar Nichupté' ),
			'description'    => 'Puente vehicular de 11.2 km (8.8 km sobre el Sistema Lagunar Nichupté) que conecta el centro de Cancún con el km 13 del Bulevar Kukulcán, Zona Hotelera. Inaugurado el 2 de mayo de 2026 y abierto a la circulación el 6 de mayo de 2026.',
			'url'            => $home,
			'image'          => PN_URI . '/assets/img/puente-nichupte-zona-hotelera-panoramica.jpg',
			'isAccessibleForFree' => true,
			'publicAccess'   => true,
			'geo'            => array( '@type' => 'GeoCoordinates', 'latitude' => 21.1325, 'longitude' => -86.7920 ),
			'address'        => array( '@type' => 'PostalAddress', 'addressLocality' => 'Cancún', 'addressRegion' => 'Quintana Roo', 'addressCountry' => 'MX' ),
			'containedInPlace' => array( '@type' => 'City', 'name' => 'Cancún' ),
		);
	}

	$crumbs = pn_breadcrumb_items();
	if ( count( $crumbs ) > 1 ) {
		$list = array();
		foreach ( $crumbs as $n => $c ) {
			$list[] = array_filter( array( '@type' => 'ListItem', 'position' => $n + 1, 'name' => $c['name'], 'item' => $c['url'] ) );
		}
		$graph[] = array( '@type' => 'BreadcrumbList', 'itemListElement' => $list );
	}

	if ( is_singular( 'post' ) ) {
		$id      = get_queried_object_id();
		$graph[] = array(
			'@type'            => 'NewsArticle',
			'headline'         => get_the_title( $id ),
			'description'      => pn_meta_description(),
			'image'            => array( pn_post_image_url( $id ) ),
			'datePublished'    => get_the_date( 'c', $id ),
			'dateModified'     => get_the_modified_date( 'c', $id ),
			'author'           => array( '@type' => 'Organization', 'name' => get_bloginfo( 'name' ), 'url' => $home ),
			'publisher'        => array( '@id' => $home . '#organization' ),
			'mainEntityOfPage' => get_permalink( $id ),
			'inLanguage'       => 'es-MX',
			'keywords'         => get_post_meta( $id, '_pn_focus_keyword', true ),
		);
	}

	// FAQPage: portada y cualquier página con bloques <details> marcados con class pn-faq.
	$faqs = array();
	if ( is_front_page() ) {
		$faqs = pn_faqs();
	} elseif ( is_singular() ) {
		$content = get_post_field( 'post_content', get_queried_object_id() );
		if ( preg_match_all( '/<details[^>]*>\s*<summary>(.*?)<\/summary>(.*?)<\/details>/is', $content, $m, PREG_SET_ORDER ) ) {
			foreach ( $m as $f ) {
				$faqs[] = array( wp_strip_all_tags( $f[1] ), wp_strip_all_tags( $f[2] ) );
			}
		}
	}
	if ( $faqs ) {
		$q = array();
		foreach ( $faqs as $f ) {
			$q[] = array( '@type' => 'Question', 'name' => $f[0], 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $f[1] ) );
		}
		$graph[] = array( '@type' => 'FAQPage', 'mainEntity' => $q );
	}

	return array( '@context' => 'https://schema.org', '@graph' => $graph );
}

/** Preguntas frecuentes de la portada (se muestran y se marcan con Schema). */
function pn_faqs() {
	return array(
		array( '¿El Puente Nichupté tiene costo o peaje?', 'No. El cruce es gratuito para todos los vehículos permitidos; no hay casetas ni cobro de peaje.' ),
		array( '¿Cuál es el horario del Puente Nichupté?', 'Desde el 25 de mayo de 2026 opera de 4:30 a 1:00 horas. Los vehículos de emergencia pueden circular las 24 horas. Revisa avisos oficiales por posibles cierres temporales.' ),
		array( '¿Cómo funciona el carril reversible?', 'De 4:30 a 16:00 h el carril central circula del centro hacia la Zona Hotelera; entre 16:00 y 16:30 se verifica que esté libre y de 16:30 al cierre circula de la Zona Hotelera hacia el centro. Una palomita verde en los pórticos indica carril abierto y una X roja, cerrado.' ),
		array( '¿Cuál es la velocidad máxima en el puente?', 'La velocidad máxima autorizada es de 60 km/h. A esa velocidad el cruce completo toma alrededor de 9 a 10 minutos.' ),
		array( '¿Pueden pasar motocicletas por el Puente Nichupté?', 'Solo motocicletas de más de 600 cc. Están prohibidos vehículos de carga, peatones, scooters, patines, patinetas y motocicletas de 600 cc o menos.' ),
		array( '¿Hay transporte público que cruce el puente?', 'Sí. La Ruta 27 de MOBI (desde el 2 de septiembre de 2026) conecta Cielo Nuevo con la Zona Hotelera, y la ruta Villas del Mar 3–Puente Nichupté (desde el 2 de noviembre de 2026) va de la avenida Kabah hasta Punta Nizuc.' ),
		array( '¿Se puede cruzar en bicicleta?', 'Sí, por la ciclovía bidireccional separada del tráfico. Admite bicicletas y vehículos de asistencia eléctrica a máximo 25 km/h y se cierra si el viento supera 40 km/h.' ),
		array( '¿Cuánto mide el Puente Nichupté?', 'Mide 11.2 km en total: 8.8 km sobre la laguna y 2.4 km de entronques en el Distribuidor Vial Kabah y en el km 13 del Bulevar Kukulcán. Es el segundo puente sobre agua más largo de América Latina.' ),
	);
}

/* ---------- robots.txt con sitemap nativo ---------- */
add_filter( 'robots_txt', function ( $output, $public ) {
	if ( $public && ! pn_seo_plugin_active() ) {
		$output .= "\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\nDisallow: /?s=\nDisallow: /search/\n";
		$output .= 'Sitemap: ' . home_url( '/wp-sitemap.xml' ) . "\n";
	}
	return $output;
}, 10, 2 );

/* Excluir usuarios del sitemap nativo. */
add_filter( 'wp_sitemaps_add_provider', function ( $provider, $name ) {
	return 'users' === $name ? false : $provider;
}, 10, 2 );
