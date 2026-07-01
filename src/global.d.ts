/// <reference types="@solidjs/start/env" />

declare module "*.svg?url" {
	const url: string;
	export default url;
}
