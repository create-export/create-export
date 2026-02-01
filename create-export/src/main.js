#! /usr/bin/env node

import minimist from 'minimist';
import * as p from '@clack/prompts';
import pc from 'picocolors';

async function main() {
	// 1. コマンドライン引数を解析
	const argv = minimist(process.argv.slice(2), {
		string: ['name', 'lang', ''], // 引数として受け取るオプション名
		alias: { n: 'name', l: 'lang' } // エイリアス設定 (-n, -l)
	});

	let projectName = argv.name;
	
	if (!projectName) {
		const result = await p.text({
			message: 'Enter project name:',
			placeholder: 'export-app',
			initialValue: 'export-app',
			validate: (value) => {
				if (!value) return 'Project name required';
				if (/[<>:"/\\|?*]/.test(value)) return 'Restricted character included';
			},
		});

		if (p.isCancel(result)) {
			p.cancel('Control cancelled');
			process.exit(0);
		}
		projectName = result;
	}

	// 3. 開発言語の決定
	// 引数で指定があればそれを使い、なければTUIで選択させる
	let language = argv.lang;
	
	const validLanguages = ['JavaScript', 'JSX', 'TypeScript', 'TSX'];

	// 引数が無効な値だった場合も選択画面を表示するロジック
	if (!language || !validLanguages.includes(language)) {
		const result = await p.select({
			message: 'Select development language',
			options: [
				{ value: 'JavaScript', label: 'JavaScript' },
				{ value: 'TypeScript', label: 'TypeScript' },
			],
		});

		if (p.isCancel(result)) {
			p.cancel('Control cancelled');
			process.exit(0);
		}
		language = result;
	}

	// 4. 完了メッセージ
	p.outro(`Completed!

${pc.green('✔')} Project: ${pc.bold(projectName)}
${pc.green('✔')} Language: ${pc.bold(language)}`);
}

main().catch(console.error);