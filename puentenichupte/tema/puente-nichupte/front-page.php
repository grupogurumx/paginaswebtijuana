<?php
/**
 * Portada: Puente Nichupté con movimiento de revista.
 *
 * Entradas de texto (data-texto): h = título letra por letra de perfil,
 * a = cursiva acostada desde la derecha, p = líneas desde la máscara,
 * ctn = bloque subiendo, linha = línea bajando, slide = foto por la diagonal.
 *
 * @package puente-nichupte
 */
get_header();
$blog_url = get_option( 'page_for_posts' ) ? get_permalink( get_option( 'page_for_posts' ) ) : home_url( '/noticias/' );
$guia     = home_url( '/como-usar-el-puente/' );
?>

<!-- 03 · Hero -->
<section class="pn-hero" data-hero data-fundo="claro" aria-label="Puente Nichupté">
	<div class="pn-hero__fixo">
		<div class="pn-hero__texto" data-hero-texto>
			<h1 class="pn-hero__titulo">
				<span class="pn-hero__nome" data-texto="h"><?php echo esc_html( pn_txt( 'hero_titulo' ) ); ?></span>
				<span class="pn-hero__cursiva" data-texto="a"><?php echo esc_html( pn_txt( 'hero_cursiva' ) ); ?></span>
				<span class="screen-reader-text"> Cancún con su futuro</span>
			</h1>
		</div>

		<div class="pn-hero__foto" data-hero-foto>
			<div class="pn-hero__img pn-hero__img--dia" data-hero-dia>
				<img src="<?php echo esc_url( pn_hero_img( 'dia' ) ); ?>" alt="Puente Nichupté cruzando la laguna de Cancún con el manglar a un costado y cielo despejado" width="800" height="720" fetchpriority="high" decoding="async">
			</div>
			<?php if ( pn_has_night() ) : ?>
				<div class="pn-hero__img pn-hero__img--noite" data-hero-noite aria-hidden="true">
					<img src="<?php echo esc_url( pn_hero_img( 'noche' ) ); ?>" alt="" width="800" height="720" loading="lazy" decoding="async">
				</div>
			<?php endif; ?>
			<?php
			$pins = array(
				array( 22, 70, '11.2 km', 'De ellos, 8.8 km corren sobre la Laguna Nichupté.' ),
				array( 58, 58, 'Carril reversible', 'Hacia la Zona Hotelera de 4:30 a 16:00 h; hacia el centro desde las 16:30.' ),
				array( 74, 84, 'Ciclovía', 'Bidireccional y separada del tráfico, a máximo 25 km/h.' ),
			);
			foreach ( $pins as $n => $p ) :
				?>
				<button type="button" class="pn-pin" style="--x:<?php echo (int) $p[0]; ?>%;--y:<?php echo (int) $p[1]; ?>%" data-pin aria-describedby="pn-pin-<?php echo (int) $n; ?>">
					<span class="pn-pin__ponto" aria-hidden="true"></span>
					<span class="pn-pin__card" id="pn-pin-<?php echo (int) $n; ?>" role="tooltip"><b><?php echo esc_html( $p[2] ); ?></b><?php echo esc_html( $p[3] ); ?></span>
				</button>
			<?php endforeach; ?>
		</div>

		<div class="pn-hero__ui" data-hero-ui>
		<div class="pn-hero__rodape">
			<span class="pn-hero__lado" data-texto="ctn"><?php echo pn_simbolo(); // phpcs:ignore ?><?php echo esc_html( pn_txt( 'hero_izq' ) ); ?></span>
			<?php if ( pn_has_night() ) : ?>
				<div class="pn-abas" role="tablist" aria-label="Ver el puente" data-abas-hero data-texto="ctn">
					<button type="button" role="tab" aria-selected="true" data-aba="dia">de día</button>
					<button type="button" role="tab" aria-selected="false" data-aba="noite">de noche</button>
					<span class="pn-abas__linha" data-abas-linha aria-hidden="true"></span>
				</div>
			<?php endif; ?>
			<span class="pn-hero__lado pn-hero__lado--dir" data-texto="ctn"><?php echo esc_html( pn_txt( 'hero_der' ) ); ?><?php echo pn_simbolo(); // phpcs:ignore ?></span>
		</div>

		<a class="pn-redondo" href="<?php echo esc_url( $guia ); ?>" data-magnetico data-texto="ctn">
			<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" pathLength="1"/></svg>
			<span><?php echo esc_html( pn_txt( 'hero_boton' ) ); ?></span>
		</a>
		<div class="pn-hero__lead" data-hero-lead>
			<p data-texto="p"><?php echo esc_html( pn_txt( 'hero_lead' ) ); ?></p>
		</div>
		<span class="pn-desliza" aria-hidden="true">Desliza <svg viewBox="0 0 12 20"><path d="M6 1v17M1 13l5 5 5-5"/></svg></span>
		</div>
	</div>
</section>

<!-- 04 · Tres razones: el semicírculo sube con el título corriendo por el borde -->
<section class="pn-razoes" id="razones" data-razoes data-fundo="arena">
	<div class="pn-razoes__arco" aria-hidden="true">
		<svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax meet">
			<path class="pn-razoes__forma" d="M0 501 A500 500 0 0 1 1000 501 Z"/>
			<path id="pn-arco" d="M90 500 A410 410 0 0 1 910 500" fill="none"/>
			<text text-anchor="middle"><textPath href="#pn-arco" startOffset="50%" data-razoes-texto><?php echo esc_html( pn_txt( 'razones_titulo' ) ); ?></textPath></text>
		</svg>
	</div>
	<h2 class="screen-reader-text"><?php echo esc_html( pn_txt( 'razones_titulo' ) ); ?></h2>
	<div class="pn-wrap">
		<?php
		$razones = array(
			array( 'puente-nichupte-laguna-turquesa-cancun', '01', 'Diez minutos', 'Del Distribuidor Vial Kabah al km 13 del Bulevar Kukulcán en unos 10 minutos a 60 km/h. Antes, el mismo trayecto en hora pico podía llevar hasta 55.' ),
			array( 'puente-nichupte-zona-hotelera-panoramica', '02', 'Gratis, sin peaje', 'No hay casetas ni cobro. El puente es para todos los cancunenses y para quienes visitan la ciudad, en auto, en bicicleta o en transporte público.' ),
			array( 'puente-nichupte-manglar-vista-aerea', '03', 'Hecho con el manglar', 'Se construyó desde arriba, con tecnología top down, y acompaña la restauración de 306 hectáreas de manglar en el sistema lagunar.' ),
		);
		?>
		<div class="pn-slider" data-slider data-auto="6500" aria-roledescription="carrusel" aria-label="Tres razones">
			<div class="pn-slider__fotos">
				<?php foreach ( $razones as $n => $r ) : ?>
					<div class="pn-slider__foto<?php echo 0 === $n ? ' is-ativo' : ''; ?>" data-slide-foto><?php echo pn_photo( $r[0], '', false, '(max-width:760px) 100vw, 50vw' ); // phpcs:ignore ?></div>
				<?php endforeach; ?>
			</div>
			<div class="pn-slider__textos" aria-live="polite">
				<?php foreach ( $razones as $n => $r ) : ?>
					<div class="pn-slider__item<?php echo 0 === $n ? ' is-ativo' : ''; ?>" data-slide-texto <?php echo 0 === $n ? '' : 'hidden'; ?>>
						<span class="pn-rotulo"><?php echo esc_html( $r[1] ); ?> / 03</span>
						<h3 class="pn-titulo-m"><?php echo esc_html( $r[2] ); ?></h3>
						<p><?php echo esc_html( $r[3] ); ?></p>
					</div>
				<?php endforeach; ?>
				<div class="pn-slider__ctrl">
					<button type="button" class="pn-seta" data-slide-prev aria-label="Anterior"><?php echo pn_icon( 'left' ); // phpcs:ignore ?></button>
					<span class="pn-slider__progresso"><i data-slide-barra></i></span>
					<button type="button" class="pn-seta" data-slide-next aria-label="Siguiente"><?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></button>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- 05 · Cita -->
<section class="pn-citacao" data-fundo="escuro" data-encaixe>
	<div class="pn-citacao__foto" data-paralaxe><?php echo pn_photo( 'puente-nichupte-atardecer-arcos' ); // phpcs:ignore ?></div>
	<figure class="pn-citacao__txt">
		<blockquote><p class="pn-titulo-l" data-texto="h">Construido desde arriba,</p><p class="pn-titulo-l" data-texto="h">sin abrir caminos <em class="pn-cursiva" data-texto="a">en el manglar</em></p></blockquote>
		<figcaption data-texto="ctn">Sistema top down · primera vez en México</figcaption>
	</figure>
</section>

<!-- 06 · Riel lateral: el concepto, entre laguna y manglar, el mapa -->
<section class="pn-trilho" id="el-puente" data-trilho data-fundo="claro">
	<div class="pn-trilho__faixa" data-trilho-faixa>
		<div class="pn-trilho__painel pn-trilho__painel--conceito">
			<div class="pn-trilho__conceito-foto" data-trilho-conceito><?php echo pn_photo( 'puente-nichupte-construccion-laguna', '', false, '(max-width:760px) 100vw, 45vw' ); // phpcs:ignore ?></div>
			<div class="pn-trilho__conceito-txt">
				<span class="pn-rotulo" data-texto="ctn">El Puente Nichupté</span>
				<h2 class="pn-titulo-l" data-texto="h">Una segunda ruta</h2>
				<p data-texto="p">Desde el 6 de mayo de 2026, el Puente Vehicular Nichupté ofrece una conexión directa entre el centro de Cancún y la Zona Hotelera. Tres carriles, uno de ellos reversible, ciclovía protegida, videovigilancia e iluminación en todo el trayecto.</p>
				<a class="pn-link" href="<?php echo esc_url( home_url( '/el-puente/' ) ); ?>"><span class="pn-rola" data-rola>Ficha técnica</span> <?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></a>
			</div>
		</div>
		<div class="pn-trilho__painel pn-trilho__painel--entre" aria-label="Entre laguna y manglar">
			<p class="pn-trilho__linha" data-trilho-linha="1">Entre</p>
			<p class="pn-trilho__linha" data-trilho-linha="-1"><em class="pn-cursiva">laguna</em> y</p>
			<p class="pn-trilho__linha" data-trilho-linha="1">manglar</p>
		</div>
		<div class="pn-trilho__painel pn-trilho__painel--mapa">
			<div class="pn-mapa" data-mapa>
				<span class="pn-rotulo">El trayecto</span>
				<div class="pn-mapa__arrasta" data-mapa-arrasta>
					<svg class="pn-mapa__svg" viewBox="0 0 900 360" aria-labelledby="pn-mapa-t" role="img">
						<title id="pn-mapa-t">Trazo del Puente Nichupté del Distribuidor Vial Kabah al km 13 del Bulevar Kukulcán</title>
						<path class="pn-mapa__agua" d="M60 120 C 200 40, 420 60, 560 110 S 820 210, 860 300 L 860 360 L 40 360 Z"/>
						<path class="pn-mapa__costa" d="M40 300 C 160 250, 300 300, 420 260 S 700 160, 880 120"/>
						<path class="pn-mapa__rota" data-mapa-rota d="M70 300 C 170 290, 260 250, 360 230 S 560 200, 650 170 S 790 110, 840 70"/>
						<?php
						$pts = array(
							array( 70, 300, 'Distribuidor Vial Kabah', 'inicio' ),
							array( 300, 240, 'Laguna Nichupté', '8.8 km sobre el agua' ),
							array( 600, 185, 'Arco de navegación', 'paso de lanchas' ),
							array( 840, 70, 'Bulevar Kukulcán km 13', '11.2 km' ),
						);
						foreach ( $pts as $n => $p ) :
							?>
							<g class="pn-mapa__ponto" data-mapa-ponto style="--i:<?php echo (int) $n; ?>">
								<circle cx="<?php echo (int) $p[0]; ?>" cy="<?php echo (int) $p[1]; ?>" r="6"/>
								<text x="<?php echo (int) $p[0]; ?>" y="<?php echo (int) $p[1] - 18; ?>" text-anchor="<?php echo 0 === $n ? 'start' : ( 3 === $n ? 'end' : 'middle' ); ?>"><tspan class="pn-mapa__nome"><?php echo esc_html( $p[2] ); ?></tspan><tspan class="pn-mapa__dist" x="<?php echo (int) $p[0]; ?>" dy="-18"><?php echo esc_html( $p[3] ); ?></tspan></text>
							</g>
						<?php endforeach; ?>
					</svg>
				</div>
				<p class="pn-mapa__dica">Arrastra para ver más →</p>
				<ul class="pn-mapa__dados">
					<li><b>11.2 km</b>de longitud total</li>
					<li><b>8.8 km</b>sobre la laguna</li>
					<li><b>~10 min</b>a 60 km/h</li>
					<li><b>2º</b>puente sobre agua más largo de América Latina</li>
				</ul>
			</div>
		</div>
	</div>
</section>

<!-- 07 · Laguna (aérea con nubes) -->
<section class="pn-local" data-local data-fundo="escuro">
	<div class="pn-local__foto" data-local-foto><?php echo pn_photo( 'puente-nichupte-zona-hotelera-panoramica' ); // phpcs:ignore ?></div>
	<div class="pn-local__nuvens" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
	<div class="pn-local__txt">
		<span class="pn-rotulo" data-texto="ctn">Laguna Nichupté · Cancún</span>
		<h2 class="pn-titulo-xl" data-texto="h">De la ciudad</h2>
		<h2 class="pn-titulo-xl" aria-hidden="true"><em class="pn-cursiva" data-texto="a">al Caribe</em></h2>
	</div>
</section>

<!-- 08 · Formas de cruzar -->
<section class="pn-tipos" id="como-usarlo" data-fundo="claro" data-encaixe>
	<div class="pn-wrap">
		<header class="pn-cabeca">
			<span class="pn-rotulo" data-texto="ctn">Guía rápida 2026</span>
			<h2 class="pn-titulo-l" data-texto="h">Tres formas de cruzar</h2>
		</header>
		<?php
		$tipos = array(
			array( 'puente-nichupte-curva-sobre-la-laguna', 'En auto', array( '60 km/h' => 'velocidad máxima', '4:30–1:00' => 'horario', '3' => 'carriles' ), 'Un carril por sentido y uno central reversible. Prohibido detenerse a tomar fotos; las motocicletas solo si son de más de 600 cc.', home_url( '/como-usar-el-puente/' ), 'Guía para cruzar' ),
			array( 'puente-nichupte-arco-manglar-vertical', 'En bicicleta', array( '25 km/h' => 'velocidad máxima', '2' => 'sentidos', '40 km/h' => 'viento máx.' ), 'Ciclovía bidireccional protegida del tráfico para bicicletas y vehículos de asistencia eléctrica. Se cierra si el viento supera 40 km/h.', home_url( '/ciclovia-puente-nichupte-guia-ciclistas/' ), 'Guía ciclista' ),
			array( 'puente-nichupte-desde-zona-hotelera', 'En transporte público', array( 'Ruta 27' => 'MOBI', 'VM3' => 'Villas del Mar 3', '12 min' => 'frecuencia VM3' ), 'La Ruta 27 de MOBI va de Cielo Nuevo a la Zona Hotelera; la ruta Villas del Mar 3 conecta la avenida Kabah con Punta Nizuc.', home_url( '/ruta-27-mobi-puente-nichupte/' ), 'Rutas y horarios' ),
		);
		?>
		<div class="pn-tipos__slider" data-slider aria-roledescription="carrusel" aria-label="Formas de cruzar">
			<?php foreach ( $tipos as $n => $t ) : ?>
				<article class="pn-tipo<?php echo 0 === $n ? ' is-ativo' : ''; ?>" data-slide-texto <?php echo 0 === $n ? '' : 'hidden'; ?>>
					<div class="pn-tipo__foto" data-slide-foto><?php echo pn_photo( $t[0], '', false, '(max-width:760px) 100vw, 50vw' ); // phpcs:ignore ?></div>
					<div class="pn-tipo__txt">
						<span class="pn-rotulo"><?php echo esc_html( str_pad( $n + 1, 2, '0', STR_PAD_LEFT ) ); ?> / 03</span>
						<h3 class="pn-titulo-m"><?php echo esc_html( $t[1] ); ?></h3>
						<dl class="pn-tipo__dados">
							<?php foreach ( $t[2] as $k => $v ) : ?>
								<div><dt><?php echo esc_html( $k ); ?></dt><dd><?php echo esc_html( $v ); ?></dd></div>
							<?php endforeach; ?>
						</dl>
						<p><?php echo esc_html( $t[3] ); ?></p>
						<a class="pn-btn" href="<?php echo esc_url( $t[4] ); ?>"><?php echo esc_html( $t[5] ); ?></a>
					</div>
				</article>
			<?php endforeach; ?>
			<div class="pn-slider__ctrl">
				<button type="button" class="pn-seta" data-slide-prev aria-label="Anterior"><?php echo pn_icon( 'left' ); // phpcs:ignore ?></button>
				<span class="pn-slider__contador"><b data-slide-num>01</b> / 03</span>
				<button type="button" class="pn-seta" data-slide-next aria-label="Siguiente"><?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></button>
			</div>
		</div>
		<p class="pn-tipos__bloco" data-texto="p">Gratis, sin peaje y abierto de 4:30 a 1:00 h todos los días. Vehículos de emergencia, las 24 horas. Verifica siempre los avisos oficiales ante cierres por clima o mantenimiento.</p>
	</div>
</section>

<!-- 09 · Antes de cruzar: pestañas ancladas -->
<section class="pn-comodidades" data-comodidades data-fundo="escuro">
	<div class="pn-comodidades__fixo">
		<?php
		$abas = array(
			array( 'Horario', 'puente-nichupte-atardecer-vertical', 'Abierto de 4:30 a 1:00 h', 'Todos los días. Los vehículos de emergencia pueden circular las 24 horas. Ante clima severo o mantenimiento, el puente puede cerrar temporalmente.' ),
			array( 'Carril reversible', 'puente-nichupte-atardecer-arcos', 'Sigue los pórticos', 'De 4:30 a 16:00 h hacia la Zona Hotelera; de 16:00 a 16:30 se verifica que esté libre; desde las 16:30 hacia el centro. Palomita verde: abierto. X roja: cerrado.' ),
			array( 'Velocidad', 'puente-nichupte-laguna-turquesa-cancun', 'Máximo 60 km/h', 'El cruce completo toma de 9 a 10 minutos. Hay videovigilancia en todo el trayecto y está prohibido detenerse.' ),
			array( 'No permitidos', 'puente-nichupte-construccion-laguna', 'Quién no puede cruzar', 'Vehículos de carga pesada, peatones, scooters, patines, patinetas y motocicletas de 600 cc o menos.' ),
			array( 'Ciclovía', 'puente-nichupte-arco-manglar-vertical', 'La laguna en bicicleta', 'Bidireccional y separada del tráfico, a máximo 25 km/h. Se cierra con viento mayor a 40 km/h.' ),
		);
		?>
		<div class="pn-comodidades__fotos" data-com-fotos>
			<?php foreach ( $abas as $n => $a ) : ?>
				<div class="pn-comodidades__foto<?php echo 0 === $n ? ' is-ativo' : ''; ?>" data-com-foto><?php echo pn_photo( $a[1], '', false, '(max-width:760px) 100vw, 60vw' ); // phpcs:ignore ?></div>
			<?php endforeach; ?>
		</div>
		<div class="pn-comodidades__conteudo" data-com-conteudo>
			<span class="pn-rotulo" data-texto="ctn">Antes de cruzar</span>
			<div class="pn-comodidades__abas" role="tablist" aria-label="Reglas del puente">
				<?php foreach ( $abas as $n => $a ) : ?>
					<button type="button" role="tab" id="pn-com-tab-<?php echo (int) $n; ?>" aria-controls="pn-com-<?php echo (int) $n; ?>" aria-selected="<?php echo 0 === $n ? 'true' : 'false'; ?>" tabindex="<?php echo 0 === $n ? '0' : '-1'; ?>" data-com-aba><span class="pn-rola" data-rola><?php echo esc_html( $a[0] ); ?></span></button>
				<?php endforeach; ?>
			</div>
			<?php foreach ( $abas as $n => $a ) : ?>
				<div class="pn-comodidades__painel" role="tabpanel" id="pn-com-<?php echo (int) $n; ?>" aria-labelledby="pn-com-tab-<?php echo (int) $n; ?>" data-com-painel <?php echo 0 === $n ? '' : 'hidden'; ?>>
					<h3 class="pn-titulo-m"><?php echo esc_html( $a[2] ); ?></h3>
					<p><?php echo esc_html( $a[3] ); ?></p>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<!-- 10 · Noticias (sección en arco) -->
<section class="pn-interiores" id="noticias" data-fundo="arena">
	<div class="pn-wrap">
		<header class="pn-interiores__cabeca">
			<span class="pn-rotulo" data-texto="ctn">Noticias y guías</span>
			<h2 class="pn-titulo-xl"><span data-texto="h">Lo último</span> <em class="pn-cursiva" data-texto="a">del puente</em></h2>
		</header>
		<div class="pn-galeria" data-galeria>
			<div class="pn-galeria__trilho" data-galeria-trilho>
				<?php
				$q = new WP_Query( array( 'posts_per_page' => 8, 'ignore_sticky_posts' => true ) );
				$i = 0;
				while ( $q->have_posts() ) :
					$q->the_post();
					get_template_part( 'template-parts/post-card', null, array( 'delay' => 0 ) );
					$i++;
				endwhile;
				wp_reset_postdata();
				?>
			</div>
			<div class="pn-slider__ctrl">
				<button type="button" class="pn-seta" data-galeria-prev aria-label="Anteriores"><?php echo pn_icon( 'left' ); // phpcs:ignore ?></button>
				<a class="pn-link" href="<?php echo esc_url( $blog_url ); ?>"><span class="pn-rola" data-rola>Todas las noticias</span> <?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></a>
				<button type="button" class="pn-seta" data-galeria-next aria-label="Siguientes"><?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></button>
			</div>
		</div>
	</div>
</section>

<!-- 11 · Ingeniería: dos ventanas que se funden -->
<section class="pn-arquitetura" data-arquitetura data-fundo="claro">
	<div class="pn-arquitetura__fixo">
		<div class="pn-arquitetura__folhas" aria-hidden="true">
			<?php for ( $f = 1; $f <= 4; $f++ ) : ?>
				<svg class="pn-folha pn-folha--<?php echo (int) $f; ?>" viewBox="0 0 100 160" data-folha><path d="M50 158C20 120 6 80 18 40 28 12 50 2 50 2s22 10 32 38c12 40-2 80-32 118z"/><path d="M50 150V14" fill="none"/></svg>
			<?php endfor; ?>
		</div>
		<div class="pn-arquitetura__janela pn-arquitetura__janela--a" data-janela="a"><?php echo pn_photo( 'puente-nichupte-manglar-vista-aerea', '', false, '60vw' ); // phpcs:ignore ?></div>
		<div class="pn-arquitetura__janela pn-arquitetura__janela--b" data-janela="b"><?php echo pn_photo( 'puente-nichupte-manglar-vista-aerea', '', false, '60vw' ); // phpcs:ignore ?></div>
		<div class="pn-arquitetura__palco" data-arq-palco>
			<div class="pn-arquitetura__foto" data-arq-foto><?php echo pn_photo( 'puente-nichupte-manglar-vista-aerea' ); // phpcs:ignore ?></div>
		</div>
		<div class="pn-arquitetura__txt" data-arq-txt>
			<h2 class="pn-arquitetura__titulo" data-arq-titulo>Ingeniería</h2>
			<p class="pn-arquitetura__frase" data-arq-frase>El segundo puente sobre agua más largo de América Latina, levantado sobre la laguna sin abrir caminos en el manglar.</p>
			<p class="pn-arquitetura__autor" data-arq-frase>Obra federal · SICT · 2022–2026</p>
			<a class="pn-btn pn-btn--claro" href="<?php echo esc_url( home_url( '/puente-nichupte-segundo-mas-largo-america-latina/' ) ); ?>" data-arq-frase>Cómo se compara</a>
		</div>
	</div>
</section>

<!-- 12 · Preguntas frecuentes (acordeón) -->
<section class="pn-sanfona" id="preguntas" data-fundo="claro" data-encaixe>
	<div class="pn-wrap pn-sanfona__grade">
		<header>
			<span class="pn-rotulo" data-texto="ctn">Preguntas frecuentes</span>
			<h2 class="pn-titulo-l" data-texto="h">Antes de que preguntes</h2>
			<a class="pn-link" href="<?php echo esc_url( home_url( '/preguntas-frecuentes/' ) ); ?>" data-texto="ctn"><span class="pn-rola" data-rola>Todas las preguntas</span> <?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></a>
		</header>
		<div class="pn-acordeao" data-acordeao>
			<?php foreach ( pn_faqs() as $n => $f ) : ?>
				<div class="pn-acordeao__item<?php echo 0 === $n ? ' is-aberto' : ''; ?>" data-texto="linha">
					<h3><button type="button" aria-expanded="<?php echo 0 === $n ? 'true' : 'false'; ?>" aria-controls="pn-faq-<?php echo (int) $n; ?>" id="pn-faq-b-<?php echo (int) $n; ?>" data-acordeao-botao><span><?php echo esc_html( $f[0] ); ?></span><i class="pn-mais" aria-hidden="true"></i></button></h3>
					<div class="pn-acordeao__corpo" id="pn-faq-<?php echo (int) $n; ?>" role="region" aria-labelledby="pn-faq-b-<?php echo (int) $n; ?>" <?php echo 0 === $n ? '' : 'hidden'; ?>><p><?php echo esc_html( $f[1] ); ?></p></div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<?php
get_template_part( 'template-parts/contact-section' );
get_template_part( 'template-parts/cierre' );
get_footer();
