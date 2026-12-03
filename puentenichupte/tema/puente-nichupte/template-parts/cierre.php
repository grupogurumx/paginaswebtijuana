<?php
/**
 * 13 · Cierre: la invitación se recoge en un marco mientras sube el pie de página.
 *
 * @package puente-nichupte
 */
?>
<section class="pn-fecho" data-fecho data-fundo="escuro">
	<div class="pn-fecho__fixo">
		<div class="pn-fecho__foto" data-fecho-foto><?php echo pn_photo( 'puente-nichupte-atardecer-vertical' ); // phpcs:ignore ?></div>
		<div class="pn-fecho__txt" data-fecho-txt>
			<p class="pn-fecho__cursiva"><em class="pn-cursiva" data-texto="a"><?php echo esc_html( pn_txt( 'cierre_cursiva' ) ); ?></em></p>
			<h2 class="pn-titulo-xl" data-texto="h"><?php echo esc_html( pn_txt( 'cierre_titulo' ) ); ?></h2>
			<p data-texto="p"><?php echo esc_html( pn_txt( 'cierre_texto' ) ); ?></p>
			<button type="button" class="pn-redondo pn-redondo--claro" data-abrir-modal data-magnetico data-texto="ctn">
				<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" pathLength="1"/></svg>
				<span>Quiero anunciarme</span>
			</button>
		</div>
	</div>
</section>
