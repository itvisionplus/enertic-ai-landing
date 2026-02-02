import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('d:/Enerticai/MVP_AIoT_4IR_team_kickoff_240126.pdf');

pdf(dataBuffer).then(function(data) {
    console.log(data.text);
});
