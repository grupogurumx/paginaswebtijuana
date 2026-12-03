<?php
/**
 * Formulario de búsqueda.
 *
 * @package puente-nichupte
 */
$pn_sid = 'pn-s-' . wp_unique_id();
?>
<form role="search" method="get" class="pn-search" action="<?php echo esc_url( home_url( '/' ) ); ?>">
	<label class="screen-reader-text" for="<?php echo esc_attr( $pn_sid ); ?>">Buscar</label>
	<input type="search" id="<?php echo esc_attr( $pn_sid ); ?>" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="Buscar en el sitio…">
	<button type="submit">Buscar</button>
</form>
