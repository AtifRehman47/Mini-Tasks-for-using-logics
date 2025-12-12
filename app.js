let Randomwords = ['world war II','global war', 'indepandence war'];

let Random = Math.floor(Math.random()*Randomwords.length);

for (let i = 0; i < Randomwords.length; i++) {
             if (Randomwords[i] === 'global war') {
                    Randomwords[i] = 'country war';          
             }
}
console.log(Randomwords[Random]);
