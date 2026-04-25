import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

const argv = yargs(hideBin(process.argv))
// angle brackets <> means it is a must have parameter
.command('new <note>', 'create a new note', yargs => {
  return yargs.positional('note', {
    describe: 'The content of the note you want to create',
    type: 'string'
  })
}, async (argv) => {
  console.log(`Creating a new note with content: ${argv.note}`);
})
.option('tags', {
  alias: 't',
  type: 'string',
  description: 'tags to add to the note'
})
.command('all', 'get all notes', () => {}, async (argv) => {

})
.command('find <filter>', 'get matching notes', yargs => {
  return yargs.positional('filter', {
    describe: 'The search term to filter notes by, will be applied to note.content',
    type: 'string'
  })
}, async (argv) => {

})
.command('remove <id>', 'remove a note by id', yargs => {
  return yargs.positional('id', {
    type: 'number',
    description: 'The id of the note you want to remove'
  })
}, async (argv) => {

})
// square prackets [] means it is an optional parameter
.command('web [port]', 'launch website to see notes', yargs => {
  return yargs
    .positional('port', {
      describe: 'port to bind on',
      default: 5000,
      type: 'number'
    })
}, async (argv) => {

})
.command('clean', 'remove all notes', () => {}, async (argv) => {

})
.demandCommand(1)
.parse()

// console.log(argv);

// if (argv.ships > 3 && argv.distance < 53.5) {
//   console.log('Plunder more riffiwobbles!')
// } else {
//   console.log('Retreat from the xupptumblers!')
// }
