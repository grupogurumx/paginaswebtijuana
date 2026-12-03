<?php
/**
 * Página genérica.
 *
 * @package puente-nichupte
 */
get_header();
while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/page-hero', null, array(
		'lead' => has_excerpt() ? get_the_excerpt() : '',
		'img'  => pn_post_image( get_the_ID(), 'full' ),
	) );
	?>
	<div class="pn-wrap">
		<div class="pn-conteudo pn-conteudo--unico">
			<article <?php post_class( 'pn-entry' ); ?>>
				<?php the_content(); ?>
			</article>
		</div>
	</div>
	<?php
endwhile;
$slug = get_post_field( 'post_name' );
if ( ! in_array( $slug, array( 'contacto', 'aviso-de-privacidad' ), true ) ) {
	get_template_part( 'template-parts/contact-section', null, array( 'interest' => 'anunciate' === $slug ? 'publicidad' : '' ) );
}
get_footer();
