<script>
	import Animation from './Animation.svelte';
	import Rotation from './rotation';
	import CircleSvg from './CircleSvg.svelte';
	import CircleSprite from './circleSprite';

	export let particles = [];
	export let interval = 41.6666666667 * 3;
	export let opacity = 0.2;
	export let rotationIncrements = 0;

	const particleClassName = 'particle';
	const rotateAbout = new Rotation();

	function transformAll(sprites) {
		sprites.forEach((sprite) => {
			sprite.addTransformation(() => rotateAbout.y(sprite, rotationIncrements));
		});
	}

	function toCircleSprite(particle, opacity) {
		const sprite = new CircleSprite(
			particle.x, 
			particle.y, 
			particle.z, 
			particle.r,
			opacity);
		sprite.id = particle.id;
		sprite.class = particleClassName;
		sprite.type = CircleSvg;
		sprite.opacity = opacity;
		sprite.fill = particle.fill;
		sprite.stroke = particle.stroke;

		return sprite;
	}

	function buildSprites(particles, opacity) {
		const circleSprites = particles.map(particle => toCircleSprite(particle, opacity))
		transformAll(circleSprites);

		return circleSprites;
	}

	$: sprites = buildSprites(particles, opacity);
</script>

<section>
	<Animation {sprites} {interval} />
</section>

<style>
	section {
		align-items: center;
		background-color: white;
		display: flex;
		height: 100%;
		justify-content: center;
	}

</style>
