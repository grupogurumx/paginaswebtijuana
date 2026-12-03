<?php
/**
 * Barra lateral del blog.
 *
 * @package puente-nichupte
 */
?>
<aside class="pn-lateral" aria-label="Barra lateral">
	<div class="pn-widget"><h3 class="pn-rotulo">Buscar</h3><?php get_search_form(); ?></div>
	<div class="pn-widget pn-widget--cta">
		<?php echo pn_simbolo(); // phpcs:ignore ?>
		<h3>¿Tienes un negocio en Cancún?</h3>
		<p>Anúnciate frente a la audiencia que consulta el puente todos los días.</p>
		<button type="button" class="pn-btn pn-btn--claro" data-abrir-modal>Ver opciones</button>
	</div>
	<div class="pn-widget">
		<h3 class="pn-rotulo">Guías rápidas</h3>
		<ul>
			<li><a href="<?php echo esc_url( home_url( '/como-usar-el-puente/' ) ); ?>">Horarios y carril reversible</a></li>
			<li><a href="<?php echo esc_url( home_url( '/preguntas-frecuentes/' ) ); ?>">Preguntas frecuentes</a></li>
			<li><a href="<?php echo esc_url( home_url( '/el-puente/' ) ); ?>">Ficha técnica</a></li>
			<li><a href="<?php echo esc_url( home_url( '/galeria/' ) ); ?>">Galería de fotos</a></li>
		</ul>
	</div>
	<div class="pn-widget">
		<h3 class="pn-rotulo">Categorías</h3>
		<ul><?php wp_list_categories( array( 'title_li' => '', 'show_count' => true ) ); ?></ul>
	</div>
</aside>
