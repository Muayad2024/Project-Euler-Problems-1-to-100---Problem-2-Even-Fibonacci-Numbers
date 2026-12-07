function fiboEvenSum(n) {
  let arr = [1, 2]
  let evenTotal = 0;
  for (let i = 0; i < arr.length; i++) {
    if ((arr[i] + arr[i+1]) <= n) {
        arr.push(arr[i] + arr[i+1]);
      }
    if (arr[i] % 2 === 0) {
      evenTotal += arr[i]
    }
  }
   return evenTotal; 

}
console.log(fiboEvenSum(10));