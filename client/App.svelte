<script>
    import ParticleModel from './GraphView/ParticleModel.svelte';
	import UI from './ui';
	import Button from './GraphView/Button.svelte';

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

	function getRandomBoolean(probabilityOfTrue = 0.5) {
		return Math.random() < probabilityOfTrue;
	}

	function initializeGreys() {
		for (let i = 1; i <= greyMax; i++)
		for (let j = 0; j < Math.pow(i,3); j++) {
			const hexDigit = i.toString(16);
			const hexValue =  `#${hexDigit}${hexDigit}${hexDigit}`;
			greyPool.push(hexValue);
		}
	}
	
	function getRandomWeightedGrey() {

		const greyIndex = getRandomBetween(0, greyPool.length -1);
		return greyPool[greyIndex];			
	}

	function getGreyParticle(x=0, y=0, z=0, r=5) {
		return {
			x,
			y,
			z,
			r,
			fill: getRandomWeightedGrey(),
			stroke: '#000'
		}
	}

	function getRandomParticle() {
		const h = getRandomBetween(0, maxR);
		const degrees = getRandomBetween(0,360);
		const radians = toRadians(degrees)
		return getGreyParticle(
			Math.sin(radians) * h,
			Math.cos(radians) * h,
			getRandomBetween(minY, maxY),
			getRandomBetween(minParticleR, maxParticleR)
		);
	}

	function getNextParticleDistance(r1, r2) {
		return getRandomBetween(0, r1 + r2) * (getRandomBoolean() ? 1 : -1);
	}

	function getNextParticle(thisParticle){
		var r = getRandomBetween(minParticleR, maxParticleR);
		return getGreyParticle(
			thisParticle.x + getNextParticleDistance(thisParticle.r, r),
			thisParticle.y + getNextParticleDistance(thisParticle.r, r),
			thisParticle.z + getNextParticleDistance(thisParticle.r, r),
			r
		);
	}

	function calculateDistance(particleA, particleB) {
  		return Math.hypot(
			particleA.x - particleB.x,
			particleA.y - particleB.y,
			particleA.z - particleB.z);
	}

	function checkCollision(secondParticle, waveIndex) {				
		return waves[waveIndex].some(firstParticle => {
			const d = calculateDistance(secondParticle, firstParticle)
			const inBounds = d - secondParticle.r - firstParticle.r < 0;
			return inBounds;
		});
	}

	function downloadSvgAsTextFile() {
		const base64doc = btoa(unescape(encodeURIComponent(document.querySelector('svg').outerHTML)));
		const a = document.createElement('a');
		const e = new MouseEvent('click');

		a.download = `${document.getElementsByTagName("title")[0].innerHTML.replace(/\s/g, "_")}_${new Date()}.svg`;
		a.href = 'data:text/html;base64,' + base64doc;
		a.dispatchEvent(e);
	}

	function addSeeds(seedCount) {
		const seeds = [];
		if (seedCount > 0) {
			const intialParticle = getRandomParticle();
			if(coloured)
				intialParticle.fill = 'red'

			intialParticle.id = id++;		
			seeds.push(intialParticle);
		}
		else
			throw 'We need at least one seed for this to work';

		let particle = {};
		for(let i = 1; i < seedCount; i++) {
			particle = getNextParticle(seeds[i - 1]);
			if(coloured)
				particle.fill = 'red';

			particle.id = id++;		
				seeds.push(particle);
		}
		waves.push(seeds);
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

	function toggleRotation() {
		if(rotationIncrements == maxRotationIncrements) 
			rotationIncrements = minRotationIncrements;
		else
			rotationIncrements = maxRotationIncrements;
	}

	function run() {
		waves.length = 0;

		let seedWavesCount = getRandomBetween(minSeedWaves, maxSeedWaves);
		for (let index = 0; index < seedWavesCount; index++)			
			addSeeds(getRandomBetween(minSeedChainLength, maxSeedChainLength));

		for(let i = 1; i <= wavesCount; i++)
			addParticleWave(i);

		particles = waves.flat();
		console.log('particles:', particles.length, particles);
	}

	// Constants
	const minRotationIncrements = 0;
	const maxRotationIncrements = 5;
	const greyPool = []
	const waves = [];
	const greyMax = 16;
	
	// Variables
	let opacity = 0.5;
	let coloured = false;
	let maxR = 200;
	let maxY = 150;
	let minY = -150;
	let minParticleR = 4;
	let maxParticleR = 6;
	let minSeedWaves = 10;
	let maxSeedWaves = 20;
	let minSeedChainLength = 5;
	let maxSeedChainLength = 30;
	let wavesCount = 3;
	let waveParticlesCount = 3000;

	let particles = [];
	let rotationIncrements =  maxRotationIncrements;

	// Setup
	initializeGreys();
	run();

	//UI
	UI.setKeyDownListener(39, () => rotationIncrements = maxRotationIncrements); // right arrow
	UI.setKeyDownListener(68, downloadSvgAsTextFile); // d
	UI.setAllKeysUpListener(() => rotationIncrements = minRotationIncrements);
</script>

<main>
	<div id='controls'>
		<div class='label'>
			<Button on:click={toggleRotation}><em>ROTATE</em></Button>
		</div>
		<div class='label'>
			<Button on:click={run}><em>RUN →</em></Button>
		</div>	
		<label> Opacity:
			<input type="number" bind:value={opacity} step=".1" min="0" max="1" />
		</label>
		<label> Coloured:
			<input type="checkbox" bind:checked={coloured} on:change={run} />
		</label>
		<label> MaxR:
			<input type="number" bind:value={maxR} step="1" min="0" on:change={run} />
		</label>
		<label> MinY:
			<input type="number" bind:value={minY} on:change={run} />
		</label>
		<label> MaxY:
			<input type="number" bind:value={maxY} on:change={run} />
		</label>
		<label> MinParticleR:
			<input type="number" bind:value={minParticleR} step="1" min="0" on:change={run} />
		</label>
		<label> MaxParticleR:
			<input type="number" bind:value={maxParticleR} step="1" min="0" on:change={run} />
		</label>
		<label> MinSeedWaves:
			<input type="number" bind:value={minSeedWaves} step="1" min="0" on:change={run} />
		</label>
		<label> MaxSeedWaves:
			<input type="number" bind:value={maxSeedWaves} step="1" min="0" on:change={run} />
		</label>
		<label> MinSeedChainLength:
			<input type="number" bind:value={minSeedChainLength} step="1" min="0" on:change={run} />
		</label>
		<label> MaxSeedChainLength:
			<input type="number" bind:value={maxSeedChainLength} step="1" min="0" on:change={run} />
		</label>
		<label> WavesCount:
			<input type="number" bind:value={wavesCount} step="1" min="0" on:change={run} />
		</label>
		<label> WaveParticlesCount:
			<input type="number" bind:value={waveParticlesCount} step="1" min="0" on:change={run} />
		</label>
	</div>
	<ParticleModel {particles} {opacity} {rotationIncrements}/>
</main>

<style>
	main {
		text-align: center;
		max-width: 240px;
		margin: 0 auto;
		height: 100%;
	}

	#controls {
		position: fixed;
		left: 0;
		outline: 1px solid black;
	}

	label, .label {
		margin-bottom: 5px;
		margin-right: 5px;
		display:inline-block;
	}

	@media (min-width: 640px) {
		main {
			max-width: 50%;
		}
	}
</style>
