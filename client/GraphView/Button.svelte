<script>
	export let type = 'button';
	export let selected = false;
	export let disabled = false;
</script>

<button {type} class:selected on:click on:mouseenter on:mouseleave {disabled}>
	<slot />
</button>

<style>
	button {
		background-color: transparent;
		border: none;
		color: black;
		cursor: pointer;
		outline: 1px solid black;
	}

	button:hover,
	.selected {
		background-color: black;
		color: white;
	}

	button:active {
		opacity: 0.6;
	}

	button:disabled {
		opacity: 0.3;
	}
</style>
