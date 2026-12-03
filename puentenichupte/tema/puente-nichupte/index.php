<?php
/**
 * Blog / listado de entradas (también respaldo general).
 *
 * @package puente-nichupte
 */
get_header();

if ( is_home() ) {
	$title = 'Noticias del Puente Nichupté';
	$lead  = 'Inauguración, apertura, transporte público, ciclovía, medio ambiente y todo lo que pasa en el puente que une a Cancún.';
} elseif ( is_search() ) {
	$title = 'Resultados para “' . esc_html( get_search_query() ) . '”';
	$lead  = '';
} else {
	$title = wp_strip_all_tags( get_the_archive_title() );
	$lead  = wp_strip_all_tags( get_the_archive_description() );
}
get_template_part( 'template-parts/page-hero', null, array( 'title' => $title, 'lead' => $lead, 'img' => pn_photo( 'puente-nichupte-laguna-turquesa-cancun', '', true ) ) );
?>
<div class="pn-secao pn-secao--arena" style="padding-top:70px">
	<div class="pn-wrap">
		<?php if ( have_posts() ) : ?>
			<div class="pn-posts">
				<?php
				$i = 0;
				while ( have_posts() ) :
					the_post();
					get_template_part( 'template-parts/post-card', null, array( 'feature' => ( 0 === $i && ! is_paged() && is_home() ), 'delay' => ( $i % 3 ) * 80 ) );
					$i++;
				endwhile;
				?>
			</div>
			<nav class="pn-pagination" aria-label="Paginación">
				<?php echo paginate_links( array( 'prev_text' => '←', 'next_text' => '→' ) ); // phpcs:ignore ?>
			</nav>
		<?php else : ?>
			<p class="pn-lead">No encontramos resultados. Prueba con otra búsqueda.</p>
			<?php get_search_form(); ?>
		<?php endif; ?>
	</div>
</div>
<?php
get_template_part( 'template-parts/contact-section' );
get_footer();
