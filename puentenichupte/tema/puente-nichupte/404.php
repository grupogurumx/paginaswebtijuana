<?php
/**
 * 404.
 *
 * @package puente-nichupte
 */
get_header();
?>
<section class="pn-404" data-fundo="arena">
	<div class="pn-wrap">
		<div class="pn-404__num" data-texto="h">404</div>
		<h1 class="pn-titulo-l">Este tramo del puente no existe</h1>
		<p class="pn-lead" style="margin:0 auto 30px">La página que buscas se movió o ya no está disponible.</p>
		<div style="max-width:480px;margin:0 auto 30px"><?php get_search_form(); ?></div>
		<a class="pn-btn" href="<?php echo esc_url( home_url( '/' ) ); ?>">Volver al inicio</a>
	</div>
</section>
<?php
get_footer();
