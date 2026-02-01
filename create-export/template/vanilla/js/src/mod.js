import { get, set } from "std:kv";
import { readFile } from "std:fs";

const storage = await readFile("main/kv.txt");

let count = await get("count");

const callbacks = [];

export const render = (callback) => {
	callbacks.push(callback);
}

export const increment = async () => {
	count++;
	callbacks.forEach(x => x(count));
	await set("count", count);
};