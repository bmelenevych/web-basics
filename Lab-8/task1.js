// 1

let varString = 'text'
let varNumber = 324234
const varBigInt = 1n
const varSymbol = Symbol('a')
const varBoolean = false
const varObject = null
const varUndefined = undefined
const varFunction = () => console.log('Procrastinate...')
const varArray = []

console.log(`String: ${typeof varString}`)
console.log(`Number: ${typeof varNumber}`)
console.log(`BigInt: ${typeof varBigInt}`)
console.log(`Symbol: ${typeof varSymbol}`)
console.log(`Boolean: ${typeof varBoolean}`)
console.log(`Object: ${typeof varObject}`)
console.log(`Undefined: ${typeof varUndefined}`)
console.log(`Function: ${typeof varFunction}`)
console.log(`Array (Object): ${typeof varArray}`)

// 2

varString = varNumber
varNumber = varString.toFixed()

console.log(`String (changed to number): ${typeof varString}`)
console.log(`Number (changed to string): ${typeof varNumber}`)

// 3

// true, cause loose comparison do type conversion
const looseComparison = 1 == '1'
// false, cause strict comparison firstly compare data types
const strictComparison = 1 === '1'

console.log(`Loose: ${looseComparison}`)
console.log(`Strict: ${strictComparison}`)

// 4

const secret = 123411
const key = 1023

const encrypted = secret ^ key
const decrypted = encrypted ^ key

console.log(`Encrypted: ${encrypted}`)
console.log(`Decrypted: ${decrypted}`)