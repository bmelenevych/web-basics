// Operators



// Assignment


// Direct assigment
const myVariable = { something: 'dsfds', variable: 'fdasf' }
// Assigment with descructurizing
const { something, variable } = myVariable
// Assigment with mutation (huge ammount of version of this operator compounded with other operators)
myVariable = 0
myVariable += 5


// Comparison


// Loose equal (compare and try to convert to the same type)
const equal = 3 == '3'
// Strict equal (compare types first)
const notEqual = 3 === '3' // There is also variant with ! which will be the same as !(a === b) or !(a == b)
// Greater (equal) / Less (equal) than
const isGreater = 4 >= 3 // true


// Arithmetic


// + and - operators. They can by used in their binary and unary variants. Unary - and + convert operand to number type and - make it opposite
const expression = 3 + 4
const number = +'3' // typeof number is 'number'
// Increment ++ and decrement --. Unary operators which increment or decrement value by 1.
// Can be used in postfix or prefix forms. Postfix form mutate value and returns old one, while prefix returns mutated value immedietly
const postfix = number++ // postfix is 3
const prefix = ++number // prefix is 5
// Remainder %. Returns the integer remainder of dividing the two operands. With numbers follow the left-hand operatos sign
const remaind = -7 % 3 // Follows left operand sign and returns -1


// Bitwise


// AND &. Do and operation with bits (0101 & 1010 is 0000)
const zero = 5 & 10 // 0
// OR |. Same but or
const fifteen = 5 | 10 // 15
// XOR ^. Or but return zero when 1 or 1. Can be used to encrypt binary data, cause x ^ key ^ key === x
// Also we can encrypt and decrypt string data using char codes))
const cypherEncryptedNumber = 1567 ^ 1023
// NOT ~. Change all bits to opposite
const notZero = ~0 // -1
// Shift operators: <<, >>, >>>. Just shifting bits of number to left, right. In last case it shifts zeros in left
// -8 in 32-bit binary: 11111111 11111111 11111111 11111000
// >> keeps the leading 1s (stays negative):
const shiftRight = -8 >> 1 // -4  (11111111 11111111 11111111 11111100)
// >>> fills the left with 0s (becomes positive):
const shiftWithZeros = -8 >>> 1 // 2147483644 (01111111 11111111 11111111 11111100)


// Logical


// AND &&, can be chained and will return first falsy operand or last one
const allRequires = 1 && 3 && [] && 0 && 1 // returns 0
// OR ||, can be used chained and will return first truthy operand or last one
const anyRequires = null || undefined || [] || '' // []
// Nullish coalescing ?? (same as in C# btw), return left operand if not null else right
const input = ''
const username = input ?? 'guest'
// Logical not !. Converts to boolean and invert it
const isUsernameEmpty = !username


// BigInt


// Corner case here that we cannot mix BigInt with Number and >>> is not assigned, cause BigInt doesnt have highest bit


// String


// We can use binary + to concat strings. It will work if one of the operands is string, the other will be converted with toString
const baNaNa = 'b' + 'a' + + "a" + 'a'


// Conditional (ternary)


// condition ? ifTrueValue : ifFalseValue
const age = 17
const allowedNotification = age >= 18 ? 'allowed' : 'disallowed' // disallowed

// The same as next:
if (age >= 18) allowedNotification = 'allowed'
else allowedNotification = 'disallowed'


// Comma


// Used to separate object properties, array values, for cycle (separating multiple assigment and mutationg)
const object = { a: 1, b: 2 }
const array = [1, , 2, , , , 3]
for (let i = 0, j = 9; ; i++, j--);


// Unary


// delete. Returns the success of operation and assign value to undefined
delete Math.PI // false
delete object.a // true
// typeof. Returns string which represent a data type
const typeofOfTypeof = typeof typeof 0 // 'string'


// Relational


// in. Used to check is value in array / object
0 in array // check by index for arrays
'toString' in object // checks by prop name
// instanceof. Returns true if the specified object is of the specified object type
const obj = new Map();
const isMap = obj instanceof Map // true


// Property accessors


// dot operator. Used to access object properties which keys are string
object.a
// Bracket accessor. Used to access to keys which are numbers or symbols
array[1]