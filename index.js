const _ = require('lodash');
console.log(_.template('<%= v %>')({ v: process.argv[2] || 'hi' }));
