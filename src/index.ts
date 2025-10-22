import { calculateExercises } from './calculateExercises'

const example1 = [3, 0, 2, 4.5, 0, 3, 1]
const target1 = 2

console.log('Ejemplo 1 input:', example1, 'target:', target1)
console.log('Resultado ejemplo 1:', calculateExercises(example1, target1))

const example2 = [0, 0, 0, 0, 0, 0, 0]
console.log('\nEjemplo 2 input:', example2, 'target: 1')
console.log('Resultado ejemplo 2:', calculateExercises(example2, 1))

const example3 = [1, 1, 1, 1, 1, 1, 1]
console.log('\nEjemplo 3 input:', example3, 'target: 1')
console.log('Resultado ejemplo 3:', calculateExercises(example3, 1))
