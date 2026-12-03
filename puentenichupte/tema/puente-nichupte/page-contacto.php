<?php
/**
 * Página Contacto (slug: contacto).
 *
 * @package puente-nichupte
 */
get_header();
while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/page-hero', null, array(
		'lead' => has_excerpt() ? get_the_excerpt() : 'Publicidad, alianzas, prensa o dudas sobre el puente: escríbenos y te respondemos en menos de 24 horas hábiles.',
		'img'  => pn_photo( 'puente-nichupte-atardecer-arcos', '', true ),
	) );
	if ( trim( get_the_content() ) ) :
		?>
		<div class="pn-wrap"><div class="pn-conteudo pn-conteudo--unico" style="padding-bottom:0"><div class="pn-entry"><?php the_content(); ?></div></div></div>
		<?php
	endif;
endwhile;
get_template_part( 'template-parts/contact-section' );
get_footer();
