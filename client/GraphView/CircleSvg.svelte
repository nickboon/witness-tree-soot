<script>
	export let x = 0;
	export let y = 0;
	export let r = 10;
	export let stroke = "#000";
	export let strokeWidth = 0.5;
	export let fill = "#fff";
	export let opacity = 0.5;
	export let scale = 1;

	let className;
	export { className as class };

	export function init(sprite) {
		fill = sprite.fill;
		r = sprite.r;
	}

	export function update(points) {
		const point = points[0];
		x = point.x;
		y = point.y;
		scale = point.scale;
		opacity = point.opacity;
	}
</script>

<circle 
	cx="{x}" 
	cy="{y}" 
	r="{r * scale}" 
	stroke="{stroke}" 
	stroke-width="{strokeWidth}" 	
	stroke-opacity={opacity}
	fill-opacity={opacity}
 	fill="{fill}" 
	class={className}
/>
