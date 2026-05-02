<script>
    import ParticleModel from './GraphView/ParticleModel.svelte';
	import UI from './ui'

	let id = 0;

	function toColour(integer) {
		const colours = [
			'orange',
			'gold',
			'yellow',
			'green',
			'teal',
			'blue',
			'purple',
			'violet',
			'brown',
			'black'	
		];

		return colours[integer % 10];	
	
	}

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

function toScreenY(y) {
	return y + document.documentElement.clientHeight / 2
}

	function checkCollision(secondParticle, waveIndex) {		
		
		return waves[waveIndex].some(firstParticle => {
			const d = calculateDistance(secondParticle, firstParticle)
			const inBounds = d - secondParticle.r - firstParticle.r < 0;
			if(! inBounds) 
				return false;

			const firstParticleScreenY = toScreenY(firstParticle.y)
			const secondParticleScreenY = toScreenY(secondParticle.y)
			return secondParticleScreenY - secondParticle.r > firstParticleScreenY + firstParticle.r * stickArea
		});
	}

	function downloadSVGasTextFile() {
		const base64doc = btoa(unescape(encodeURIComponent(document.querySelector('svg').outerHTML)));
		const a = document.createElement('a');
		const e = new MouseEvent('click');

		a.download = `${document.getElementsByTagName("title")[0].innerHTML.replace(/\s/g, "_")}_${new Date()}.svg`;
		a.href = 'data:text/html;base64,' + base64doc;
		a.dispatchEvent(e);
	}

	function addSeeds() {
		const seeds = [];
		for(let i = 0; i < seedCount; i++) {
			const particle = getRandomParticle();
			if(coloured)
				particle.fill = 'red'
			particle.id = id++;		
				seeds.push(particle);
		}
		waves[0] = seeds;
	}

	function addParticleWave(waveIndex) {
		const wave = [];
		for(let i = 0; i < waveParticlesCount; i++) {
			const particle = getRandomParticle();
			particle.id = id++;
			if(coloured)
				particle.fill = toColour(waveIndex);
			if(checkCollision(particle, waveIndex -1))
				wave.push(particle);
		}
		waves.push(wave)
	}

	const coloured = true;
	const maxR = 200;
	const maxY = 250;
	const minY = -250;
	const minParticleR = 3;
	const maxParticleR = 8;
	const stickArea = 0.5
	const seedCount = 20;
	const waveParticlesCount =20000;
	const wavesCount = 50;
	const maxGrey = 16;
	const minGrey = 0;
	const opacity = 0.7;
	const waves = [];

	addSeeds();

	for(let i = 1; i <= wavesCount; i++) {
		addParticleWave(i);
	}

	const particles = waves.flat();
	console.log('particles:', particles.length, particles);
	


	let rotationIncrements = 0;
	UI.setKeyDownListener(39, () => rotationIncrements = 5); // right arrow
	UI.setKeyDownListener(68, downloadSVGasTextFile); // d
	UI.setAllKeysUpListener(() => rotationIncrements = 0);
</script>


<main>
	<ParticleModel {particles} {opacity} {rotationIncrements}/>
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
