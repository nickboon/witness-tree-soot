<script>
    import ParticleModel from "./GraphView/ParticleModel.svelte";

	function toRadians(degrees) {
		return degrees * Math.PI / 180;
	}

	function getRandomBetween(min, max) {
		return Math.floor(Math.random() * (max - min + 1) + min);
	}

	function getRandomGrey(min = 0, max = 16) {
		const hexDigit = getRandomBetween(min, max).toString(16);
		return `#${hexDigit}${hexDigit}${hexDigit}`;
	}

	function getRandomParticle() {
		const h = getRandomBetween(0, maxR);
		const degrees = getRandomBetween(0,360);
		const radians = toRadians(degrees)
		return {
			x: Math.sin(radians) * h,
			y: getRandomBetween(minY, maxY),
			z: Math.cos(radians) * h,
			r: getRandomBetween(minParticleR, maxParticleR),
			fill: getRandomGrey(minGrey, maxGrey),
			stroke: '#000'
		}		
	}

	function calculateDistance(particleA, particleB) {
  		return Math.hypot(
			particleA.x - particleB.x,
			particleA.y - particleB.y,
			particleA.z - particleB.z);
	}

	function checkCollision(particleA) {
		return particles.some(particleB => {
			var d = calculateDistance(particleA, particleB)
			return d - particleA.r - particleB.r < 0;
		});
	}

	const maxR = 70;
	const maxY = 250;
	const minY = -250;
	const minParticleR = 5;
	const maxParticleR = 10;
	const seedCount = 50;
	const maxParticles = 800;
	const maxGrey = 16;
	const minGrey = 0;
	const opacity = 0.7;
	const particles =[];

	for(let i = 0; i < maxParticles; i++) {
		const particle = getRandomParticle();
		particle.id = i;		
		if(i < seedCount || checkCollision(particle))
			particles.push(particle);
	}

	console.log('particles:', particles.length, particles);
</script>


<main>
	<ParticleModel {particles} {opacity}/>
</main>


<style>
	main {
		text-align: center;
		max-width: 240px;
		margin: 0 auto;
		height: 100%;
	}

	@media (min-width: 640px) {
		main {
			max-width: 50%;
		}
	}
</style>
