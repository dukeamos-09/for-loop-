const name = [

['John', 'Mary', 'Brown' ],

['James', 'Martha', 'Steve'],

['William', 'Henry', 'Abraham']

];

for (let i = 0; i < name.length; i++) {
  const row = name[i];
  console.log (`Row #${i + 1}`)
  for (let j = 0; j < row.length; j++) {
    console.log (`    ${row[j]}`)
  }
}