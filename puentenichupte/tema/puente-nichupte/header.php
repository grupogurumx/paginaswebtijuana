<?php
/**
 * Cabecera: apertura (precarga), parte fija de arriba y menú del celular.
 *
 * @package puente-nichupte
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link screen-reader-text" href="#contenido">Saltar al contenido</a>

<?php if ( is_front_page() ) : ?>
<!-- 01 · Apertura: la página nace de dentro de un círculo, el sol -->
<div class="pn-abertura" data-abertura aria-hidden="true">
	<div class="pn-abertura__marco">
		<span class="pn-abertura__canto pn-abertura__canto--1"></span><span class="pn-abertura__canto pn-abertura__canto--2"></span>
		<span class="pn-abertura__canto pn-abertura__canto--3"></span><span class="pn-abertura__canto pn-abertura__canto--4"></span>
		<div class="pn-abertura__foto"><img src="<?php echo esc_url( pn_hero_img( 'dia' ) ); ?>" alt="" decoding="async"></div>
	</div>
	<div class="pn-abertura__nome">
		<span class="pn-abertura__lado">Centro</span>
		<div class="pn-abertura__centro">
			<?php echo pn_simbolo( 'pn-abertura__simbolo' ); // phpcs:ignore ?>
			<span class="pn-abertura__titulo">Puente Nichupté</span>
			<span class="pn-abertura__cursiva">Cancún</span>
		</div>
		<span class="pn-abertura__lado">Zona Hotelera</span>
	</div>
	<div class="pn-abertura__linha"><i data-abertura-linha></i></div>
	<div class="pn-abertura__sol" data-abertura-sol>
		<span class="pn-abertura__eco"></span><span class="pn-abertura__eco"></span>
	</div>
</div>
<?php endif; ?>

<!-- 02 · Parte fija de arriba -->
<header class="pn-topo" data-topo>
	<a class="pn-selo" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) . ' – Inicio' ); ?>" data-selo>
		<svg class="pn-selo__giro" viewBox="0 0 120 120" aria-hidden="true" data-selo-giro>
			<defs><path id="pn-selo-c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
			<text><textPath href="#pn-selo-c">PUENTE NICHUPTÉ · CANCÚN · 11.2 KM · LAGUNA ·</textPath></text>
		</svg>
		<?php echo pn_simbolo( 'pn-selo__simbolo' ); // phpcs:ignore ?>
	</a>

	<nav class="pn-topo__nav" aria-label="Menú principal">
		<?php
		wp_nav_menu( array(
			'theme_location' => 'primary',
			'container'      => false,
			'depth'          => 1,
			'fallback_cb'    => 'pn_fallback_menu',
			'link_before'    => '<span class="pn-rola" data-rola>',
			'link_after'     => '</span>',
		) );
		?>
	</nav>

	<div class="pn-topo__acoes">
		<button type="button" class="pn-link-perfil" data-abrir-modal><span class="pn-rola" data-rola>Anúnciate</span></button>
		<a class="pn-btn-arco" href="<?php echo esc_url( home_url( '/contacto/' ) ); ?>"><span>Contacto</span><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="98" height="38" rx="19" pathLength="1"/></svg></a>
	</div>

	<button type="button" class="pn-topo__menu" aria-controls="pn-menu-cel" aria-expanded="false" data-menu-botao>
		<span class="pn-topo__menu-txt">Menú</span><span class="pn-topo__menu-ico" aria-hidden="true"><i></i><i></i></span>
	</button>
</header>

<!-- Barra de scroll propia (00 → 100) -->
<div class="pn-barra" data-barra aria-hidden="true">
	<span class="pn-barra__num" data-barra-num>00</span>
	<div class="pn-barra__trilho"><span class="pn-barra__puxador" data-barra-puxador></span></div>
	<span class="pn-barra__num pn-barra__num--fim">100</span>
</div>

<!-- Menú del celular -->
<div class="pn-menu-cel" id="pn-menu-cel" data-menu-cel hidden>
	<div class="pn-menu-cel__fundo"></div>
	<nav class="pn-menu-cel__nav" aria-label="Menú">
		<?php
		wp_nav_menu( array(
			'theme_location' => 'primary',
			'container'      => false,
			'depth'          => 1,
			'fallback_cb'    => 'pn_fallback_menu',
		) );
		?>
		<div class="pn-menu-cel__acoes">
			<button type="button" class="pn-btn" data-abrir-modal>Anúnciate</button>
			<a class="pn-btn pn-btn--linha" href="<?php echo esc_url( home_url( '/contacto/' ) ); ?>">Contacto</a>
		</div>
	</nav>
</div>

<main id="contenido">
