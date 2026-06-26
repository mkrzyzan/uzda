import {Command} from "commander"

const program = new Command();

program
    .name('opentui-chat')
    .description('A lightweight OpenTUI bot for terminal chat.')
    .version('1.0.0')
    .option('-h, --height <number>', 'Set custom footer row height', '5')
    .parse(process.argv);


export const options = program.opts();
export const footerHeight = parseInt(options.height, 10);