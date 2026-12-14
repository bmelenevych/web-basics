// toString method is overriden in Array.prototype, which means that this version will be used by array object
// we can call object version with binded array object, which will provide toStringTag from Array and output
// will be '[object Array]'

console.log(Object.prototype.toString.call([]))