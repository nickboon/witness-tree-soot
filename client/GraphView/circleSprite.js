import SinglePointSprite from './sprite';

export default class CircleSprite extends SinglePointSprite{
	constructor(x, y, z, r, opacity = 0.5) {
		super({ x, y, z, opacity });
		this.r = r;
	}
}
