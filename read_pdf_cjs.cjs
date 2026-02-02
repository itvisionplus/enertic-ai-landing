if (typeof DOMMatrix === 'undefined') {
  global.DOMMatrix = class DOMMatrix {
    constructor() {
      this.a = 1; this.b = 0; this.c = 0; this.d = 1; this.e = 0; this.f = 0;
    }
    translate() { return this; }
    scale() { return this; }
    rotate() { return this; }
    multiply() { return this; }
  };
}

const fs = require('fs');
const pdfLib = require('pdf-parse');
const PDFParse = pdfLib.PDFParse;

const dataBuffer = fs.readFileSync('./MVP_AIoT_4IR_team_kickoff_240126.pdf');

// Assuming the class usage based on previous inspection
const parser = new PDFParse({ data: dataBuffer });
parser.getText().then(data => {
    console.log(data.text);
}).catch(err => {
    console.error('Error reading PDF:', err);
});
    console.log(data.text);
}).catch(e => console.error(e));
